/**
 * Migration: Add trainer role and trainer_content table.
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
  const alreadyRun = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('trainer');
  if (alreadyRun) return;

  console.log('[DB] Running trainer migration...');

  if (!columnExists('users', 'is_trainer')) {
    db.exec('ALTER TABLE users ADD COLUMN is_trainer INTEGER DEFAULT 0');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS trainer_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      title TEXT NOT NULL,
      technology TEXT,
      skill_path TEXT,
      day_title TEXT,
      duration TEXT DEFAULT '45 min',
      difficulty TEXT DEFAULT 'intermediate',
      scenario TEXT,
      description TEXT,
      key_points TEXT,
      code_example TEXT,
      summary TEXT,
      exercise TEXT,
      starter_code TEXT,
      solution_code TEXT,
      hints TEXT,
      pitfalls TEXT,
      industry_context TEXT,
      progressive_levels TEXT,
      resources TEXT,
      quiz TEXT,
      status TEXT DEFAULT 'draft',
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_trainer_content_user ON trainer_content(user_id);
    CREATE INDEX IF NOT EXISTS idx_trainer_content_status ON trainer_content(status);
  `);

  db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run('trainer');

  const trainerEmail = process.env.TRAINER_EMAIL || process.env.ADMIN_EMAIL;
  if (trainerEmail) {
    const email = trainerEmail.trim().toLowerCase();
    db.prepare('UPDATE users SET is_trainer = 1 WHERE email = ?').run(email);
    console.log('[DB] Trainer role granted to', email);
  }

  console.log('[DB] Trainer migration complete');
}

run();
module.exports = { run };
