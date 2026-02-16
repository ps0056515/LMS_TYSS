#!/usr/bin/env node
/**
 * Scheduled content inbox parser.
 * Runs parse-inbox every N minutes (default: 60).
 *
 * Usage: node scripts/run-parse-inbox-scheduled.js [intervalMinutes]
 * Example: node scripts/run-parse-inbox-scheduled.js 30
 *
 * For production: use Windows Task Scheduler or cron:
 *   Windows: schtasks /create /sc minute /mo 60 /tn "ParseInbox" /tr "node path/to/run-parse-inbox-scheduled.js"
 *   Linux:   */60 * * * * cd /path/to/backend && npm run parse-inbox
 */
const { spawn } = require('child_process');
const path = require('path');

const INTERVAL_MS = (parseInt(process.argv[2], 10) || 60) * 60 * 1000;
const SCRIPT = path.resolve(__dirname, 'parse-inbox.js');

function runParse() {
  const child = spawn('node', [SCRIPT], {
    cwd: path.resolve(__dirname, '..'),
    stdio: 'inherit'
  });
  child.on('close', (code) => {
    if (code !== 0) console.error('parse-inbox exited with code', code);
  });
}

console.log(`Content inbox parser: running every ${INTERVAL_MS / 60000} minutes`);
runParse();
setInterval(runParse, INTERVAL_MS);
