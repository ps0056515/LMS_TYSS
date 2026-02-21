const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { getMergedCurriculum } = require('../services/curriculumService');
const { PROJECTS } = require('../data/projects');

/** Total lessons for completion % */
function getTotalLessons() {
  const curriculum = getMergedCurriculum();
  return curriculum.reduce((acc, d) => acc + (d.lessons?.length || 0), 0);
}

/** Streak for a user */
function getStreak(userId) {
  const rows = db.prepare(
    "SELECT DISTINCT date(completed_at) as d FROM progress WHERE user_id = ? ORDER BY d DESC LIMIT 30"
  ).all(userId);
  let streak = 0;
  for (let i = 0; i < rows.length; i++) {
    const expect = new Date();
    expect.setDate(expect.getDate() - i);
    const expectStr = expect.toISOString().slice(0, 10);
    if (rows[i].d === expectStr) streak++;
    else break;
  }
  return streak;
}

/** Count submitted projects for a user */
function getSubmittedProjectCount(userId) {
  const row = db.prepare(
    "SELECT COUNT(*) as c FROM project_submissions WHERE user_id = ? AND status = 'submitted'"
  ).get(userId);
  return row?.c ?? 0;
}

/** Compute score for ranking: completion + quiz avg + streak (heuristic) */
function computeRankScore(completionPct, avgQuiz, streak, projectCount) {
  const quizScore = avgQuiz != null ? avgQuiz : 0;
  const projectBonus = Math.min(projectCount * 2, 20); // cap at 20
  return completionPct * 0.5 + quizScore * 0.3 + Math.min(streak * 2, 15) + projectBonus;
}

/**
 * GET /api/leaderboard
 * Returns ranked learners by completion, quiz score, streak.
 * Public endpoint (no auth required) for gamification.
 */
router.get('/', (req, res) => {
  const totalLessons = getTotalLessons();
  const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);

  const users = db.prepare(
    'SELECT id, display_name, email FROM users WHERE is_admin = 0 OR is_admin IS NULL'
  ).all();
  const progressRows = db.prepare(
    'SELECT user_id, day, lesson_index, quiz_score FROM progress'
  ).all();

  const byUser = {};
  progressRows.forEach((r) => {
    if (!byUser[r.user_id]) byUser[r.user_id] = { completed: 0, quizScores: [] };
    byUser[r.user_id].completed++;
    if (r.quiz_score != null) byUser[r.user_id].quizScores.push(r.quiz_score);
  });

  const totalProjects = PROJECTS.length;
  const leaderboard = users.map((u) => {
    const prog = byUser[u.id] || { completed: 0, quizScores: [] };
    const completionPct = totalLessons > 0 ? (prog.completed / totalLessons) * 100 : 0;
    const avgQuiz = prog.quizScores.length > 0
      ? prog.quizScores.reduce((a, b) => a + b, 0) / prog.quizScores.length
      : null;
    const streak = getStreak(u.id);
    const projectCount = getSubmittedProjectCount(u.id);
    const rankScore = computeRankScore(completionPct, avgQuiz, streak, projectCount);

    return {
      id: u.id,
      name: u.display_name || u.email?.split('@')[0] || 'Anonymous',
      completionPct: Math.round(completionPct),
      avgQuizScore: avgQuiz != null ? Math.round(avgQuiz) : null,
      streak,
      projectCount,
      rankScore
    };
  });

  leaderboard.sort((a, b) => b.rankScore - a.rankScore);
  const top = leaderboard.slice(0, limit);

  res.json({
    success: true,
    leaderboard: top,
    totalProjects
  });
});

module.exports = router;
