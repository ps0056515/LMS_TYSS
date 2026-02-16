const express = require('express');
const router = express.Router();
const db = require('../db/database');
const questions = require('../data/interviewQuestions');
const { requireAuth } = require('../middleware/auth');

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

router.use(requireAuth);

router.get('/start', (req, res) => {
  const userId = req.userId;
  const count = Math.min(parseInt(req.query.count, 10) || 5, 10);
  const selected = shuffle(questions).slice(0, count);
  try {
    db.prepare('INSERT INTO interview_sessions (user_id, question_ids, current_index) VALUES (?, ?, 0)').run(userId, selected.map((q) => q.id).join(','));
  } catch (e) {
    db.prepare('DELETE FROM interview_sessions WHERE user_id = ?').run(userId);
    db.prepare('INSERT INTO interview_sessions (user_id, question_ids, current_index) VALUES (?, ?, 0)').run(userId, selected.map((q) => q.id).join(','));
  }
  res.json({ success: true, questions: selected, total: selected.length });
});

router.get('/current', (req, res) => {
  const userId = req.userId;
  const row = db.prepare('SELECT question_ids, current_index FROM interview_sessions WHERE user_id = ? ORDER BY id DESC LIMIT 1').get(userId);
  if (!row) return res.json({ success: true, question: null, index: -1, total: 0 });
  const ids = row.question_ids.split(',').filter(Boolean);
  const idx = row.current_index;
  const q = ids[idx] ? questions.find((qu) => qu.id === ids[idx]) : null;
  res.json({ success: true, question: q, index: idx, total: ids.length });
});

router.post('/next', (req, res) => {
  const userId = req.userId;
  const row = db.prepare('SELECT id FROM interview_sessions WHERE user_id = ? ORDER BY id DESC LIMIT 1').get(userId);
  if (row) db.prepare('UPDATE interview_sessions SET current_index = current_index + 1 WHERE id = ?').run(row.id);
  res.json({ success: true });
});

router.post('/reset', (req, res) => {
  const userId = req.userId;
  db.prepare('DELETE FROM interview_sessions WHERE user_id = ?').run(userId);
  res.json({ success: true });
});

module.exports = router;
