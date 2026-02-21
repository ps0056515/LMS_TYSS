const express = require('express');
const router = express.Router();
const { codeExecLimiter } = require('../middleware/rateLimit');
const { exec } = require('child_process');

router.use(codeExecLimiter);
const { promisify } = require('util');
const fs = require('fs').promises;
const path = require('path');
const vm = require('vm');
const initSqlJs = require('sql.js');

const execAsync = promisify(exec);
const TIMEOUT_MS = parseInt(process.env.CODE_EXECUTION_TIMEOUT, 10) || 5000;
const MAX_OUTPUT_LENGTH = parseInt(process.env.MAX_OUTPUT_LENGTH, 10) || 5000;
const TEMP_DIR = path.join(__dirname, '..', 'temp');

// Ensure temp directory exists
(async () => {
  try {
    await fs.mkdir(TEMP_DIR, { recursive: true });
  } catch (e) {
    console.warn('Could not create temp dir:', e.message);
  }
})();

function truncate(str) {
  if (typeof str !== 'string') return str;
  return str.length > MAX_OUTPUT_LENGTH ? str.slice(0, MAX_OUTPUT_LENGTH) + '...[truncated]' : str;
}

/**
 * POST /api/execute/java - Execute Java code
 */
router.post('/execute/java', async (req, res) => {
  const sessionId = `java-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const sessionDir = path.join(TEMP_DIR, sessionId);

  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, error: 'Code is required' });
    }

    await fs.mkdir(sessionDir, { recursive: true });

    const classNameMatch = code.match(/public\s+class\s+(\w+)/);
    const className = classNameMatch ? classNameMatch[1] : 'Main';

    const javaFile = path.join(sessionDir, `${className}.java`);
    await fs.writeFile(javaFile, code, 'utf8');

    const start = Date.now();

    // Compile
    const { stdout: compileOut, stderr: compileErr } = await execAsync(
      `javac "${javaFile}"`,
      { cwd: sessionDir, timeout: 5000 }
    ).catch(err => ({ stdout: '', stderr: err.stderr || err.message }));

    if (compileErr && compileErr.trim()) {
      return res.json({
        success: false,
        error: 'Compilation failed',
        output: truncate(compileErr),
        executionTime: Date.now() - start
      });
    }

    // Run (timeout in ms)
    const { stdout: runOut, stderr: runErr } = await execAsync(`java ${className}`, {
      cwd: sessionDir,
      timeout: TIMEOUT_MS,
      maxBuffer: MAX_OUTPUT_LENGTH
    }).catch(err => ({
      stdout: '',
      stderr: err.stderr || err.killed ? 'Execution timeout (5s)' : err.message
    }));

    const output = (runOut || runErr || '').trim();
    const executionTime = Date.now() - start;

    res.json({
      success: !runErr || !runErr.includes('timeout'),
      output: truncate(output),
      executionTime
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Execution failed',
      output: truncate(error.stderr || error.message),
      executionTime: null
    });
  } finally {
    try {
      await fs.rm(sessionDir, { recursive: true, force: true });
    } catch (e) {
      console.warn('Cleanup failed:', e.message);
    }
  }
});

/**
 * POST /api/execute/sql - Execute SQL against in-memory SQLite (sql.js)
 */
router.post('/execute/sql', async (req, res) => {
  const start = Date.now();

  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, error: 'Query is required' });
    }

    const SQL = await initSqlJs();
    const db = new SQL.Database();

    db.run(`
      CREATE TABLE products (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        stock_quantity INTEGER DEFAULT 0
      );
      INSERT INTO products VALUES
        (1, 'MacBook Pro', 2499.99, 10),
        (2, 'iPhone 14', 999.99, 25),
        (3, 'AirPods Pro', 249.99, 50);
    `);

    const trimmed = query.trim().toUpperCase();
    const isSelect = trimmed.startsWith('SELECT');

    let result, rowCount = 0;

    if (isSelect) {
      const execResult = db.exec(query);
      if (execResult.length > 0 && execResult[0].values) {
        const { columns, values } = execResult[0];
        result = values.map((row) => {
          const obj = {};
          columns.forEach((col, i) => { obj[col] = row[i]; });
          return obj;
        });
        rowCount = result.length;
      } else {
        result = [];
        rowCount = 0;
      }
    } else {
      db.run(query);
      rowCount = db.getRowsModified();
      result = rowCount;
    }

    db.close();

    res.json({
      success: true,
      result: isSelect ? result : rowCount,
      rowCount,
      executionTime: Date.now() - start
    });
  } catch (error) {
    res.json({
      success: false,
      error: error.message || 'SQL execution failed',
      result: null,
      executionTime: Date.now() - start
    });
  }
});

/**
 * POST /api/execute/javascript - Execute JavaScript in VM sandbox
 */
router.post('/execute/javascript', async (req, res) => {
  const start = Date.now();

  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, error: 'Code is required' });
    }

    let output = '';
    const captureLog = (...args) => {
      output += args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ') + '\n';
    };

    const sandbox = {
      console: {
        log: captureLog,
        info: captureLog,
        warn: captureLog,
        error: captureLog
      },
      setTimeout: setTimeout,
      clearTimeout: clearTimeout,
      setInterval: setInterval,
      clearInterval: clearInterval,
      Buffer,
      Math,
      Date,
      JSON,
      Array,
      Object,
      String,
      Number,
      Boolean,
      parseInt,
      parseFloat,
      isNaN,
      isFinite
    };

    const script = new vm.Script(code);
    const context = vm.createContext(sandbox);

    const runWithTimeout = () => {
      return new Promise((resolve, reject) => {
        const timeoutId = setTimeout(() => reject(new Error('Execution timeout (5s)')), 5000);
        try {
          script.runInContext(context, { timeout: 5000 });
          clearTimeout(timeoutId);
          resolve();
        } catch (err) {
          clearTimeout(timeoutId);
          reject(err);
        }
      });
    };

    await runWithTimeout();

    res.json({
      success: true,
      output: truncate(output.trim() || '(no output)'),
      executionTime: Date.now() - start
    });
  } catch (error) {
    res.json({
      success: false,
      error: error.message || 'JavaScript execution failed',
      output: truncate(error.message),
      executionTime: Date.now() - start
    });
  }
});

/**
 * POST /api/execute/python - Execute Python code
 */
router.post('/execute/python', async (req, res) => {
  const sessionId = `py-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const sessionDir = path.join(TEMP_DIR, sessionId);
  const start = Date.now();

  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, error: 'Code is required' });
    }

    await fs.mkdir(sessionDir, { recursive: true });
    const pyFile = path.join(sessionDir, 'main.py');
    await fs.writeFile(pyFile, code, 'utf8');

    const pyCmd = process.platform === 'win32' ? 'python' : 'python3';
    const { stdout, stderr } = await execAsync(`"${pyCmd}" "${pyFile}"`, {
      cwd: sessionDir,
      timeout: TIMEOUT_MS,
      maxBuffer: MAX_OUTPUT_LENGTH
    }).catch(err => ({
      stdout: '',
      stderr: err.stderr || (err.killed ? 'Execution timeout (5s)' : err.message)
    }));

    const output = (stdout || stderr || '').trim();

    res.json({
      success: !stderr || !String(stderr).includes('timeout'),
      output: truncate(output),
      executionTime: Date.now() - start
    });
  } catch (error) {
    res.json({
      success: false,
      error: error.message || 'Python execution failed',
      output: truncate(error.message),
      executionTime: Date.now() - start
    });
  } finally {
    try {
      await fs.rm(sessionDir, { recursive: true, force: true });
    } catch (e) {
      console.warn('Cleanup failed:', e.message);
    }
  }
});

/**
 * POST /api/execute/grade - Run code and compare to test cases
 */
router.post('/execute/grade', async (req, res) => {
  const { code, language = 'java', testCases = [] } = req.body;
  if (!code || !Array.isArray(testCases) || testCases.length === 0) {
    return res.status(400).json({ success: false, passed: false, passedCount: 0, totalCount: 0, results: [] });
  }
  const results = [];
  let passedCount = 0;
  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const expected = (tc.expectedOutput || '').toString().trim();
    try {
      let output = '';
      if (language === 'java') {
        const sessionId = `grade-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        const sessionDir = path.join(TEMP_DIR, sessionId);
        try {
          await fs.mkdir(sessionDir, { recursive: true });
          const classNameMatch = code.match(/public\s+class\s+(\w+)/);
          const className = classNameMatch ? classNameMatch[1] : 'Main';
          const javaFile = path.join(sessionDir, `${className}.java`);
          await fs.writeFile(javaFile, code, 'utf8');
          const { stderr: compileErr } = await execAsync(`javac "${javaFile}"`, { cwd: sessionDir, timeout: 5000 }).catch((e) => ({ stderr: e.stderr || e.message }));
          if (compileErr && compileErr.trim()) {
            results.push({ index: i, passed: false, expected, actual: compileErr, error: 'Compilation failed' });
            continue;
          }
          const { stdout, stderr } = await execAsync(`java ${className}`, { cwd: sessionDir, timeout: TIMEOUT_MS, maxBuffer: MAX_OUTPUT_LENGTH }).catch((e) => ({ stdout: '', stderr: e.stderr || e.message }));
          output = (stdout || stderr || '').trim();
        } finally {
          try { await fs.rm(sessionDir, { recursive: true, force: true }); } catch (e) {}
        }
      }
      const normalized = (a) => String(a).trim().replace(/\r\n/g, '\n').replace(/\s+/g, ' ').trim();
      const passed = normalized(output) === normalized(expected);
      if (passed) passedCount++;
      results.push({ index: i, passed, expected, actual: output });
    } catch (e) {
      results.push({ index: i, passed: false, expected, actual: '', error: e.message });
    }
  }
  res.json({ success: true, passed: passedCount === testCases.length, passedCount, totalCount: testCases.length, results });
});

module.exports = router;
