const express = require('express');
const router = express.Router();
const systemDesignProblems = require('../data/systemDesignProblems');

/** GET /system-design — list all problems */
router.get('/system-design', (req, res) => {
  res.json({ success: true, problems: systemDesignProblems });
});

/** GET /system-design/:id — get problem details */
router.get('/system-design/:id', (req, res) => {
  const p = systemDesignProblems.find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, problem: p });
});

module.exports = router;
