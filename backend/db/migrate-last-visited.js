/**
 * Migration: Add user_last_visited table for "Continue" resume behavior.
 */
const db = require('./database');

function run() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_last_visited (
      user_id INTEGER PRIMARY KEY REFERENCES users(id),
      skill_path TEXT NOT NULL,
      day INTEGER NOT NULL,
      lesson_index INTEGER NOT NULL,
      updated_at TEXT DEFAULT (datetime('now'))
    )
  `);
}

module.exports = { run };
