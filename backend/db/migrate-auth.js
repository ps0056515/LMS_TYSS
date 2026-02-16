/**
 * Migration: Add users table and switch from session_id to user_id.
 * Run once on app startup. Existing anonymous data is discarded.
 */
const db = require('./database');

function run() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY);
  `);
  const run = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('auth');
  if (run) return;

  console.log('[DB] Running auth migration...');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      display_name TEXT DEFAULT 'Student',
      created_at TEXT DEFAULT (datetime('now')),
      last_login_at TEXT
    );

    DROP TABLE IF EXISTS project_submissions;
    DROP TABLE IF EXISTS interview_sessions;
    DROP TABLE IF EXISTS assessments;
    DROP TABLE IF EXISTS bookmarks;
    DROP TABLE IF EXISTS notes;
    DROP TABLE IF EXISTS review_queue;
    DROP TABLE IF EXISTS achievements;
    DROP TABLE IF EXISTS progress;

    CREATE TABLE progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      completed_at TEXT DEFAULT (datetime('now')),
      time_spent_seconds INTEGER DEFAULT 0,
      quiz_score REAL,
      UNIQUE(user_id, day, lesson_index)
    );

    CREATE TABLE achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      achievement_id TEXT NOT NULL,
      earned_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, achievement_id)
    );

    CREATE TABLE review_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      lesson_id TEXT NOT NULL,
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      mastery_level REAL DEFAULT 0,
      next_review_at TEXT NOT NULL,
      review_count INTEGER DEFAULT 0,
      last_reviewed_at TEXT
    );

    CREATE TABLE notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      content TEXT NOT NULL,
      updated_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, day, lesson_index)
    );

    CREATE TABLE bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, day, lesson_index)
    );

    CREATE TABLE assessments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      recommended_start_day INTEGER,
      answers TEXT,
      completed_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE interview_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      question_ids TEXT,
      current_index INTEGER DEFAULT 0,
      started_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE project_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      project_id TEXT NOT NULL,
      code TEXT,
      status TEXT DEFAULT 'draft',
      submitted_at TEXT,
      UNIQUE(user_id, project_id)
    );

    CREATE INDEX IF NOT EXISTS idx_progress_user ON progress(user_id);
    CREATE INDEX IF NOT EXISTS idx_review_queue_user ON review_queue(user_id);
  `);

  db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run('auth');
  console.log('[DB] Auth migration complete');
}

module.exports = { run };
