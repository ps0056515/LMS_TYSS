/**
 * Migration: Lesson feedback (ratings, drop-off / engagement events).
 * Run once on app startup.
 */
const db = require('./database');

function run() {
  const runCheck = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('feedback');
  if (runCheck) return;

  console.log('[DB] Running feedback migration...');

  db.exec(`
    CREATE TABLE IF NOT EXISTS lesson_ratings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id),
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      feedback_text TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS lesson_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id),
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      event_type TEXT NOT NULL,
      payload TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_lesson_ratings_lesson ON lesson_ratings(day, lesson_index);
    CREATE INDEX IF NOT EXISTS idx_lesson_events_lesson ON lesson_events(day, lesson_index);
    CREATE INDEX IF NOT EXISTS idx_lesson_events_type ON lesson_events(event_type);
  `);

  db.prepare('INSERT OR IGNORE INTO schema_migrations (name) VALUES (?)').run('feedback');
  console.log('[DB] Feedback migration complete');
}

module.exports = { run };
