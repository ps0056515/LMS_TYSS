/**
 * Migration: Employer–learner placement flow.
 * - open_to_opportunities on users
 * - organizations (employers/partners)
 * - org_users (link users to orgs)
 * - opportunities (jobs)
 * - opportunity_applications
 * - contact_requests (employer request → learner consent)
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
  const runCheck = db.prepare('SELECT 1 FROM schema_migrations WHERE name = ?').get('employer');
  if (runCheck) return;

  console.log('[DB] Running employer migration...');

  if (!columnExists('users', 'open_to_opportunities')) {
    db.exec('ALTER TABLE users ADD COLUMN open_to_opportunities INTEGER DEFAULT 0');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS organizations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'employer',
      email TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      approved INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS org_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      org_id INTEGER NOT NULL REFERENCES organizations(id),
      user_id INTEGER NOT NULL REFERENCES users(id),
      role TEXT DEFAULT 'member',
      UNIQUE(org_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS opportunities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      org_id INTEGER NOT NULL REFERENCES organizations(id),
      title TEXT NOT NULL,
      description TEXT,
      skills TEXT,
      centers TEXT,
      status TEXT DEFAULT 'open',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS opportunity_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      opportunity_id INTEGER NOT NULL REFERENCES opportunities(id),
      user_id INTEGER NOT NULL REFERENCES users(id),
      status TEXT DEFAULT 'pending',
      applied_at TEXT DEFAULT (datetime('now')),
      UNIQUE(opportunity_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS contact_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      org_id INTEGER NOT NULL REFERENCES organizations(id),
      user_id INTEGER NOT NULL REFERENCES users(id),
      status TEXT DEFAULT 'pending',
      requested_at TEXT DEFAULT (datetime('now')),
      responded_at TEXT,
      UNIQUE(org_id, user_id)
    );

    CREATE INDEX IF NOT EXISTS idx_org_users_org ON org_users(org_id);
    CREATE INDEX IF NOT EXISTS idx_org_users_user ON org_users(user_id);
    CREATE INDEX IF NOT EXISTS idx_opportunities_org ON opportunities(org_id);
    CREATE INDEX IF NOT EXISTS idx_opportunity_applications_opp ON opportunity_applications(opportunity_id);
    CREATE INDEX IF NOT EXISTS idx_opportunity_applications_user ON opportunity_applications(user_id);
    CREATE INDEX IF NOT EXISTS idx_contact_requests_user ON contact_requests(user_id);
    CREATE INDEX IF NOT EXISTS idx_contact_requests_org ON contact_requests(org_id);
  `);

  const orgCount = db.prepare('SELECT COUNT(*) as c FROM organizations').get()?.c ?? 0;
  if (orgCount === 0) {
    db.prepare('INSERT INTO organizations (name, type, approved) VALUES (?, ?, ?)').run('Default Employer', 'employer', 1);
  }

  db.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run('employer');
  console.log('[DB] Employer migration complete');
}

run();
module.exports = { run };
