const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { getMergedCurriculum } = require('../services/curriculumService');
const { requireAuth } = require('../middleware/auth');

const QUESTIONS = [
  // Java
  { id: 'a1', q: 'What does JDK stand for?', options: ['Java Development Kit', 'Java Design Kernel'], correct: 0, skillPath: 'Java Full Stack' },
  { id: 'a2', q: 'Which keyword defines a class in Java?', options: ['class', 'struct'], correct: 0, skillPath: 'Java Full Stack' },
  { id: 'a3', q: 'What is the entry point of a Java program?', options: ['main()', 'run()'], correct: 0, skillPath: 'Java Full Stack' },
  // Python
  { id: 'a4', q: 'How do you define a list in Python?', options: ['my_list = []', 'my_list = list()'], correct: 0, skillPath: 'Python Full Stack' },
  { id: 'a5', q: 'What keyword defines a function in Python?', options: ['def', 'function'], correct: 0, skillPath: 'Python Full Stack' },
  { id: 'a6', q: 'What does pip do?', options: ['Installs Python packages', 'Runs Python scripts'], correct: 0, skillPath: 'Python Full Stack' },
  // Frontend
  { id: 'a7', q: 'What is React primarily used for?', options: ['Building user interfaces', 'Database queries'], correct: 0, skillPath: 'Frontend Technologies' },
  { id: 'a8', q: 'Which CSS property controls layout direction?', options: ['flex-direction', 'layout-mode'], correct: 0, skillPath: 'Frontend Technologies' },
  { id: 'a9', q: 'What does DOM stand for?', options: ['Document Object Model', 'Data Output Module'], correct: 0, skillPath: 'Frontend Technologies' }
];

router.get('/questions', (req, res) => {
  res.json({ success: true, questions: QUESTIONS });
});

router.post('/submit', requireAuth, (req, res) => {
  const userId = req.userId;
  const { answers } = req.body;
  if (!Array.isArray(answers) || answers.length === 0) return res.status(400).json({ success: false, error: 'answers required' });
  let correct = 0;
  const pathScores = {};
  QUESTIONS.forEach((q, i) => {
    if (answers[i] === q.correct) {
      correct++;
      if (q.skillPath) pathScores[q.skillPath] = (pathScores[q.skillPath] || 0) + 1;
    }
  });
  const score = (correct / QUESTIONS.length) * 100;
  const curriculum = getMergedCurriculum();
  const totalDays = curriculum.length;
  let recommendedDay = 1;
  if (score >= 80) recommendedDay = Math.min(5, totalDays);
  else if (score >= 50) recommendedDay = Math.min(3, totalDays);

  let recommendedSkillPath = 'Java Full Stack';
  const paths = Object.entries(pathScores).sort((a, b) => b[1] - a[1]);
  if (paths.length > 0) recommendedSkillPath = paths[0][0];

  try {
    db.prepare('INSERT INTO assessments (user_id, recommended_start_day, recommended_skill_path, answers, assessment_score) VALUES (?, ?, ?, ?, ?)')
      .run(userId, recommendedDay, recommendedSkillPath, JSON.stringify(answers), score);
  } catch (e) {}
  res.json({
    success: true,
    score,
    correct,
    total: QUESTIONS.length,
    recommendedStartDay: recommendedDay,
    recommendedSkillPath,
    message: `Start at Day ${recommendedDay} on the ${recommendedSkillPath} path`
  });
});

router.get('/result', requireAuth, (req, res) => {
  const userId = req.userId;
  const row = db.prepare('SELECT recommended_start_day, recommended_skill_path FROM assessments WHERE user_id = ? ORDER BY id DESC LIMIT 1').get(userId);
  if (!row) return res.json({ success: true, hasResult: false });
  res.json({
    success: true,
    hasResult: true,
    recommendedStartDay: row.recommended_start_day,
    recommendedSkillPath: row.recommended_skill_path || 'Java Full Stack'
  });
});

module.exports = router;
