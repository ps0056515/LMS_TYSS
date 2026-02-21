/**
 * Skill Tree — visual game-style progress.
 * Nodes = modules, states: locked | unlocked | mastered.
 */
import React from 'react';
import './SkillTreeView.css';

function getModuleStatus(progress, day, lessons) {
  if (!lessons?.length) return 'locked';
  const completed = lessons.every((_, j) => {
    const key = `${day}-${j}`;
    return progress[key] === true || (progress[key]?.completed === true);
  });
  const started = lessons.some((_, j) => {
    const key = `${day}-${j}`;
    return progress[key] === true || (progress[key]?.completed === true);
  });
  if (completed) return 'mastered';
  if (started) return 'unlocked';
  return 'locked';
}

function isUnlocked(progress, curriculum, idx) {
  if (idx === 0) return true;
  const prev = curriculum[idx - 1];
  const prevLessons = prev?.lessons || [];
  return prevLessons.every((_, j) => {
    const key = `${prev.day}-${j}`;
    return progress[key] === true || (progress[key]?.completed === true);
  });
}

export default function SkillTreeView({ curriculum, progress, currentDay, currentLesson, onSelect }) {
  if (!curriculum?.length) return null;

  return (
    <div className="skill-tree">
      <h3 className="skill-tree-title">Skill Tree</h3>
      <div className="skill-tree-nodes">
        {curriculum.map((day, idx) => {
          const status = getModuleStatus(progress, day.day, day.lessons);
          const canUnlock = isUnlocked(progress, curriculum, idx);
          const displayStatus = canUnlock ? status : 'locked';
          const isCurrent = day.day === currentDay;
          const lessonCount = day.lessons?.length || 0;

          return (
            <div key={day.day} className="skill-tree-row">
              <button
                type="button"
                className={`skill-tree-node ${displayStatus} ${isCurrent ? 'current' : ''}`}
                onClick={() => canUnlock && onSelect?.(day.day, 0)}
                disabled={!canUnlock}
                title={`${day.title} · ${lessonCount} lessons`}
              >
                <span className="skill-tree-node-icon">
                  {displayStatus === 'mastered' && '✓'}
                  {displayStatus === 'unlocked' && '▶'}
                  {displayStatus === 'locked' && '○'}
                </span>
                <span className="skill-tree-node-label">{day.title}</span>
                <span className="skill-tree-node-meta">{lessonCount}</span>
              </button>
              {idx < curriculum.length - 1 && (
                <div className={`skill-tree-connector ${canUnlock ? 'unlocked' : ''}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
