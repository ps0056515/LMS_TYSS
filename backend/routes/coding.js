const express = require('express');
const router = express.Router();
const problems = require('../data/codingProblems');

/** GET /problems — list all problems with optional filters (mounted at /api/coding) */
router.get('/problems', (req, res) => {
  let list = [...problems];
  const { track, topic, difficulty } = req.query;
  if (track) list = list.filter((p) => p.track === track);
  if (topic) list = list.filter((p) => p.topic === topic);
  if (difficulty) list = list.filter((p) => (p.difficulty || '').toLowerCase() === difficulty.toLowerCase());

  const byTrack = {};
  list.forEach((p) => {
    if (!byTrack[p.track]) byTrack[p.track] = [];
    byTrack[p.track].push({
      id: p.id,
      title: p.title,
      topic: p.topic,
      difficulty: p.difficulty || 'easy',
    });
  });

  res.json({
    success: true,
    problems: list.map((p) => ({
      id: p.id,
      title: p.title,
      track: p.track,
      topic: p.topic,
      difficulty: p.difficulty || 'easy',
    })),
    byTrack,
  });
});

/** GET /problems/:id — get full problem details */
router.get('/problems/:id', (req, res) => {
  const p = problems.find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ success: false, error: 'Problem not found' });
  res.json({ success: true, problem: p });
});

/** GET /tracks — list unique tracks for filter */
router.get('/tracks', (req, res) => {
  const tracks = [...new Set(problems.map((p) => p.track))];
  res.json({ success: true, tracks });
});

module.exports = router;
