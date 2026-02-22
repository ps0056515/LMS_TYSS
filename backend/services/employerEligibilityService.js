/**
 * Employer-selectable eligibility.
 * Learners must meet ALL: curriculum ≥80%, placement assessment, ≥1 practice exam, ≥1 AI interview.
 */
const db = require('../db/database');
const { getMergedCurriculum } = require('./curriculumService');
const { computeReadinessScore, getReadinessLevel } = require('./readinessService');
const { PROJECTS } = require('../data/projects');

const MIN_COMPLETION_PCT = 80;
const MIN_AVG_QUIZ = 70;

function getTotalLessons() {
  const curriculum = getMergedCurriculum();
  return curriculum.reduce((acc, d) => acc + (d.lessons?.length || 0), 0);
}

function getSubmittedProjectCount(userId) {
  const row = db.prepare(
    "SELECT COUNT(*) as c FROM project_submissions WHERE user_id = ? AND status = 'submitted'"
  ).get(userId);
  return row?.c ?? 0;
}

/**
 * Check if a learner meets employer-selectable criteria.
 * All must be true: curriculum ≥80%, has placement, ≥1 practice attempt, ≥1 AI interview.
 */
function isEmployerSelectable(userId) {
  const totalLessons = getTotalLessons();
  if (totalLessons === 0) return false;

  const progressRows = db.prepare('SELECT day, lesson_index, quiz_score FROM progress WHERE user_id = ?').all(userId);
  const completionPct = Math.round((progressRows.length / totalLessons) * 100);

  const hasAssessment = db.prepare('SELECT 1 FROM assessments WHERE user_id = ?').get(userId);
  const practiceCount = db.prepare('SELECT COUNT(*) as c FROM practice_attempts WHERE user_id = ?').get(userId)?.c ?? 0;
  const aiInterviewCount = db.prepare('SELECT COUNT(*) as c FROM ai_interview_ratings WHERE user_id = ?').get(userId)?.c ?? 0;

  const quizScores = progressRows.map((r) => r.quiz_score).filter((s) => s != null);
  const avgQuiz = quizScores.length > 0
    ? quizScores.reduce((a, b) => a + b, 0) / quizScores.length
    : null;
  const quizOk = avgQuiz === null || avgQuiz >= MIN_AVG_QUIZ;

  return completionPct >= MIN_COMPLETION_PCT
    && !!hasAssessment
    && practiceCount >= 1
    && aiInterviewCount >= 1
    && quizOk;
}

/**
 * Get full learner stats for employer talent list.
 */
function getEmployerTalentList(filters = {}) {
  const totalLessons = getTotalLessons();
  const users = db.prepare(
    'SELECT id, email, display_name, center, open_to_opportunities FROM users WHERE (is_admin = 0 OR is_admin IS NULL)'
  ).all();

  const progressRows = db.prepare('SELECT user_id, day, lesson_index, quiz_score FROM progress').all();
  const assessmentByUser = {};
  db.prepare('SELECT user_id FROM assessments').all().forEach((r) => { assessmentByUser[r.user_id] = true; });
  const practiceByUser = {};
  db.prepare('SELECT user_id, COUNT(*) as c FROM practice_attempts GROUP BY user_id').all()
    .forEach((r) => { practiceByUser[r.user_id] = r.c; });
  const aiInterviewByUser = {};
  db.prepare('SELECT user_id, COUNT(*) as c FROM ai_interview_ratings GROUP BY user_id').all()
    .forEach((r) => { aiInterviewByUser[r.user_id] = r.c; });

  const byUser = {};
  progressRows.forEach((r) => {
    if (!byUser[r.user_id]) byUser[r.user_id] = { completed: 0, quizScores: [] };
    byUser[r.user_id].completed++;
    if (r.quiz_score != null) byUser[r.user_id].quizScores.push(r.quiz_score);
  });

  const results = [];
  for (const u of users) {
    const prog = byUser[u.id] || { completed: 0, quizScores: [] };
    const completionPct = totalLessons > 0 ? Math.round((prog.completed / totalLessons) * 100) : 0;
    const avgQuiz = prog.quizScores.length > 0
      ? Math.round(prog.quizScores.reduce((a, b) => a + b, 0) / prog.quizScores.length)
      : null;
    const hasAssessment = !!assessmentByUser[u.id];
    const practiceCount = practiceByUser[u.id] ?? 0;
    const aiInterviewCount = aiInterviewByUser[u.id] ?? 0;
    const quizOk = avgQuiz === null || avgQuiz >= MIN_AVG_QUIZ;

    const selectable = completionPct >= MIN_COMPLETION_PCT
      && hasAssessment
      && practiceCount >= 1
      && aiInterviewCount >= 1
      && quizOk;

    if (!selectable) continue;

    const projectCount = getSubmittedProjectCount(u.id);
    const readinessScore = computeReadinessScore(completionPct, avgQuiz, projectCount);
    const readinessLevel = getReadinessLevel(readinessScore);

    if (filters.openToOutreachOnly && !u.open_to_opportunities) continue;
    if (filters.center && u.center !== filters.center) continue;
    if (filters.minReadiness != null && (readinessScore || 0) < filters.minReadiness) continue;

    results.push({
      id: u.id,
      name: u.display_name,
      email: u.email,
      center: u.center,
      completionPct,
      avgQuizScore: avgQuiz,
      projectCount,
      readinessScore,
      readinessLevel: readinessLevel.label,
      openToOpportunities: !!u.open_to_opportunities
    });
  }

  return results;
}

module.exports = {
  isEmployerSelectable,
  getEmployerTalentList,
  MIN_COMPLETION_PCT
};
