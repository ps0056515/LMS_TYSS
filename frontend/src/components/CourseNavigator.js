import React, { useState } from 'react';
import './CourseNavigator.css';

function CourseNavigator({ curriculum, skillPaths, selectedSkillPath, currentDay, currentLesson, progress, onNavigate, completedLessons, totalLessons, searchFilter }) {
  const [expandedModules, setExpandedModules] = useState({});
  const [filterInput, setFilterInput] = useState('');
  const modules = curriculum || [];
  const filter = ((searchFilter ?? filterInput) || '').trim().toLowerCase();
  const filteredModules = filter
    ? modules.filter((d) => {
        const matchChapter = (d.chapter || d.title || '').toLowerCase().includes(filter);
        const matchLesson = (d.lessons || []).some(
          (l) => (l.title || '').toLowerCase().includes(filter)
        );
        return matchChapter || matchLesson;
      })
    : modules;

  const toggleModule = (ordinal) => {
    setExpandedModules((prev) => ({ ...prev, [ordinal]: !prev[ordinal] }));
  };

  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const isLessonCompleted = (key) =>
    progress[key] === true || (progress[key] && progress[key].completed === true);

  const getLessonStatus = (day, lessonIdx) => {
    const key = `${day}-${lessonIdx}`;
    const isCurrent = currentDay === day && currentLesson === lessonIdx;
    const isCompleted = isLessonCompleted(key);
    if (isCurrent) return 'current';
    if (isCompleted) return 'completed';
    return 'available';
  };

  const getIcon = (day, lessonIdx) => {
    const status = getLessonStatus(day, lessonIdx);
    if (status === 'completed') return '✅';
    if (status === 'current') return '▶️';
    return '📄';
  };

  const handleLessonClick = (day, idx) => onNavigate(day, idx);

  const moduleProgress = (day) => {
    const total = day.lessons?.length || 0;
    if (total === 0) return { done: 0, total: 0, pct: 0 };
    const done = (day.lessons || []).filter((_, i) => isLessonCompleted(`${day.day}-${i}`)).length;
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  if (!modules.length) return null;

  return (
    <div className="course-navigator">
      <h2>📚 Course Curriculum</h2>

      <input
        type="search"
        placeholder="Search within track..."
        value={filterInput}
        onChange={(e) => setFilterInput(e.target.value)}
        className="course-navigator-search"
        aria-label="Search lessons in this track"
      />

      <div className="overall-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <span className="progress-label">{completedLessons}/{totalLessons} lessons · {progressPercent}%</span>
      </div>

      <div className="course-navigator-modules">
        {filteredModules.map((day, idx) => {
          const moduleOrdinal = modules.indexOf(day) + 1;
          const isExpanded = expandedModules[moduleOrdinal] !== false;
          const { done, total, pct } = moduleProgress(day);
          return (
            <div key={day.day} className="course-navigator-module">
              <div
                className="course-navigator-module-header"
                onClick={() => toggleModule(moduleOrdinal)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggleModule(moduleOrdinal)}
              >
                <span className="course-navigator-module-label">
                  {day.chapter || day.title}
                </span>
                <span className="course-navigator-module-pct" title={`${done}/${total} lessons`}>{done}/{total}</span>
              </div>
              {isExpanded && (
                <div className="course-navigator-lessons">
                  {day.lessons?.map((lesson, lessonIdx) => (
                    <div
                      key={lesson.id || `${day.day}-${lessonIdx}`}
                      className={`lesson-item ${getLessonStatus(day.day, lessonIdx)}`}
                      onClick={() => handleLessonClick(day.day, lessonIdx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && handleLessonClick(day.day, lessonIdx)}
                    >
                      <span className="lesson-icon">{getIcon(day.day, lessonIdx)}</span>
                      <span className="lesson-title">{lesson.title}</span>
                      <span className="lesson-duration">{lesson.duration}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CourseNavigator;
