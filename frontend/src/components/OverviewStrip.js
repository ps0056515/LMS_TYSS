import React from 'react';
import StudentRoadmap from './StudentRoadmap';
import DashboardStrip from './DashboardStrip';
import { ExternalResourcesBlock } from './ExternalResourcesBlock';
import './OverviewStrip.css';

/**
 * Unified collapsible strip: Roadmap + Dashboard.
 * Collapsed: one-line summary. Expanded: full roadmap and dashboard.
 */
function OverviewStrip({
  curriculum,
  progress,
  streak,
  completedLessons,
  totalLessons,
  recommendations,
  skillPaths,
  selectedSkillPath,
  onSelectTech,
  onContinue,
  onOpenProjects
}) {
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const byTech = {};
  if (curriculum?.length) {
    curriculum.forEach((day) => {
      const path = day.skillPath || day.technology || 'Core';
      if (!byTech[path]) byTech[path] = { days: 0, lessons: 0 };
      byTech[path].days++;
      byTech[path].lessons += (day.lessons?.length || 0);
    });
  }
  const techSummary = Object.entries(byTech)
    .map(([name, s]) => `${name}: ${s.days}d · ${s.lessons} lessons`)
    .join(' | ');

  let nextLesson = null;
  if (curriculum?.length) {
    for (let i = 0; i < curriculum.length; i++) {
      const day = curriculum[i];
      for (let j = 0; j < (day.lessons?.length || 0); j++) {
        const key = `${day.day}-${j}`;
        const done = progress[key] === true || (progress[key]?.completed === true);
        if (!done) {
          nextLesson = { day: day.day, lesson: j, title: day.lessons[j]?.title, dayTitle: day.title };
          break;
        }
      }
      if (nextLesson) break;
    }
  }

  return (
    <div className="overview-strip">
      <details className="overview-details">
        <summary className="overview-summary">
          <span className="overview-compact">
            {nextLesson ? (
              <button
                type="button"
                className="overview-continue-btn"
                onClick={(e) => { e.preventDefault(); onContinue?.(nextLesson.day, nextLesson.lesson); }}
              >
                ▶ Continue: {nextLesson.dayTitle} → {nextLesson.title}
              </button>
            ) : (
              <span className="overview-all-done">✅ All caught up</span>
            )}
            <span className="overview-meta">
              🔥 {streak} · {completedLessons}/{totalLessons} ({progressPercent}%)
            </span>
            {techSummary && (
              <span className="overview-tech-summary" title="Technology coverage">
                {techSummary}
              </span>
            )}
            <span className="overview-toggle-label">▶ Roadmap & progress</span>
          </span>
        </summary>
        <div className="overview-expanded">
          <StudentRoadmap
            skillPaths={skillPaths}
            selectedSkillPath={selectedSkillPath}
            onSelectTech={onSelectTech}
          />
          <DashboardStrip
            curriculum={curriculum}
            progress={progress}
            streak={streak}
            completedLessons={completedLessons}
            totalLessons={totalLessons}
            recommendations={recommendations}
            onContinue={onContinue}
            onOpenProjects={onOpenProjects}
          />
          {selectedSkillPath && (
            <div className="overview-external-resources">
              <ExternalResourcesBlock skillPath={selectedSkillPath} compact={false} />
            </div>
          )}
        </div>
      </details>
    </div>
  );
}

export default OverviewStrip;
