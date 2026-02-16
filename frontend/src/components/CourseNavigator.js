import React, { useState } from 'react';
import './CourseNavigator.css';

function CourseNavigator({ curriculum, skillPaths, selectedSkillPath, currentDay, currentLesson, progress, onNavigate, completedLessons, totalLessons }) {
  const allWeeks = [...new Set((curriculum || []).map((d) => d.week).filter(Boolean))].sort((a, b) => a - b);
  const [expandedWeeks, setExpandedWeeks] = useState({});

  const toggleWeek = (week) => {
    setExpandedWeeks((prev) => ({ ...prev, [week]: !prev[week] }));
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

  const getCssClass = (day, lessonIdx) => getLessonStatus(day, lessonIdx);

  const handleLessonClick = (day, idx) => onNavigate(day, idx);

  const weekProgress = (week) => {
    const days = curriculum.filter((d) => d.week === week);
    const total = days.reduce((acc, d) => acc + d.lessons.length, 0);
    const done = days.reduce(
      (acc, d) =>
        acc +
        d.lessons.filter((_, i) => isLessonCompleted(`${d.day}-${i}`)).length,
      0
    );
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  if (!curriculum?.length) return null;

  return (
    <div className="course-navigator">
      <h2>📚 Course Curriculum</h2>

      <div className="overall-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="progress-label">{completedLessons}/{totalLessons} lessons · {progressPercent}%</span>
      </div>

      {(allWeeks.length ? allWeeks : [1, 2, 3, 4, 5, 6]).map((week) => {
        const days = curriculum.filter((d) => d.week === week);
        if (days.length === 0) return null;

        const expanded = expandedWeeks[week] !== false;

        return (
          <div key={week} className="week-section">
            <div
              className="week-header"
              onClick={() => toggleWeek(week)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && toggleWeek(week)}
            >
              <span>Week {week}</span>
              <span>{weekProgress(week)}%</span>
            </div>

            {expanded &&
              days.map((day) => (
                <div key={day.day} className="day-section">
                  <div className="day-header">
                    Day {day.day}: {day.title}
                  </div>

                  {day.lessons.map((lesson, idx) => (
                    <div
                      key={lesson.id}
                      className={`lesson-item ${getCssClass(day.day, idx)}`}
                      onClick={() => handleLessonClick(day.day, idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) =>
                        e.key === 'Enter' && handleLessonClick(day.day, idx)
                      }
                    >
                      <span className="lesson-icon">{getIcon(day.day, idx)}</span>
                      <span className="lesson-title">{lesson.title}</span>
                      <span className="lesson-duration">{lesson.duration}</span>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        );
      })}
    </div>
  );
}

export default CourseNavigator;
