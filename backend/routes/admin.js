const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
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
const { computeReadinessScore, getReadinessLevel } = require('../services/readinessService');
const { PROJECTS } = require('../data/projects');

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

function getSubmittedProjectCount(userId) {
  const row = db.prepare(
    "SELECT COUNT(*) as c FROM project_submissions WHERE user_id = ? AND status = 'submitted'"
  ).get(userId);
  return row?.c ?? 0;
}

/** GET /api/admin/eligible - Learners eligible for deployment */
router.get('/eligible', (req, res) => {
  const totalLessons = getTotalLessons();
  const totalProjects = PROJECTS.length;
  const users = db.prepare('SELECT id, email, display_name, center, created_at, last_login_at FROM users').all();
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
    const projectCount = getSubmittedProjectCount(u.id);
    const readinessScore = computeReadinessScore(completionPct, avgQuiz, projectCount);
    const readinessLevel = getReadinessLevel(readinessScore);

    const eligible = completionPct >= ELIGIBILITY_COMPLETION_PCT &&
      (avgQuiz === null || avgQuiz >= ELIGIBILITY_AVG_QUIZ);

    return {
      id: u.id,
      name: u.display_name,
      email: u.email,
      center: u.center,
      completionPct,
      placementScore,
      avgQuizScore: avgQuiz,
      streak,
      projectCount,
      readinessScore,
      readinessLevel: readinessLevel.label,
      lastActive: prog.lastActive,
      eligible
    };
  });

  res.json({ success: true, eligible: results, totalLessons, totalProjects });
});

/** GET /api/admin/analytics - KPIs, charts, activity, practice, AI interview */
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

  // Activity by day (last 14 days)
  const activityByDay = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayStr = d.toISOString().slice(0, 10);
    const count = progressRows.filter((r) => r.completed_at && r.completed_at.slice(0, 10) === dayStr).length;
    activityByDay.push({ date: dayStr, label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), completions: count });
  }

  // Practice attempts
  let practiceAttempts = [];
  let practiceTotal = 0;
  let practiceSumScore = 0;
  try {
    practiceAttempts = db.prepare(
      'SELECT track, COUNT(*) as count, AVG(score_pct) as avg_pct FROM practice_attempts GROUP BY track'
    ).all();
    const allAttempts = db.prepare('SELECT score_pct FROM practice_attempts').all();
    practiceTotal = allAttempts.length;
    practiceSumScore = allAttempts.reduce((s, r) => s + (r.score_pct || 0), 0);
  } catch (e) {
    if (!e.message?.includes('no such table')) throw e;
  }

  // AI interview ratings
  let interviewTotal = 0;
  let interviewSumScore = 0;
  let interviewByRole = [];
  let interviewByMode = [];
  try {
    const interviewRows = db.prepare(
      'SELECT role_id, mode, score, max_score FROM ai_interview_ratings'
    ).all();
    interviewTotal = interviewRows.length;
    interviewSumScore = interviewRows.reduce((s, r) => s + (r.score || 0), 0);
    const byRole = {};
    const byMode = {};
    interviewRows.forEach((r) => {
      byRole[r.role_id] = (byRole[r.role_id] || { count: 0, sum: 0 });
      byRole[r.role_id].count++;
      byRole[r.role_id].sum += r.score || 0;
      const m = r.mode || 'technical';
      byMode[m] = (byMode[m] || { count: 0, sum: 0 });
      byMode[m].count++;
      byMode[m].sum += r.score || 0;
    });
    interviewByRole = Object.entries(byRole).map(([role, v]) => ({
      role,
      count: v.count,
      avgScore: v.count ? Math.round((v.sum / v.count) * 10) / 10 : 0
    })).sort((a, b) => b.count - a.count);
    interviewByMode = Object.entries(byMode).map(([mode, v]) => ({
      mode,
      count: v.count,
      avgScore: v.count ? Math.round((v.sum / v.count) * 10) / 10 : 0
    })).sort((a, b) => b.count - a.count);
  } catch (e) {
    if (!e.message?.includes('no such table')) throw e;
  }

  const projectSubmissions = db.prepare(
    "SELECT COUNT(*) as c FROM project_submissions WHERE status = 'submitted'"
  ).get();
  const projectsSubmitted = projectSubmissions?.c ?? 0;

  res.json({
    success: true,
    kpis: {
      totalLearners,
      activeLearners,
      eligibleCount,
      avgPlacementScore: avgPlacement,
      curriculumCompleted,
      practiceAttempts: practiceTotal,
      practiceAvgScore: practiceTotal ? Math.round((practiceSumScore / practiceTotal) * 10) / 10 : null,
      interviewRatings: interviewTotal,
      interviewAvgScore: interviewTotal ? Math.round((interviewSumScore / interviewTotal) * 10) / 10 : null,
      projectsSubmitted
    },
    placementDistribution: placementBuckets,
    activityByDay,
    practiceByTrack: practiceAttempts,
    interviewByRole,
    interviewByMode
  });
});

/** GET /api/admin/learners - All learners with summary */
router.get('/learners', (req, res) => {
  const totalLessons = getTotalLessons();
  const users = db.prepare('SELECT id, email, display_name, center, created_at FROM users WHERE is_admin = 0 OR is_admin IS NULL').all();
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
    const projectCount = getSubmittedProjectCount(u.id);
    const readinessScore = computeReadinessScore(completionPct, avgQuiz, projectCount);
    const readinessLevel = getReadinessLevel(readinessScore);
    const eligible = completionPct >= ELIGIBILITY_COMPLETION_PCT &&
      (avgQuiz === null || avgQuiz >= ELIGIBILITY_AVG_QUIZ);

    return {
      id: u.id,
      name: u.display_name,
      email: u.email,
      center: u.center,
      createdAt: u.created_at,
      completionPct,
      placementScore,
      avgQuizScore: avgQuiz,
      streak,
      projectCount,
      readinessScore,
      readinessLevel: readinessLevel.label,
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

/** GET /api/admin/feedback-summary - Lesson ratings and engagement events */
router.get('/feedback-summary', (req, res) => {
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
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/admin/interview-stats - AI interview ratings & usage for admin tracking */
router.get('/interview-stats', (req, res) => {
  try {
    let ratings = [];
    try {
      ratings = db.prepare(`
        SELECT r.id, r.user_id, u.display_name, u.email, r.role_id, r.mode, r.experience_level,
               r.score, r.max_score, r.summary, r.created_at
        FROM ai_interview_ratings r
        JOIN users u ON u.id = r.user_id
        ORDER BY r.created_at DESC
        LIMIT 500
      `).all();
    } catch (e) {
      if (!e.message?.includes('no such table')) throw e;
    }

    const byRole = {};
    const byMode = {};
    const byExperience = {};
    let totalRatings = 0;
    let sumScore = 0;

    ratings.forEach((r) => {
      totalRatings++;
      sumScore += r.score;
      byRole[r.role_id] = (byRole[r.role_id] || { count: 0, sum: 0 });
      byRole[r.role_id].count++;
      byRole[r.role_id].sum += r.score;
      byMode[r.mode || 'technical'] = (byMode[r.mode || 'technical'] || { count: 0, sum: 0 });
      byMode[r.mode || 'technical'].count++;
      byMode[r.mode || 'technical'].sum += r.score;
      byExperience[r.experience_level || 'mid'] = (byExperience[r.experience_level || 'mid'] || { count: 0, sum: 0 });
      byExperience[r.experience_level || 'mid'].count++;
      byExperience[r.experience_level || 'mid'].sum += r.score;
    });

    const avgByRole = Object.entries(byRole).map(([role, v]) => ({
      role,
      count: v.count,
      avgScore: v.count ? Math.round((v.sum / v.count) * 10) / 10 : 0
    }));
    const avgByMode = Object.entries(byMode).map(([mode, v]) => ({
      mode,
      count: v.count,
      avgScore: v.count ? Math.round((v.sum / v.count) * 10) / 10 : 0
    }));
    const avgByExperience = Object.entries(byExperience).map(([level, v]) => ({
      experienceLevel: level,
      count: v.count,
      avgScore: v.count ? Math.round((v.sum / v.count) * 10) / 10 : 0
    }));

    res.json({
      success: true,
      totalRatings,
      overallAvgScore: totalRatings ? Math.round((sumScore / totalRatings) * 10) / 10 : 0,
      byRole: avgByRole,
      byMode: avgByMode,
      byExperience: avgByExperience,
      recentRatings: ratings.slice(0, 50)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/admin/job-alignment - Job roles mapped to lessons */
router.get('/job-alignment', (req, res) => {
  try {
    const mappingPath = path.join(__dirname, '..', 'data', 'jobSkillsMapping.json');
    let mapping = {};
    if (fs.existsSync(mappingPath)) {
      mapping = JSON.parse(fs.readFileSync(mappingPath, 'utf8'));
    }
    const curriculum = getMergedCurriculum();
    const lessonById = {};
    curriculum.forEach((d) => {
      (d.lessons || []).forEach((l, i) => {
        const id = l.id || `${d.day}-${i}`;
        lessonById[id] = { title: l.title, day: d.day, dayTitle: d.title };
      });
    });
    const result = Object.entries(mapping).map(([role, ids]) => ({
      role,
      lessons: (ids || []).map((id) => ({ id, ...lessonById[id] })).filter((l) => l.title)
    }));
    res.json({ success: true, jobAlignment: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/admin/content-owners - Content review ownership (from contentOwners.json) */
router.get('/content-owners', (req, res) => {
  try {
    const ownersPath = path.join(__dirname, '..', 'data', 'contentOwners.json');
    const owners = fs.existsSync(ownersPath)
      ? JSON.parse(fs.readFileSync(ownersPath, 'utf8'))
      : {};
    res.json({ success: true, owners });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const SCHEDULE_PATH = path.join(__dirname, '..', 'data', 'lessonSchedule.json');

function loadSchedule() {
  try {
    if (fs.existsSync(SCHEDULE_PATH)) {
      const raw = fs.readFileSync(SCHEDULE_PATH, 'utf8');
      const data = JSON.parse(raw);
      delete data._comment;
      return data;
    }
  } catch (e) {
    console.warn('Could not load schedule:', e.message);
  }
  return {};
}

function saveSchedule(data) {
  const dir = path.dirname(SCHEDULE_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const toSave = { _comment: 'Date (YYYY-MM-DD) -> lessons. Admins edit via Admin > Schedule.' };
  Object.keys(data).filter((k) => !k.startsWith('_')).forEach((k) => { toSave[k] = data[k]; });
  fs.writeFileSync(SCHEDULE_PATH, JSON.stringify(toSave, null, 2), 'utf8');
}

/** GET /api/admin/schedule - Full schedule */
router.get('/schedule', (req, res) => {
  try {
    const schedule = loadSchedule();
    res.json({ success: true, schedule });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** PUT /api/admin/schedule - Update schedule for a date */
router.put('/schedule', (req, res) => {
  try {
    const { date, lessons } = req.body;
    if (!date || typeof date !== 'string') {
      return res.status(400).json({ success: false, error: 'date (YYYY-MM-DD) required' });
    }
    const schedule = loadSchedule();
    if (Array.isArray(lessons)) {
      schedule[date] = lessons.filter((l) => l?.skillPath && l?.day != null && l?.lessonIndex != null);
    }
    saveSchedule(schedule);
    res.json({ success: true, schedule: loadSchedule() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/admin/learners/:id - Single learner detail */
router.get('/learners/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) return res.status(400).json({ success: false, error: 'Invalid user id' });

  const user = db.prepare('SELECT id, email, display_name, center, created_at, last_login_at FROM users WHERE id = ?').get(userId);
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
  const projectCount = getSubmittedProjectCount(userId);
  const readinessScore = computeReadinessScore(completionPct, avgQuiz, projectCount);
  const readinessLevel = getReadinessLevel(readinessScore);

  res.json({
    success: true,
    learner: {
      id: user.id,
      email: user.email,
      displayName: user.display_name,
      center: user.center,
      createdAt: user.created_at,
      lastLoginAt: user.last_login_at,
      completionPct,
      completedCount: progressRows.length,
      totalLessons,
      avgQuizScore: avgQuiz,
      streak: getStreak(userId),
      projectCount,
      readinessScore,
      readinessLevel: readinessLevel.label,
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
