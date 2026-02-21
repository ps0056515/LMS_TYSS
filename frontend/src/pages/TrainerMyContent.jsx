/**
 * Trainer My Content – list lessons by status (draft/submitted/published).
 */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as trainerService from '../services/trainerService';
import './Trainer.css';

export default function TrainerMyContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    trainerService.getTrainerContent()
      .then((d) => setContent(d.content || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await trainerService.deleteTrainerContent(id);
      setContent((c) => c.filter((x) => x.id !== id));
    } catch (e) {
      setError(e.message);
    }
  };

  const filtered = filter === 'all'
    ? content
    : content.filter((c) => c.status === filter);

  return (
    <div className="trainer-page">
      <header className="trainer-header">
        <div className="trainer-header-left">
          <Link to="/trainer" className="trainer-back-btn">← Dashboard</Link>
          <Link to="/trainer" className="trainer-logo">📚 Trainer Portal</Link>
        </div>
        <nav className="trainer-nav">
          <Link to="/trainer/content" className="trainer-nav-btn active">My Content</Link>
          <Link to="/trainer/create" className="trainer-nav-btn primary">+ New Lesson</Link>
          <span className="trainer-user">{user?.displayName || user?.email}</span>
          <button type="button" onClick={logout} className="trainer-logout-btn">Logout</button>
        </nav>
      </header>

      <main className="trainer-main">
        <h1>My Content</h1>
        <p className="trainer-subtitle">View and edit your lessons. Filter by status.</p>

        <div className="trainer-filter">
          {['all', 'draft', 'submitted', 'published'].map((s) => (
            <button
              key={s}
              type="button"
              className={`trainer-filter-btn ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {error && <div className="trainer-error">{error}</div>}
        {loading && <p className="trainer-loading">Loading…</p>}

        {!loading && filtered.length === 0 && (
          <div className="trainer-empty">
            <p>No lessons yet.</p>
            <Link to="/trainer/create" className="trainer-nav-btn primary">Create your first lesson</Link>
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <ul className="trainer-content-list">
            {filtered.map((c) => (
              <li key={c.id} className="trainer-content-item">
                <div className="trainer-content-info">
                  <h3>{c.title}</h3>
                  <div className="trainer-content-meta">
                    {c.technology && <span>{c.technology}</span>}
                    {c.skill_path && <span>{c.skill_path}</span>}
                    <span className={`trainer-status ${c.status}`}>{c.status}</span>
                  </div>
                </div>
                <div className="trainer-content-actions">
                  <Link to={`/trainer/edit/${c.id}`} className="trainer-edit-btn">Edit</Link>
                  {c.status === 'draft' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(c.id, c.title)}
                      className="trainer-delete-btn"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
