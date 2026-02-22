/**
 * Migration: AI interview ratings and sessions tracking.
 * Run once on app startup.
 */
const db = require('./database');

function run() {
  const runCheck = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('ai_interview');
  if (runCheck) return;

  console.log('[DB] Running ai_interview migration...');

  db.exec(`
    CREATE TABLE IF NOT EXISTS ai_interview_ratings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      role_id TEXT NOT NULL,
      mode TEXT NOT NULL DEFAULT 'technical',
      experience_level TEXT NOT NULL DEFAULT 'mid',
      score REAL NOT NULL,
      max_score REAL NOT NULL DEFAULT 10,
      strengths TEXT,
      improvements TEXT,
      summary TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_ai_interview_user ON ai_interview_ratings(user_id);
    CREATE INDEX IF NOT EXISTS idx_ai_interview_role ON ai_interview_ratings(role_id);
    CREATE INDEX IF NOT EXISTS idx_ai_interview_created ON ai_interview_ratings(created_at);
  `);

  db.prepare('INSERT OR IGNORE INTO schema_migrations (name) VALUES (?)').run('ai_interview');
  console.log('[DB] AI interview migration complete');
}

module.exports = { run };
