/**
 * Migration: practice_attempts table for storing practice exam results.
 */
const db = require('./database');

function run() {
  const run = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('practice');
  if (run) return;

  console.log('[DB] Running practice migration...');

  db.exec(`
    CREATE TABLE IF NOT EXISTS practice_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      track TEXT NOT NULL,
      mode TEXT NOT NULL,
      correct INTEGER NOT NULL,
      total INTEGER NOT NULL,
      score_pct REAL NOT NULL,
      answers_json TEXT,
      domain_scores TEXT,
      completed_at TEXT DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_practice_attempts_user ON practice_attempts(user_id);
  `);

  db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run('practice');
  console.log('[DB] Practice migration complete');
}

module.exports = { run };
