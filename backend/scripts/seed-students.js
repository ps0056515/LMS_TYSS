/**
 * Seed 50 student accounts for load testing.
 * Mix: Python Full Stack, Java Full Stack, UI/UX (Frontend) developers.
 * Run: node scripts/seed-students.js
 * Output: scripts/student-credentials.json (email, password for each)
 */
require('dotenv').config();
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcrypt');
const Database = require('better-sqlite3');

const DB_PATH = path.join(__dirname, '..', 'data', 'training.db');
const OUTPUT_PATH = path.join(__dirname, 'student-credentials.json');
const SALT_ROUNDS = 10;
const PASSWORD = 'Student123!'; // Same for all test accounts

const TRACKS = [
  'Python Full Stack',
  'Java Full Stack',
  'Frontend / UI-UX'
];

function main() {
  const db = new Database(DB_PATH);
  const hash = bcrypt.hashSync(PASSWORD, SALT_ROUNDS);

  const credentials = [];
  let created = 0;
  let skipped = 0;

  const checkStmt = db.prepare('SELECT id FROM users WHERE email = ?');
  const insertStmt = db.prepare(
    'INSERT INTO users (email, password_hash, display_name) VALUES (?, ?, ?)'
  );

  for (let i = 1; i <= 50; i++) {
    const track = TRACKS[(i - 1) % TRACKS.length];
    const email = `student${i}.test@skillforge-test.com`;

    if (checkStmt.get(email)) {
      skipped++;
      credentials.push({ id: i, email, password: PASSWORD, displayName: `Student ${i}`, track });
      continue;
    }

    const displayName = `Student ${i} (${track})`;
    insertStmt.run(email, hash, displayName);
    credentials.push({
      id: i,
      email,
      password: PASSWORD,
      displayName,
      track
    });
    created++;
  }

  db.close();

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify({ password: PASSWORD, students: credentials }, null, 2));
  console.log(`✅ Created ${created} students, skipped ${skipped} (already existed)`);
  console.log(`   Credentials saved to ${OUTPUT_PATH}`);
  console.log(`   Track mix: Python Full Stack, Java Full Stack, Frontend/UI-UX`);
}

main();
