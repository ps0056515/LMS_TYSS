/**
 * Project-readiness score (0-100) for deployment eligibility.
 * Based on: Technical (quiz), Project completion, Curriculum completion, Engagement (streak).
 * Doc weights: 30% technical, 25% project, 20% completion, 15% communication, 10% speed.
 * Simplified: 35% completion, 35% quiz, 30% projects (submitted vs recommended min).
 */
const RECOMMENDED_PROJECTS = 3; // minimum projects to hit full project score

/**
 * Compute readiness score 0-100.
 * @param {number} completionPct - Curriculum completion 0-100
 * @param {number|null} avgQuiz - Average quiz score 0-100, or null
 * @param {number} submittedProjects - Count of submitted projects
 */
function computeReadinessScore(completionPct, avgQuiz, submittedProjects) {
  const completionScore = Math.min(100, completionPct);
  const quizScore = avgQuiz != null ? Math.min(100, avgQuiz) : 50; // 50 if no quizzes yet
  const projectRatio = Math.min(1, submittedProjects / RECOMMENDED_PROJECTS);
  const projectScore = projectRatio * 100;

  return Math.round(
    0.35 * completionScore +
    0.35 * quizScore +
    0.30 * projectScore
  );
}

/**
 * Get readiness level label for display.
 */
function getReadinessLevel(score) {
  if (score >= 95) return { label: 'Platinum', stars: 4 };
  if (score >= 85) return { label: 'Gold', stars: 3 };
  if (score >= 75) return { label: 'Silver', stars: 2 };
  if (score >= 60) return { label: 'Bronze', stars: 1 };
  return { label: 'In progress', stars: 0 };
}

module.exports = {
  computeReadinessScore,
  getReadinessLevel,
  RECOMMENDED_PROJECTS
};
