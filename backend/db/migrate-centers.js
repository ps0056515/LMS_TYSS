/**
 * Migration: Add center column to users for training center assignment.
 */
const db = require('./database');

function columnExists(table, col) {
  try {
    const info = db.prepare(`PRAGMA table_info(${table})`).all();
    return info.some((c) => c.name === col);
  } catch {
    return false;
  }
}

function run() {
  const alreadyRun = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('centers');
  if (alreadyRun) return;

  console.log('[DB] Running centers migration...');
  if (!columnExists('users', 'center')) {
    db.exec('ALTER TABLE users ADD COLUMN center TEXT');
  }
  db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run('centers');
  console.log('[DB] Centers migration complete');
}

run();
module.exports = { run };
