/**
 * Load test: 50 students log in and run use cases in parallel.
 * Simulates job-seeking students (Python, Java Full Stack, UI/UX).
 *
 * Prerequisites: Run seed-students.js first.
 * Usage: node scripts/load-test-students.js [API_URL]
 * Default API: http://localhost:5000
 */
const fs = require('fs');
const path = require('path');

const CREDS_PATH = path.join(__dirname, 'student-credentials.json');
const API_BASE = process.argv[2] || 'http://localhost:5000';

function loadCredentials() {
  if (!fs.existsSync(CREDS_PATH)) {
    console.error('Run seed-students.js first to create student-credentials.json');
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(CREDS_PATH, 'utf8'));
  return data.students;
}

async function api(method, url, body = null, token = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (token) opts.headers['Authorization'] = `Bearer ${token}`;
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${API_BASE}${url}`, opts);
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON: ${text.slice(0, 100)}`);
  }
  if (!res.ok) throw new Error(data.error || data.message || `HTTP ${res.status}`);
  return data;
}

/** Run one step, return null on success or error string. Retry once on fetch failures. */
async function step(name, fn) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await fn();
      return null;
    } catch (e) {
      const msg = (e.message || String(e)).slice(0, 60);
      if (attempt === 2 || !msg.includes('fetch failed')) {
        return `${name}: ${msg}`;
      }
      await new Promise(r => setTimeout(r, 200 * attempt));
    }
  }
  return null;
}

/** Simulate one student's use cases (job seeker flow) */
async function runStudentUseCases(student) {
  const results = { id: student.id, email: student.email, track: student.track, ok: 0, fail: 0, errors: [] };
  let token = null;

  // 1. Login (must succeed for auth-dependent steps)
  const loginErr = await step('login', async () => {
    const res = await api('POST', '/api/auth/login', { email: student.email, password: student.password });
    token = res.token;
  });
  if (loginErr) { results.fail++; results.errors.push(loginErr); return results; }
  results.ok++;

  // 2-14: Run remaining steps (continue on failure to gather stats)
  const steps = [
    ['recommendations', () => api('GET', '/api/recommendations', null, token)],
    ['curriculum', () => api('GET', '/api/lessons?groupBy=skillPath')],
    ['progress', () => api('POST', '/api/progress', {
      day: 1 + (student.id % 5),
      lessonIndex: student.id % 3,
      timeSpentSeconds: 60 + student.id * 2,
      quizScore: 70 + (student.id % 30)
    }, token)],
    ['practice-sets', () => api('GET', '/api/practice/sets')],
    ['practice-questions', () => {
      const trackMap = { 'Python Full Stack': 'Python Full Stack', 'Java Full Stack': 'Java Full Stack', 'Frontend / UI-UX': 'Frontend' };
      const pt = trackMap[student.track] || 'DSA';
      return api('GET', `/api/practice/questions?track=${encodeURIComponent(pt)}&count=5`);
    }],
    ['practice-attempt', () => {
      const trackMap = { 'Python Full Stack': 'Python Full Stack', 'Java Full Stack': 'Java Full Stack', 'Frontend / UI-UX': 'Frontend' };
      const pt = trackMap[student.track] || 'DSA';
      return api('POST', '/api/practice/attempt', { track: pt, mode: 'review', correct: 3, total: 5, score_pct: 60, domain_scores: { [pt]: 60 } }, token);
    }],
    ['coding-problems', () => api('GET', '/api/coding/problems')],
    ['coding-detail', async () => {
      const codingRes = await api('GET', '/api/coding/problems');
      if (codingRes.problems?.length) {
        const pid = codingRes.problems[student.id % codingRes.problems.length]?.id;
        if (pid) await api('GET', `/api/coding/problems/${pid}`);
      }
    }],
    ['system-design', () => api('GET', '/api/system-design')],
    ['flashcards', () => api('GET', '/api/flashcards')],
    ['progress-get', () => api('GET', '/api/progress', null, token)],
    ['projects-list', () => api('GET', '/api/projects/list')],
    ['practice-history', () => api('GET', '/api/practice/history', null, token)]
  ];

  for (const [name, fn] of steps) {
    const err = await step(name, fn);
    if (err) { results.fail++; results.errors.push(err); } else results.ok++;
  }

  return results;
}

async function main() {
  const students = loadCredentials();
  console.log(`\n🧪 Load test: ${students.length} students, parallel use cases`);
  console.log(`   API: ${API_BASE}`);
  console.log(`   Tracks: Python Full Stack, Java Full Stack, Frontend/UI-UX\n`);

  // Health check
  try {
    const health = await fetch(`${API_BASE}/health`);
    const h = await health.json();
    if (!h?.success) throw new Error('Health check failed');
  } catch (e) {
    console.error('❌ Backend not reachable. Start server: npm start');
    process.exit(1);
  }

  // Stagger logins to avoid auth rate limit (50/15min); run in batches of 10
  const BATCH_SIZE = 10;
  const BATCH_DELAY_MS = 500;
  const results = [];
  const start = Date.now();

  for (let i = 0; i < students.length; i += BATCH_SIZE) {
    const batch = students.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(batch.map(runStudentUseCases));
    results.push(...batchResults);
    if (i + BATCH_SIZE < students.length) await new Promise(r => setTimeout(r, BATCH_DELAY_MS));
  }
  const elapsed = Date.now() - start;

  const totalOk = results.reduce((s, r) => s + r.ok, 0);
  const totalFail = results.reduce((s, r) => s + r.fail, 0);
  const failedLogin = results.filter(r => r.ok === 0);
  const anyFail = results.filter(r => r.fail > 0);

  console.log('--- Results ---');
  console.log(`   Total use cases: ${totalOk} ok, ${totalFail} failed`);
  console.log(`   Time: ${elapsed}ms (${students.length} students in parallel)`);
  console.log(`   Throughput: ~${(totalOk / (elapsed / 1000)).toFixed(1)} req/s`);

  if (failedLogin.length) {
    console.log(`\n   ⚠ ${failedLogin.length} students failed to login:`);
    failedLogin.slice(0, 3).forEach(r => console.log(`      - ${r.email}`));
    if (anyFail.some(r => r.errors.some(e => e.includes('Too many attempts')))) {
      console.log('\n   💡 Rate limit hit. Restart backend with: npm run load-test:server');
    }
  }

  // Show most common errors (excluding login)
  const errCount = {};
  anyFail.forEach(r => r.errors.forEach(e => { errCount[e] = (errCount[e] || 0) + 1; }));
  const topErrs = Object.entries(errCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (topErrs.length) {
    console.log(`\n   Top failures:`);
    topErrs.forEach(([e, c]) => console.log(`      [${c}x] ${e}`));
  }

  const allGood = totalFail === 0;
  console.log(allGood ? '\n✅ All use cases passed.' : '\n⚠ Some use cases failed. See above.');
  process.exit(allGood ? 0 : 1);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
