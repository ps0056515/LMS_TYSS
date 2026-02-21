const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');
const { getMergedCurriculum } = require('../services/curriculumService');
const { computeReadinessScore, getReadinessLevel } = require('../services/readinessService');
const { PROJECTS } = require('../data/projects');

/**
 * GET /api/recommendations
 * Returns AI-assisted personalized recommendations:
 * - nextLesson: next incomplete lesson to continue
 * - recommendedSkillPath: from placement (or most progress)
 * - suggestedProjects: projects matching skill path
 * - suggestedLessons: lessons to reinforce weak areas
 */
router.get('/', requireAuth, (req, res) => {
  const userId = req.userId;

  const curriculum = getMergedCurriculum();
  const progressRows = db.prepare('SELECT day, lesson_index FROM progress WHERE user_id = ?').all(userId);
  const completed = new Set(progressRows.map((r) => `${r.day}-${r.lesson_index}`));

  const assessment = db.prepare(
    'SELECT recommended_start_day, recommended_skill_path FROM assessments WHERE user_id = ? ORDER BY id DESC LIMIT 1'
  ).get(userId);
  const recommendedSkillPath = assessment?.recommended_skill_path || 'Java Full Stack';
  const recommendedStartDay = assessment?.recommended_start_day || 1;

  let nextLesson = null;
  for (let i = 0; i < curriculum.length; i++) {
    const day = curriculum[i];
    for (let j = 0; j < (day.lessons?.length || 0); j++) {
      const key = `${day.day}-${j}`;
      if (!completed.has(key)) {
        nextLesson = {
          day: day.day,
          lessonIndex: j,
          title: day.lessons[j]?.title,
          dayTitle: day.title,
          skillPath: day.skillPath
        };
        break;
      }
    }
    if (nextLesson) break;
  }

  const suggestedProjects = PROJECTS
    .filter((p) => p.skillPath === recommendedSkillPath)
    .slice(0, 3)
    .map((p) => ({ id: p.id, title: p.title, difficulty: p.difficulty }));

  const pathProgress = {};
  for (const r of progressRows) {
    const dayEntry = curriculum.find((d) => d.day === r.day);
    const path = dayEntry?.skillPath || 'Other';
    pathProgress[path] = (pathProgress[path] || 0) + 1;
  }

  const totalLessons = curriculum.reduce((acc, d) => acc + (d.lessons?.length || 0), 0);
  const completionPct = totalLessons > 0 ? (completed.size / totalLessons) * 100 : 0;
  const quizRows = db.prepare('SELECT quiz_score FROM progress WHERE user_id = ? AND quiz_score IS NOT NULL').all(userId);
  const avgQuiz = quizRows.length > 0
    ? quizRows.reduce((a, r) => a + r.quiz_score, 0) / quizRows.length
    : null;
  const projectCount = db.prepare(
    "SELECT COUNT(*) as c FROM project_submissions WHERE user_id = ? AND status = 'submitted'"
  ).get(userId)?.c ?? 0;
  const readinessScore = computeReadinessScore(completionPct, avgQuiz, projectCount);
  const readinessLevel = getReadinessLevel(readinessScore);

  res.json({
    success: true,
    nextLesson,
    recommendedSkillPath,
    recommendedStartDay,
    suggestedProjects,
    pathProgress: Object.entries(pathProgress).map(([path, count]) => ({ path, count })),
    completedCount: completed.size,
    totalLessons,
    readinessScore,
    readinessLevel: readinessLevel.label,
    projectCount
  });
});

module.exports = router;
