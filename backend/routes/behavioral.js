const express = require('express');
const router = express.Router();
const behavioral = require('../data/behavioralQuestions');

router.get('/behavioral', (req, res) => {
  res.json({ success: true, ...behavioral });
});

module.exports = router;
