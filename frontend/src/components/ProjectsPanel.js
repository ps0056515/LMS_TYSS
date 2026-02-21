import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { authHeaders } from '../services/authService';
import './ProjectsPanel.css';

const API = process.env.REACT_APP_API_URL || '/api';

function ProjectsPanel({ onClose }) {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [skillPathFilter, setSkillPathFilter] = useState('');
  const [selected, setSelected] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [code, setCode] = useState('');
  const [loadingSubmission, setLoadingSubmission] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function headers() {
    return authHeaders();
  }

  const skillPaths = [...new Set(projects.map((p) => p.skillPath).filter(Boolean))];

  useEffect(() => {
    const params = skillPathFilter ? { skillPath: skillPathFilter } : {};
    axios.get(`${API}/projects/list`, { params }).then((r) => setProjects(r.data.projects || []));
  }, [skillPathFilter]);

  useEffect(() => {
    if (!selected) {
      setCode('');
      setSubmission(null);
      setLoadingSubmission(false);
      setError('');
      setSuccess('');
      return;
    }
    const projectId = selected.id;
    setCode('');
    setSubmission(null);
    setLoadingSubmission(true);
    setError('');

    let cancelled = false;
    if (!user) {
      setLoadingSubmission(false);
      return;
    }
    axios.get(`${API}/projects/submission/${projectId}`, { headers: headers() }).then((r) => {
      if (cancelled) return;
      setSubmission(r.data.submission);
      setCode(r.data.submission?.code || '');
    }).catch(() => {
      if (!cancelled) setCode('');
    }).finally(() => {
      if (!cancelled) setLoadingSubmission(false);
    });

    return () => { cancelled = true; };
  }, [selected, user]);

  const handleSubmit = async (asDraft = false) => {
    if (!selected) return;
    setError('');
    setSuccess('');

    if (!asDraft && (!code || !code.trim())) {
      setError('Please add your code before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(
        `${API}/projects/submit`,
        { projectId: selected.id, code, status: asDraft ? 'draft' : 'submitted' },
        { headers: headers() }
      );
      setSubmission({ ...submission, code, status: asDraft ? 'draft' : 'submitted' });
      setSuccess(asDraft ? 'Draft saved.' : 'Submitted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Submit failed';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="projects-overlay" onClick={onClose}>
      <div className="projects-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Guided Projects</h2>
        {skillPaths.length > 0 && (
          <div className="projects-filter">
            <label>Skill path:</label>
            <select value={skillPathFilter} onChange={(e) => setSkillPathFilter(e.target.value)}>
              <option value="">All</option>
              {skillPaths.map((sp) => (
                <option key={sp} value={sp}>{sp}</option>
              ))}
            </select>
          </div>
        )}
        <div className="projects-list">
          {projects.map((p) => (
            <button key={p.id} type="button" className={`project-item ${selected?.id === p.id ? 'selected' : ''}`} onClick={() => setSelected(p)}>
              <strong>{p.title}</strong>
              <span>{p.desc}</span>
              <span className="project-badges">
                {p.tier && (
                  <span className={`project-tier tier-${p.tier}`} title={p.tier === 1 ? 'Tier 1: Guided' : p.tier === 2 ? 'Tier 2: Semi-Guided' : 'Tier 3: Open-Ended'}>
                    T{p.tier}
                  </span>
                )}
                {p.difficulty && <span className="project-difficulty">{p.difficulty}</span>}
              </span>
            </button>
          ))}
        </div>
        {selected && (
          <div className="project-editor">
            <h3>{selected.title}</h3>
            {selected.requirements && selected.requirements.length > 0 && (
              <div className="project-requirements">
                <strong>Requirements:</strong>
                <ul>
                  {selected.requirements.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
            {selected.starterHints && selected.starterHints.length > 0 && (
              <details className="project-hints">
                <summary>Starter hints</summary>
                <ul>
                  {selected.starterHints.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </details>
            )}
            {loadingSubmission ? (
              <div className="project-loading">Loading...</div>
            ) : (
              <textarea
                value={code}
                onChange={(e) => { setCode(e.target.value); setError(''); }}
                placeholder="Paste or write your code..."
                rows={12}
                className="project-code-input"
                disabled={!user}
              />
            )}
            {!user && <p className="project-login-hint">Sign in to save and submit your work.</p>}
            {error && <div className="project-error">{error}</div>}
            {success && <div className="project-success">{success}</div>}
            <div className="project-actions">
              <button onClick={() => handleSubmit(true)} className="secondary" disabled={loadingSubmission || submitting || !user}>
                Save Draft
              </button>
              <button onClick={() => handleSubmit(false)} className="primary" disabled={loadingSubmission || submitting || !user}>
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
              {submission?.status === 'submitted' && <span className="submitted-badge">Submitted</span>}
            </div>
          </div>
        )}
        <button onClick={onClose} className="projects-close">Close</button>
      </div>
    </div>
  );
}

export default ProjectsPanel;
