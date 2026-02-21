/**
 * Lesson feedback (ratings, engagement events) for learner feedback loop.
 */
const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const db = require('../db/database');
const JWT_SECRET = process.env.JWT_SECRET || 'skillforge-dev-secret-change-in-production';

function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET);
      req.userId = decoded.userId;
    } catch (e) {}
  }
  next();
}

router.use(optionalAuth);

/**
 * POST /api/feedback/rating - Rate a lesson (1-5)
 * Body: { day, lessonIndex, rating, feedbackText? }
 */
router.post('/feedback/rating', (req, res) => {
  try {
    const { day, lessonIndex, rating, feedbackText } = req.body;
    const userId = req.userId ?? null;

    if (day == null || lessonIndex == null || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, error: 'day, lessonIndex, rating (1-5) required' });
    }

    db.prepare(`
      INSERT INTO lesson_ratings (user_id, day, lesson_index, rating, feedback_text)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, day, lessonIndex, rating, feedbackText || null);

    res.json({ success: true });
  } catch (err) {
    console.error('Rating error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/feedback/event - Log engagement event (viewed, paused, completed, dropped)
 * Body: { day, lessonIndex, eventType, payload? }
 */
router.post('/feedback/event', (req, res) => {
  try {
    const { day, lessonIndex, eventType, payload } = req.body;
    const userId = req.userId ?? null;

    if (day == null || lessonIndex == null || !eventType) {
      return res.status(400).json({ success: false, error: 'day, lessonIndex, eventType required' });
    }

    db.prepare(`
      INSERT INTO lesson_events (user_id, day, lesson_index, event_type, payload)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, day, lessonIndex, eventType, payload ? JSON.stringify(payload) : null);

    res.json({ success: true });
  } catch (err) {
    console.error('Event error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /api/feedback/summary - Admin: aggregated ratings and drop-off by lesson
 */
router.get('/feedback/summary', (req, res) => {
  try {
    const ratings = db.prepare(`
      SELECT day, lesson_index, AVG(rating) as avg_rating, COUNT(*) as count
      FROM lesson_ratings GROUP BY day, lesson_index
    `).all();
    const events = db.prepare(`
      SELECT day, lesson_index, event_type, COUNT(*) as count
      FROM lesson_events GROUP BY day, lesson_index, event_type
    `).all();

    res.json({ success: true, ratings, events });
  } catch (err) {
    console.error('Feedback summary error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
