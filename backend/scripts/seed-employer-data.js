/**
 * Seed test data for Employer Dashboard.
 * Run: node backend/scripts/seed-employer-data.js
 * Creates: eligible learners (progress + assessment + practice + AI interview), sample opportunities.
 */
require('dotenv').config();
const path = require('path');

// Ensure we're in backend context
process.chdir(path.join(__dirname, '..'));

const db = require('../db/database');
const { getMergedCurriculum } = require('../services/curriculumService');

const bcrypt = require('bcrypt');

function ensureTestUsers() {
  const existing = db.prepare('SELECT id, email, display_name FROM users WHERE is_admin = 0 OR is_admin IS NULL').all();
  if (existing.length >= 3) return existing.slice(0, 5);

  const testUsers = [
    { email: 'test.learner1@example.com', displayName: 'Priya Sharma', center: 'Bangalore Center' },
    { email: 'test.learner2@example.com', displayName: 'Rahul Kumar', center: 'Chennai Center' },
    { email: 'test.learner3@example.com', displayName: 'Anjali Patel', center: 'Mumbai Center' }
  ];

  const hash = bcrypt.hashSync('password123', 10);
  for (const u of testUsers) {
    try {
      db.prepare(
        'INSERT INTO users (email, password_hash, display_name, center) VALUES (?, ?, ?, ?)'
      ).run(u.email, hash, u.displayName, u.center);
    } catch (e) {
      if (!e.message?.includes('UNIQUE')) throw e;
    }
  }
  return db.prepare('SELECT id, email, display_name, center FROM users WHERE is_admin = 0 OR is_admin IS NULL').all();
}

function seedProgressForUser(userId, curriculum, targetPct = 85) {
  const pairs = [];
  curriculum.forEach((d) => {
    const n = d.lessons?.length || 0;
    for (let j = 0; j < n; j++) pairs.push({ day: d.day, lessonIndex: j });
  });
  const total = pairs.length;
  const needCount = Math.ceil((targetPct / 100) * total);

  const insert = db.prepare(
    'INSERT OR IGNORE INTO progress (user_id, day, lesson_index, quiz_score) VALUES (?, ?, ?, ?)'
  );
  for (let i = 0; i < needCount && i < pairs.length; i++) {
    const p = pairs[i];
    const quizScore = 70 + Math.floor(Math.random() * 25);
    insert.run(userId, p.day, p.lessonIndex, quizScore);
  }
}

function seedAssessment(userId) {
  if (db.prepare('SELECT 1 FROM assessments WHERE user_id = ?').get(userId)) return;
  db.prepare(
    'INSERT INTO assessments (user_id, recommended_start_day, recommended_skill_path, assessment_score) VALUES (?, ?, ?, ?)'
  ).run(userId, 1, 'Java Full Stack', 85);
}

function seedPracticeAttempt(userId) {
  if (db.prepare('SELECT 1 FROM practice_attempts WHERE user_id = ?').get(userId)) return;
  db.prepare(
    'INSERT INTO practice_attempts (user_id, track, mode, correct, total, score_pct) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(userId, 'Java Full Stack', 'timed', 12, 15, 80);
}

function seedAIInteview(userId) {
  if (db.prepare('SELECT 1 FROM ai_interview_ratings WHERE user_id = ?').get(userId)) return;
  db.prepare(
    'INSERT INTO ai_interview_ratings (user_id, role_id, mode, experience_level, score, max_score) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(userId, 'backend', 'technical', 'mid', 7.5, 10);
}

function seedOpportunities() {
  const count = db.prepare('SELECT COUNT(*) as c FROM opportunities').get()?.c ?? 0;
  if (count > 0) return;

  const jobs = [
    { title: 'Junior Java Developer', description: 'Looking for freshers with Java, Spring Boot fundamentals. Bangalore/Hybrid.' },
    { title: 'Full Stack Developer (React + Node)', description: '2+ years experience. React, Node.js, SQL. Remote OK.' },
    { title: 'Python Developer - Data Team', description: 'Python, pandas, SQL. Chennai office.' }
  ];

  const insert = db.prepare(
    'INSERT INTO opportunities (org_id, title, description, status) VALUES (?, ?, ?, ?)'
  );
  for (const j of jobs) {
    insert.run(1, j.title, j.description, 'open');
  }
  console.log('  Added', jobs.length, 'opportunities');
}

function main() {
  console.log('Seeding employer test data...');

  const curriculum = getMergedCurriculum();
  const totalLessons = curriculum.reduce((acc, d) => acc + (d.lessons?.length || 0), 0);
  if (totalLessons === 0) {
    console.log('No curriculum found. Skipping progress seed.');
    return;
  }

  const users = ensureTestUsers();
  console.log('  Users:', users.length);

  let seeded = 0;
  for (const u of users.slice(0, 3)) {
    seedProgressForUser(u.id, curriculum, 85);
    seedAssessment(u.id);
    seedPracticeAttempt(u.id);
    seedAIInteview(u.id);
    db.prepare('UPDATE users SET open_to_opportunities = 1 WHERE id = ?').run(u.id);
    seeded++;
  }
  console.log('  Made', seeded, 'users employer-eligible (progress, assessment, practice, AI interview)');

  seedOpportunities();

  const testEmails = ['test.learner1@example.com', 'test.learner2@example.com', 'test.learner3@example.com'];
  const created = users.filter((u) => testEmails.includes(u.email));
  console.log('Done.');
  if (created.length) {
    console.log('Test learners (password: password123):', created.map((u) => u.email).join(', '));
  }
  console.log('Go to /employer to see talent and opportunities.');
}

main();
