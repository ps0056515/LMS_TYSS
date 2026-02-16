const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAdmin } = require('../middleware/auth');
const { getMergedCurriculum } = require('../services/curriculumService');
const { runAudit } = require('../services/auditService');
const {
  updateLesson,
  approveLesson,
  getOverride,
  getAllOverrides
} = require('../services/contentOverridesService');

router.use(requireAdmin);

/** Total lessons in curriculum for completion % */
function getTotalLessons() {
  const curriculum = getMergedCurriculum();
  return curriculum.reduce((acc, d) => acc + (d.lessons?.length || 0), 0);
}

/** Compute streak for a user */
function getStreak(userId) {
  const rows = db.prepare(
    "SELECT DISTINCT date(completed_at) as d FROM progress WHERE user_id = ? ORDER BY d DESC LIMIT 30"
  ).all(userId);
  let streak = 0;
  const today = new Date().toISOString().slice(0, 10);
  for (let i = 0; i < rows.length; i++) {
    const expect = new Date();
    expect.setDate(expect.getDate() - i);
    const expectStr = expect.toISOString().slice(0, 10);
    if (rows[i].d === expectStr) streak++;
    else break;
  }
  return streak;
}

/** Eligibility: completion >= 80%, avg quiz >= 70% (or no quiz yet = pass) */
const ELIGIBILITY_COMPLETION_PCT = 80;
const ELIGIBILITY_AVG_QUIZ = 70;

/** GET /api/admin/eligible - Learners eligible for deployment */
router.get('/eligible', (req, res) => {
  const totalLessons = getTotalLessons();
  const users = db.prepare('SELECT id, email, display_name, created_at, last_login_at FROM users').all();
  const progressRows = db.prepare(
    'SELECT user_id, day, lesson_index, quiz_score, completed_at FROM progress'
  ).all();
  const assessmentRows = db.prepare(
    'SELECT user_id, assessment_score, recommended_start_day FROM assessments'
  ).all();

  const byUser = {};
  progressRows.forEach((r) => {
    if (!byUser[r.user_id]) byUser[r.user_id] = { completed: 0, quizScores: [], lastActive: null };
    byUser[r.user_id].completed++;
    if (r.quiz_score != null) byUser[r.user_id].quizScores.push(r.quiz_score);
    if (r.completed_at && (!byUser[r.user_id].lastActive || r.completed_at > byUser[r.user_id].lastActive)) {
      byUser[r.user_id].lastActive = r.completed_at;
    }
  });

  const assessmentByUser = {};
  assessmentRows.forEach((r) => {
    assessmentByUser[r.user_id] = { score: r.assessment_score, recommendedDay: r.recommended_start_day };
  });

  const results = users.map((u) => {
    const prog = byUser[u.id] || { completed: 0, quizScores: [], lastActive: null };
    const completionPct = totalLessons > 0 ? Math.round((prog.completed / totalLessons) * 100) : 0;
    const avgQuiz = prog.quizScores.length > 0
      ? Math.round(prog.quizScores.reduce((a, b) => a + b, 0) / prog.quizScores.length)
      : null;
    const assessment = assessmentByUser[u.id];
    const placementScore = assessment?.score != null ? Math.round(assessment.score) : null;
    const streak = getStreak(u.id);

    const eligible = completionPct >= ELIGIBILITY_COMPLETION_PCT &&
      (avgQuiz === null || avgQuiz >= ELIGIBILITY_AVG_QUIZ);

    return {
      id: u.id,
      name: u.display_name,
      email: u.email,
      completionPct,
      placementScore,
      avgQuizScore: avgQuiz,
      streak,
      lastActive: prog.lastActive,
      eligible
    };
  });

  res.json({ success: true, eligible: results, totalLessons });
});

/** GET /api/admin/analytics - KPIs and analytics */
router.get('/analytics', (req, res) => {
  const totalLessons = getTotalLessons();
  const users = db.prepare('SELECT id, created_at FROM users').all();
  const progressRows = db.prepare('SELECT user_id, completed_at, quiz_score FROM progress').all();
  const assessmentRows = db.prepare('SELECT user_id, assessment_score, recommended_start_day FROM assessments').all();

  const totalLearners = users.length;
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const activeUserIds = new Set(
    progressRows
      .filter((r) => r.completed_at && new Date(r.completed_at) >= sevenDaysAgo)
      .map((r) => r.user_id)
  );
  const activeLearners = activeUserIds.size;

  const completionByUser = {};
  const quizScoresByUser = {};
  progressRows.forEach((r) => {
    completionByUser[r.user_id] = (completionByUser[r.user_id] || 0) + 1;
    if (r.quiz_score != null) {
      if (!quizScoresByUser[r.user_id]) quizScoresByUser[r.user_id] = [];
      quizScoresByUser[r.user_id].push(r.quiz_score);
    }
  });

  let eligibleCount = 0;
  users.forEach((u) => {
    const completed = completionByUser[u.id] || 0;
    const pct = totalLessons > 0 ? (completed / totalLessons) * 100 : 0;
    const scores = quizScoresByUser[u.id] || [];
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 100;
    if (pct >= ELIGIBILITY_COMPLETION_PCT && avg >= ELIGIBILITY_AVG_QUIZ) eligibleCount++;
  });

  const placementScores = assessmentRows.map((r) => r.assessment_score).filter((s) => s != null);
  const avgPlacement = placementScores.length
    ? Math.round(placementScores.reduce((a, b) => a + b, 0) / placementScores.length)
    : null;

  const placementBuckets = { '0-20': 0, '21-40': 0, '41-60': 0, '61-80': 0, '81-100': 0 };
  placementScores.forEach((s) => {
    if (s <= 20) placementBuckets['0-20']++;
    else if (s <= 40) placementBuckets['21-40']++;
    else if (s <= 60) placementBuckets['41-60']++;
    else if (s <= 80) placementBuckets['61-80']++;
    else placementBuckets['81-100']++;
  });

  const curriculumCompleted = users.filter((u) => {
    const c = completionByUser[u.id] || 0;
    return totalLessons > 0 && c >= totalLessons;
  }).length;

  res.json({
    success: true,
    kpis: {
      totalLearners,
      activeLearners,
      eligibleCount,
      avgPlacementScore: avgPlacement,
      curriculumCompleted
    },
    placementDistribution: placementBuckets
  });
});

/** GET /api/admin/learners - All learners with summary */
router.get('/learners', (req, res) => {
  const totalLessons = getTotalLessons();
  const users = db.prepare('SELECT id, email, display_name, created_at FROM users WHERE is_admin = 0 OR is_admin IS NULL').all();
  const progressRows = db.prepare('SELECT user_id, day, lesson_index, quiz_score, completed_at FROM progress').all();
  const assessmentRows = db.prepare('SELECT user_id, assessment_score, recommended_start_day FROM assessments ORDER BY id DESC').all();

  const byUser = {};
  progressRows.forEach((r) => {
    if (!byUser[r.user_id]) byUser[r.user_id] = { completed: 0, quizScores: [], lastActive: null };
    byUser[r.user_id].completed++;
    if (r.quiz_score != null) byUser[r.user_id].quizScores.push(r.quiz_score);
    if (r.completed_at && (!byUser[r.user_id].lastActive || r.completed_at > byUser[r.user_id].lastActive)) {
      byUser[r.user_id].lastActive = r.completed_at;
    }
  });

  const latestAssessment = {};
  assessmentRows.forEach((r) => {
    if (!latestAssessment[r.user_id]) latestAssessment[r.user_id] = { score: r.assessment_score, recommendedDay: r.recommended_start_day };
  });

  const results = users.map((u) => {
    const prog = byUser[u.id] || { completed: 0, quizScores: [], lastActive: null };
    const completionPct = totalLessons > 0 ? Math.round((prog.completed / totalLessons) * 100) : 0;
    const avgQuiz = prog.quizScores.length > 0
      ? Math.round(prog.quizScores.reduce((a, b) => a + b, 0) / prog.quizScores.length)
      : null;
    const assessment = latestAssessment[u.id];
    const placementScore = assessment?.score != null ? Math.round(assessment.score) : null;
    const streak = getStreak(u.id);
    const eligible = completionPct >= ELIGIBILITY_COMPLETION_PCT &&
      (avgQuiz === null || avgQuiz >= ELIGIBILITY_AVG_QUIZ);

    return {
      id: u.id,
      name: u.display_name,
      email: u.email,
      createdAt: u.created_at,
      completionPct,
      placementScore,
      avgQuizScore: avgQuiz,
      streak,
      lastActive: prog.lastActive,
      completedCount: prog.completed,
      totalLessons,
      eligible
    };
  });

  res.json({ success: true, learners: results });
});

/** GET /api/admin/audit - Content audit report (quality metrics) */
router.get('/audit', (req, res) => {
  try {
    const report = runAudit();
    res.json({ success: true, report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/** GET /api/admin/content - Get full curriculum for review (with overrides applied) */
router.get('/content', (req, res) => {
  try {
    const curriculum = getMergedCurriculum();
    const overrides = getAllOverrides();
    res.json({ success: true, curriculum, overrides });
  } catch (err) {
    console.error('Content error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/** PATCH /api/admin/content/:day/:lessonIndex - Update lesson content */
router.patch('/content/:day/:lessonIndex', (req, res) => {
  try {
    const day = parseInt(req.params.day, 10);
    const lessonIndex = parseInt(req.params.lessonIndex, 10);
    if (isNaN(day) || isNaN(lessonIndex)) {
      return res.status(400).json({ success: false, error: 'Invalid day or lesson index' });
    }
    const content = req.body;
    const userId = req.userId || req.userEmail || 'admin';
    const result = updateLesson(day, lessonIndex, content, userId);
    res.json({ success: true, override: result });
  } catch (err) {
    console.error('Update content error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/** POST /api/admin/content/:day/:lessonIndex/approve - Approve lesson */
router.post('/content/:day/:lessonIndex/approve', (req, res) => {
  try {
    const day = parseInt(req.params.day, 10);
    const lessonIndex = parseInt(req.params.lessonIndex, 10);
    if (isNaN(day) || isNaN(lessonIndex)) {
      return res.status(400).json({ success: false, error: 'Invalid day or lesson index' });
    }
    const userId = req.userId || req.userEmail || 'admin';
    const result = approveLesson(day, lessonIndex, userId);
    res.json({ success: true, override: result });
  } catch (err) {
    console.error('Approve content error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/admin/learners/:id - Single learner detail */
router.get('/learners/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) return res.status(400).json({ success: false, error: 'Invalid user id' });

  const user = db.prepare('SELECT id, email, display_name, created_at, last_login_at FROM users WHERE id = ?').get(userId);
  if (!user) return res.status(404).json({ success: false, error: 'User not found' });

  const progressRows = db.prepare(
    'SELECT day, lesson_index, quiz_score, completed_at, time_spent_seconds FROM progress WHERE user_id = ? ORDER BY day, lesson_index'
  ).all(userId);
  const assessmentRows = db.prepare(
    'SELECT assessment_score, recommended_start_day, completed_at FROM assessments WHERE user_id = ? ORDER BY id DESC'
  ).all(userId);
  const totalLessons = getTotalLessons();

  const quizScores = progressRows.map((r) => r.quiz_score).filter((s) => s != null);
  const avgQuiz = quizScores.length
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : null;
  const completionPct = totalLessons > 0 ? Math.round((progressRows.length / totalLessons) * 100) : 0;

  res.json({
    success: true,
    learner: {
      id: user.id,
      email: user.email,
      displayName: user.display_name,
      createdAt: user.created_at,
      lastLoginAt: user.last_login_at,
      completionPct,
      completedCount: progressRows.length,
      totalLessons,
      avgQuizScore: avgQuiz,
      streak: getStreak(userId),
      placementAssessments: assessmentRows.map((a) => ({
        score: a.assessment_score,
        recommendedDay: a.recommended_start_day,
        completedAt: a.completed_at
      })),
      progress: progressRows.map((r) => ({
        day: r.day,
        lessonIndex: r.lesson_index,
        quizScore: r.quiz_score,
        completedAt: r.completed_at,
        timeSpentSeconds: r.time_spent_seconds
      }))
    }
  });
});

module.exports = router;
