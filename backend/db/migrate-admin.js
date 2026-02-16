/**
 * Migration: Add admin support and assessment score for analytics.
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
  const alreadyRun = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('admin');
  if (!alreadyRun) {
    console.log('[DB] Running admin migration...');
    if (!columnExists('users', 'is_admin')) {
      db.exec('ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0');
    }
    if (!columnExists('assessments', 'assessment_score')) {
      db.exec('ALTER TABLE assessments ADD COLUMN assessment_score REAL');
    }
    db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run('admin');
    console.log('[DB] Admin migration complete');
  }
  if (!columnExists('assessments', 'recommended_skill_path')) {
    db.exec('ALTER TABLE assessments ADD COLUMN recommended_skill_path TEXT');
    console.log('[DB] Added recommended_skill_path to assessments');
  }

  // Always run on startup: grant admin to ADMIN_EMAIL (so adding it later works)
  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail) {
    const email = adminEmail.trim().toLowerCase();
    const r = db.prepare('UPDATE users SET is_admin = 1 WHERE email = ?').run(email);
    if (r.changes > 0) console.log('[DB] Admin granted to', email);
  }
}

run();

module.exports = { run };
