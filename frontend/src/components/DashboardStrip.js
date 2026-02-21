import React from 'react';
import './DashboardStrip.css';

function DashboardStrip({
  curriculum,
  progress,
  streak,
  completedLessons,
  totalLessons,
  recommendations,
  onContinue,
  onOpenProjects
}) {
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const getNextLesson = () => {
    if (!curriculum?.length) return null;
    for (let i = 0; i < curriculum.length; i++) {
      const day = curriculum[i];
      for (let j = 0; j < (day.lessons?.length || 0); j++) {
        const key = `${day.day}-${j}`;
        const done = progress[key] === true || (progress[key]?.completed === true);
        if (!done) return { day: day.day, lesson: j, title: day.lessons[j]?.title, dayTitle: day.title };
      }
    }
    return null;
  };

  const nextLesson = getNextLesson();
  const suggestedProjects = recommendations?.suggestedProjects || [];
  const recommendedPath = recommendations?.recommendedSkillPath;

  return (
    <div className="dashboard-strip">
      <div className="dashboard-card continue-card" onClick={() => nextLesson && onContinue?.(nextLesson.day, nextLesson.lesson)}>
        <div className="continue-icon">{nextLesson ? '▶️' : '✅'}</div>
        <div className="continue-text">
          <strong>{nextLesson ? 'Continue learning' : 'All caught up!'}</strong>
          <span>
            {nextLesson
              ? `${nextLesson.dayTitle} → ${nextLesson.title}`
              : 'You\'ve completed all lessons. Great work!'}
          </span>
        </div>
        {nextLesson && <span className="continue-arrow">→</span>}
      </div>

      <div className="dashboard-card streak-card">
        <span className="streak-icon">🔥</span>
        <div className="streak-info">
          <strong>{streak}</strong>
          <span>day streak</span>
        </div>
      </div>

      {recommendations?.readinessScore != null && (
        <div className="dashboard-card readiness-card" title="Project-readiness: 35% completion + 35% quiz + 30% projects">
          <span className="readiness-icon">🎯</span>
          <div className="readiness-info">
            <strong>{recommendations.readinessScore}</strong>
            <span>Readiness {recommendations.readinessLevel ? `(${recommendations.readinessLevel})` : ''}</span>
          </div>
        </div>
      )}

      {(recommendedPath || suggestedProjects.length > 0) && (
        <div className="dashboard-card recommendations-card">
          {recommendedPath && (
            <div className="recommendation-item">
              <span className="rec-icon">📚</span>
              <span>Your path: <strong>{recommendedPath}</strong></span>
            </div>
          )}
          {suggestedProjects.length > 0 && (
            <div className="recommendation-item">
              <span className="rec-icon">📂</span>
              <div className="rec-text">
                <span>Suggested: {suggestedProjects.map((p) => p.title).join(', ')}</span>
                {onOpenProjects && (
                  <button type="button" onClick={onOpenProjects} className="rec-projects-btn">View projects</button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      <div className="dashboard-card progress-card">
        <div className="progress-ring" title={`${completedLessons} of ${totalLessons} lessons`}>
          <svg viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="3"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="3"
              strokeDasharray={`${progressPercent}, 100`}
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
          <span className="progress-ring-value">{progressPercent}%</span>
        </div>
        <div className="progress-info">
          <strong>{completedLessons}/{totalLessons}</strong>
          <span>lessons</span>
        </div>
      </div>
    </div>
  );
}

export default DashboardStrip;
