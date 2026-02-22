/**
 * Opportunities page — Learners browse posted jobs.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import './OpportunitiesPage.css';

const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  const token = localStorage.getItem('skillforge-token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/learner/opportunities`, { headers: headers() })
      .then(async (r) => {
        const text = await r.text();
        if (text.trim().startsWith('<!')) throw new Error('Backend not running');
        const d = text ? JSON.parse(text) : {};
        return d.success ? (d.opportunities || []) : [];
      })
      .then(setOpportunities)
      .catch(() => setOpportunities([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="opportunities-page">
      <header className="opportunities-header">
        <Link to="/app/hub" className="opportunities-back">← Back to Hub</Link>
        <Logo size="small" />
      </header>
      <main className="opportunities-main">
        <h1>Job Opportunities</h1>
        <p className="opportunities-intro">
          Browse opportunities from employers. Turn on &quot;I&apos;m open to employer opportunities&quot; in your
          <Link to="/profile"> Profile</Link> to receive contact requests.
        </p>
        {loading ? (
          <p>Loading…</p>
        ) : opportunities.length === 0 ? (
          <p className="opportunities-empty">No opportunities posted yet. Check back later.</p>
        ) : (
          <ul className="opportunities-list">
            {opportunities.map((o) => (
              <li key={o.id} className="opportunities-item">
                <h3>{o.title}</h3>
                {o.org_name && <span className="opportunities-org">{o.org_name}</span>}
                {o.description && <p>{o.description}</p>}
                <span className="opportunities-date">
                  Posted {o.created_at ? new Date(o.created_at).toLocaleDateString() : ''}
                </span>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </div>
  );
}
