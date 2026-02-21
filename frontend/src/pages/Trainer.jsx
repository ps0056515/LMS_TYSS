/**
 * Trainer dashboard – overview and links to content management.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as trainerService from '../services/trainerService';
import './Trainer.css';

export default function Trainer() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({ draft: 0, submitted: 0, published: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    trainerService.getTrainerOverview()
      .then((d) => setStats(d.stats || {}))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="trainer-page">
      <header className="trainer-header">
        <div className="trainer-header-left">
          <Link to="/app/hub" className="trainer-back-btn">← Back to Hub</Link>
          <Link to="/trainer" className="trainer-logo">📚 Trainer Portal</Link>
        </div>
        <nav className="trainer-nav">
          <Link to="/trainer/content" className="trainer-nav-btn">My Content</Link>
          <Link to="/trainer/create" className="trainer-nav-btn primary">+ New Lesson</Link>
          <span className="trainer-user">{user?.displayName || user?.email}</span>
          <button type="button" onClick={logout} className="trainer-logout-btn">Logout</button>
        </nav>
      </header>

      <main className="trainer-main">
        <h1>Trainer Dashboard</h1>
        <p className="trainer-subtitle">Create and manage your lesson content. Follow the Content Creation Standards for quality and uniformity.</p>

        {loading && <p className="trainer-loading">Loading…</p>}
        {error && <div className="trainer-error">{error}</div>}

        {!loading && (
          <section className="trainer-stats">
            <div className="trainer-stat-card draft">
              <span className="trainer-stat-value">{stats.draft || 0}</span>
              <span className="trainer-stat-label">Drafts</span>
            </div>
            <div className="trainer-stat-card submitted">
              <span className="trainer-stat-value">{stats.submitted || 0}</span>
              <span className="trainer-stat-label">Submitted</span>
            </div>
            <div className="trainer-stat-card published">
              <span className="trainer-stat-value">{stats.published || 0}</span>
              <span className="trainer-stat-label">Published</span>
            </div>
          </section>
        )}

        <section className="trainer-actions">
          <Link to="/trainer/content" className="trainer-action-card">
            <span className="trainer-action-icon">📋</span>
            <h3>My Content</h3>
            <p>View and edit your lessons by status (draft, submitted, published)</p>
          </Link>
          <Link to="/trainer/create" className="trainer-action-card">
            <span className="trainer-action-icon">✏️</span>
            <h3>Create Lesson</h3>
            <p>Create a new lesson following the Content Creation Standards</p>
          </Link>
        </section>
      </main>
    </div>
  );
}
