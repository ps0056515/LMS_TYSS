/**
 * Browse by Topic — courses catalog UI.
 * Reusable for Hub (By Topic tab) and standalone /courses redirect.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchExternalCourses } from '../services/externalCoursesService';
import '../pages/ExternalCoursesPage.css';

export default function HubTopicBrowse() {
  const [data, setData] = useState({ topics: [], courses: [], paths: [] });
  const [topicFilter, setTopicFilter] = useState('');

  useEffect(() => {
    fetchExternalCourses().then(setData);
  }, []);

  const topics = data.topics || [];
  const courses = data.courses || [];
  const paths = data.paths || [];

  const filteredCourses = topicFilter
    ? courses.filter((c) => c.topic === topicFilter)
    : courses;

  const topicById = Object.fromEntries((topics || []).map((t) => [t.id, t]));

  return (
    <div className="hub-topic-browse external-courses-page">
      <p className="hub-topic-intro">
        Browse by topic. React, JavaScript, CSS, AI—all content on this platform.
      </p>

      {topics.length > 0 && (
        <section className="external-courses-topics">
          <h2>Topics</h2>
          <div className="external-courses-topic-chips">
            <button
              type="button"
              className={`external-courses-chip ${!topicFilter ? 'active' : ''}`}
              onClick={() => setTopicFilter('')}
            >
              All
            </button>
            {topics.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`external-courses-chip ${topicFilter === t.id ? 'active' : ''}`}
                onClick={() => setTopicFilter(topicFilter === t.id ? '' : t.id)}
              >
                <span className="chip-icon">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="external-courses-grid-section">
        <h2>Courses</h2>
        <div className="external-courses-grid">
          {filteredCourses.map((course) => (
            <article key={course.id} className="external-courses-card">
              <Link to={`/courses/${course.id}`} className="external-courses-card-link">
                <div className="external-courses-card-header">
                  <h3 className="external-courses-card-title">{course.title}</h3>
                  <span className={`external-courses-tier tier-${(course.tier || '').toLowerCase()}`}>
                    {course.tier || 'Free'}
                  </span>
                </div>
                {course.description && (
                  <p className="external-courses-card-desc">{course.description}</p>
                )}
                <div className="external-courses-card-meta">
                  {course.duration && <span title="Duration">⏲ {course.duration}</span>}
                  {course.level && <span title="Level">📊 {course.level}</span>}
                  {course.lessons && <span title="Lessons">📚 {course.lessons} lessons</span>}
                  {course.instructor && <span title="Instructor">🎓 {course.instructor}</span>}
                </div>
                <div className="external-courses-card-footer">
                  <span className="external-courses-open-btn">View course →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        {filteredCourses.length === 0 && (
          <p className="external-courses-empty">No courses in this category yet.</p>
        )}
      </section>

      {paths.length > 0 && (
        <section className="external-courses-paths">
          <h2>Career Paths</h2>
          <p className="external-courses-paths-intro">
            Structured roadmaps from zero to job-ready, all on this platform.
          </p>
          <div className="external-courses-paths-grid">
            {paths.map((p) => (
              <Link
                key={p.id}
                to={p.route || '/app/hub'}
                className="external-courses-path-card"
              >
                <h3>{p.label}</h3>
                <span className="path-duration">{p.duration}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
