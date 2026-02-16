const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.get('/queue', (req, res) => {
  const userId = req.userId;
  const now = new Date().toISOString();
  const rows = db.prepare(
    `SELECT lesson_id, day, lesson_index FROM review_queue
     WHERE user_id = ? AND next_review_at <= ?
     ORDER BY next_review_at ASC LIMIT 10`
  ).all(userId, now);
  res.json({ success: true, queue: rows });
});

router.post('/schedule', (req, res) => {
  const userId = req.userId;
  const { lessonId, day, lessonIndex, masteryLevel } = req.body;
  if (!lessonId || day == null || lessonIndex == null) {
    return res.status(400).json({ success: false, error: 'lessonId, day, lessonIndex required' });
  }
  const level = Math.min(1, Math.max(0, masteryLevel ?? 0.7));
  const daysOut = [1, 3, 7, 14][Math.min(Math.floor(level * 4), 3)];
  const next = new Date();
  next.setDate(next.getDate() + daysOut);
  const nextReview = next.toISOString().slice(0, 19).replace('T', ' ');
  try {
    const existing = db.prepare('SELECT id FROM review_queue WHERE user_id = ? AND lesson_id = ?').get(userId, lessonId);
    if (existing) {
      db.prepare('UPDATE review_queue SET mastery_level = ?, next_review_at = ?, review_count = review_count + 1 WHERE id = ?').run(level, nextReview, existing.id);
    } else {
      db.prepare('INSERT INTO review_queue (user_id, lesson_id, day, lesson_index, mastery_level, next_review_at) VALUES (?, ?, ?, ?, ?, ?)').run(userId, lessonId, day, lessonIndex, level, nextReview);
    }
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.get('/due-count', (req, res) => {
  const userId = req.userId;
  const now = new Date().toISOString();
  const count = db.prepare('SELECT COUNT(*) as c FROM review_queue WHERE user_id = ? AND next_review_at <= ?').get(userId, now).c;
  res.json({ success: true, count: count });
});

module.exports = router;
