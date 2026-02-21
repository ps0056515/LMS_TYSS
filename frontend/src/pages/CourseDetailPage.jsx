/**
 * Course detail — Scrimba-style. All content in-platform.
 * Shows modules and lessons for the course's mapped track.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchCourseById } from '../services/externalCoursesService';
import { fetchCurriculum } from '../services/curriculumService';
import './ExternalCoursesPage.css';

function encodeTrack(trackId) {
  return trackId ? encodeURIComponent(trackId) : '';
}

export default function CourseDetailPage() {
  const { courseSlug } = useParams();
  const [course, setCourse] = useState(null);
  const [curriculum, setCurriculum] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseSlug) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchCourseById(courseSlug).then((c) => {
      setCourse(c);
      if (c?.trackId) {
        fetchCurriculum(c.trackId).then((cur) => setCurriculum(cur || []));
      } else {
        setCurriculum([]);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [courseSlug]);

  if (loading) {
    return (
      <div className="external-courses-page">
        <p style={{ textAlign: 'center', padding: '3rem' }}>Loading course…</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="external-courses-page">
        <p style={{ textAlign: 'center', padding: '3rem' }}>Course not found.</p>
        <Link to="/courses">← Back to courses</Link>
      </div>
    );
  }

  const trackEncoded = encodeTrack(course.trackId);
  const learnUrl = trackEncoded ? `/app/learn/${trackEncoded}` : null;
  const firstDay = curriculum[0];
  const firstLesson = firstDay?.lessons?.[0];
  const startUrl = learnUrl && firstDay && firstLesson != null
    ? `${learnUrl}?day=${firstDay.day}&lesson=0`
    : learnUrl;

  return (
    <div className="external-courses-page course-detail-page">
      <header className="external-courses-hero course-detail-hero">
        <Link to="/courses" className="course-detail-back">← All courses</Link>
        <h1>{course.title}</h1>
        {course.description && (
          <p className="external-courses-hero-sub">{course.description}</p>
        )}
        <div className="course-detail-meta">
          {course.duration && <span>⏲ {course.duration}</span>}
          {course.level && <span>📊 {course.level}</span>}
          {course.lessons && <span>📚 {course.lessons} lessons</span>}
          {course.instructor && <span>🎓 {course.instructor}</span>}
          {course.trackId && <span className="course-track-badge">{course.trackId}</span>}
        </div>
        {startUrl && (
          <Link to={startUrl} className="course-detail-start-btn">
            Start learning →
          </Link>
        )}
      </header>

      <section className="course-detail-curriculum">
        <h2>Course content</h2>
        {curriculum.length === 0 ? (
          <p className="course-detail-empty-curriculum">
            Content for this track is being prepared. Check back soon.
          </p>
        ) : (
          <div className="course-detail-modules">
            {curriculum.map((day, idx) => (
              <div key={day.day} className="course-detail-module">
                <h3 className="course-detail-module-title">
                  Module {idx + 1}: {day.title || `Day ${day.day}`}
                </h3>
                {day.moduleOverview && (
                  <p className="course-detail-module-desc">{day.moduleOverview}</p>
                )}
                <ul className="course-detail-lessons">
                  {day.lessons.map((lesson, idx) => (
                    <li key={lesson.id || `${day.day}-${idx}`}>
                      <Link
                        to={`/app/learn/${trackEncoded}?day=${day.day}&lesson=${idx}`}
                        className="course-detail-lesson-link"
                      >
                        <span className="lesson-num">{idx + 1}</span>
                        <span className="lesson-title">{lesson.title}</span>
                        {lesson.duration && (
                          <span className="lesson-duration">{lesson.duration}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="external-courses-back">
        <Link to="/courses">← Back to courses</Link>
      </div>
    </div>
  );
}
