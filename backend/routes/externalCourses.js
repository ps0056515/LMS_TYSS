/**
 * External courses catalog - Scrimba-style.
 * Serves curated course data from externalCourses.json
 */
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'externalCourses.json');

function loadData() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { topics: [], courses: [], paths: [] };
  }
}

/** GET /api/external-courses — full catalog */
router.get('/external-courses', (req, res) => {
  try {
    const data = loadData();
    res.json({ success: true, ...data });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/** GET /api/external-courses/by-topic — filter by topic (must precede :id) */
router.get('/external-courses/by-topic', (req, res) => {
  try {
    const topic = req.query.topic || '';
    const data = loadData();
    const courses = topic
      ? (data.courses || []).filter((c) => c.topic === topic)
      : data.courses || [];
    res.json({ success: true, topic, courses });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/** GET /api/external-courses/:id — single course by slug */
router.get('/external-courses/:id', (req, res) => {
  try {
    const { id } = req.params;
    const data = loadData();
    const course = (data.courses || []).find((c) => c.id === id);
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    res.json({ success: true, course });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router;
