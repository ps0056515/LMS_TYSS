/**
 * Paths page — Option A: Career Paths + Browse by Technology
 * Route: /paths
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchPaths } from '../services/pathsService';
import './PathsPage.css';

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

export default function PathsPage() {
  const [careerPaths, setCareerPaths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  useEffect(() => {
    fetchPaths()
      .then(({ careerPaths: cp, categories: cat }) => {
        setCareerPaths(cp || []);
        setCategories(cat || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="paths-page">
        <div className="paths-loading">Loading paths…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="paths-page">
        <div className="paths-error">
          <p>Could not load paths.</p>
          <p className="paths-error-detail">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="paths-page">
      <main className="paths-main">
        <section className="paths-hero">
          <h1 className="paths-hero-title">Learning Paths</h1>
          <p className="paths-hero-sub">
            Choose a career goal or browse by technology. Each path maps to curated lessons on this platform.
          </p>
        </section>

        {/* Career Paths — outcome-focused */}
        <section className="paths-section">
          <h2 className="paths-section-title">Career Paths</h2>
          <p className="paths-section-desc">
            Job-ready roles with lessons aligned to industry expectations.
          </p>
          <div className="paths-career-grid">
            {careerPaths.map((path) => (
              <Link
                key={path.id}
                to={`/app/learn/${encodeTrackId(path.primarySkillPath)}?day=${path.startDay}&lesson=${path.startLesson}`}
                className="paths-career-card"
              >
                <span className="paths-career-icon">{path.icon}</span>
                <h3 className="paths-career-name">{path.name}</h3>
                <p className="paths-career-meta">
                  {path.lessonCount} lessons · ~{path.estimatedWeeks} week{path.estimatedWeeks !== 1 ? 's' : ''}
                </p>
                <p className="paths-career-desc">{path.description}</p>
                <span className="paths-career-cta">Start</span>
              </Link>
            ))}
          </div>
          {careerPaths.length === 0 && (
            <p className="paths-empty">No career paths configured yet. Edit backend/data/jobSkillsMapping.json.</p>
          )}
        </section>

        {/* Browse by Technology */}
        <section className="paths-section">
          <h2 className="paths-section-title">Browse by Technology</h2>
          <p className="paths-section-desc">
            Learning tracks grouped by technology area.
          </p>
          <div className="paths-tech-list">
            {categories.map((cat) => (
              <div key={cat.id} className={`paths-tech-category ${expandedCategory === cat.id ? 'expanded' : ''}`}>
                <button
                  type="button"
                  className="paths-tech-category-header"
                  onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
                  aria-expanded={expandedCategory === cat.id}
                >
                  <span className="paths-tech-category-left">
                    <span className="paths-tech-icon">{cat.icon}</span>
                    <span className="paths-tech-label">{cat.label}</span>
                    <span className="paths-tech-badge">{cat.tracks?.length || 0} track{(cat.tracks?.length || 0) !== 1 ? 's' : ''}</span>
                  </span>
                  <span className="paths-tech-chevron">{expandedCategory === cat.id ? '▲' : '▼'}</span>
                </button>
                <div className="paths-tech-category-body">
                  <div className="paths-track-grid">
                    {(cat.tracks || []).map((track) => (
                      <Link
                        key={track.name}
                        to={`/app/learn/${encodeTrackId(track.name)}`}
                        className="paths-track-card"
                      >
                        <span className="paths-track-name">{track.name}</span>
                        <span className="paths-track-meta">
                          {track.lessonCount || 0} lessons
                          {track.targetLevel && ` · ${track.targetLevel}`}
                        </span>
                        <span className="paths-track-cta">Start</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {categories.length === 0 && (
            <p className="paths-empty">No technology categories available.</p>
          )}
        </section>
      </main>
    </div>
  );
}
