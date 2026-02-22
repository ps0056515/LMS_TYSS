/**
 * Employer Dashboard — Browse talent, Post jobs, Contact requests.
 * Talent pool = learners who completed curriculum ≥80%, assessment, ≥1 practice, ≥1 AI interview.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTalent, getCenters, requestContact, getContactRequests, getOpportunities, createOpportunity } from '../services/employerService';
import './EmployerDashboard.css';

const TABS = [
  { id: 'talent', label: 'Browse Talent', icon: '👥' },
  { id: 'post', label: 'Post Job', icon: '📝' },
  { id: 'jobs', label: 'My Jobs', icon: '💼' },
  { id: 'shortlists', label: 'Shortlists', icon: '📋' }
];

export default function EmployerDashboard() {
  const [activeTab, setActiveTab] = useState('talent');
  const [talent, setTalent] = useState(null);
  const [centers, setCenters] = useState([]);
  const [contactRequests, setContactRequests] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterOpenOnly, setFilterOpenOnly] = useState(false);
  const [filterCenter, setFilterCenter] = useState('');
  const [requestingId, setRequestingId] = useState(null);
  const [postForm, setPostForm] = useState({ title: '', description: '' });
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    if (activeTab === 'talent') {
      setLoading(true);
      setError(null);
      const params = {};
      if (filterOpenOnly) params.openToOutreach = 'true';
      if (filterCenter) params.center = filterCenter;
      getTalent(params)
        .then((d) => setTalent(d))
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }
  }, [activeTab, filterOpenOnly, filterCenter]);

  useEffect(() => {
    if (activeTab === 'shortlists' || activeTab === 'talent') {
      getContactRequests().then(setContactRequests).catch(() => setContactRequests([]));
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'jobs') {
      getOpportunities().then(setOpportunities).catch(() => setOpportunities([]));
    }
  }, [activeTab]);

  useEffect(() => {
    getCenters().then(setCenters).catch(() => {});
  }, []);

  const requestedUserIds = new Set(contactRequests.map((r) => r.user_id));

  const handleRequestContact = (userId) => {
    setRequestingId(userId);
    requestContact(userId)
      .then(() => {
        getContactRequests().then(setContactRequests);
      })
      .catch((e) => setError(e.message))
      .finally(() => setRequestingId(null));
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    if (!postForm.title.trim()) return;
    setPosting(true);
    createOpportunity({ title: postForm.title.trim(), description: postForm.description.trim() })
      .then(() => {
        setPostForm({ title: '', description: '' });
        getOpportunities().then(setOpportunities);
        setActiveTab('jobs');
      })
      .catch((e) => setError(e.message))
      .finally(() => setPosting(false));
  };

  const exportCsv = () => {
    if (!talent?.talent?.length) return;
    const headers = ['Name', 'Email', 'Center', 'Completion %', 'Readiness', 'Open to outreach'];
    const rows = talent.talent.map((t) => [
      t.name,
      t.email,
      t.center || '-',
      t.completionPct,
      `${t.readinessScore ?? '-'} (${t.readinessLevel || '-'})`,
      t.openToOpportunities ? 'Yes' : 'No'
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `employer-talent-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="employer-dashboard">
      <header className="employer-header">
        <Link to="/app/hub" className="employer-back">← Back to SkillForge</Link>
        <h1>Employer Dashboard</h1>
        <p className="employer-sub">Browse qualified learners • Post jobs • Request contact</p>
      </header>
      <main className="employer-main">
        <div className="employer-tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`employer-tab ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {error && <div className="employer-error">{error}</div>}

        {activeTab === 'talent' && (
          <section className="employer-section">
            <div className="employer-section-header">
              <h2>Browse Talent</h2>
              <button onClick={exportCsv} className="employer-export-btn" disabled={!talent?.talent?.length}>
                Export CSV
              </button>
            </div>
            <p className="employer-hint">
              All learners have completed: curriculum ≥80%, placement assessment, ≥1 practice exam, ≥1 AI interview.
            </p>
            <div className="employer-filters">
              <label>
                <input
                  type="checkbox"
                  checked={filterOpenOnly}
                  onChange={(e) => setFilterOpenOnly(e.target.checked)}
                />
                Open to outreach only
              </label>
              <select value={filterCenter} onChange={(e) => setFilterCenter(e.target.value)}>
                <option value="">All centers</option>
                {centers.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            {loading ? (
              <p>Loading talent…</p>
            ) : talent?.talent?.length === 0 ? (
              <p className="employer-empty">No qualified learners match your filters. Ensure learners complete curriculum, assessment, practice exams, and AI interviews.</p>
            ) : (
              <div className="employer-talent-table-wrap">
                <table className="employer-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Center</th>
                      <th>Completion</th>
                      <th>Readiness</th>
                      <th>Open</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {(talent?.talent ?? []).map((t) => (
                      <tr key={t.id}>
                        <td>{t.name}</td>
                        <td>{t.email}</td>
                        <td>{t.center || '-'}</td>
                        <td>{t.completionPct}%</td>
                        <td>{t.readinessScore ?? '-'} ({t.readinessLevel || '-'})</td>
                        <td>{t.openToOpportunities ? '✓' : '-'}</td>
                        <td>
                          <button
                            type="button"
                            className="employer-request-btn"
                            onClick={() => handleRequestContact(t.id)}
                            disabled={requestingId === t.id || requestedUserIds.has(t.id)}
                          >
                            {requestedUserIds.has(t.id) ? 'Requested' : requestingId === t.id ? '…' : 'Request contact'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'post' && (
          <section className="employer-section">
            <h2>Post Job</h2>
            <form onSubmit={handlePostJob} className="employer-post-form">
              <div className="employer-field">
                <label>Title *</label>
                <input
                  type="text"
                  value={postForm.title}
                  onChange={(e) => setPostForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. Junior Java Developer"
                  required
                />
              </div>
              <div className="employer-field">
                <label>Description</label>
                <textarea
                  value={postForm.description}
                  onChange={(e) => setPostForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Role requirements, skills, location..."
                  rows={4}
                />
              </div>
              <button type="submit" disabled={posting} className="employer-submit-btn">
                {posting ? 'Posting…' : 'Post opportunity'}
              </button>
            </form>
          </section>
        )}

        {activeTab === 'jobs' && (
          <section className="employer-section">
            <h2>My Jobs</h2>
            {opportunities.length === 0 ? (
              <p className="employer-empty">No opportunities posted yet. Post one from the Post Job tab.</p>
            ) : (
              <ul className="employer-jobs-list">
                {opportunities.map((o) => (
                  <li key={o.id} className="employer-job-item">
                    <strong>{o.title}</strong>
                    {o.description && <p>{o.description}</p>}
                    <span className="employer-job-status">{o.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {activeTab === 'shortlists' && (
          <section className="employer-section">
            <h2>Contact Requests</h2>
            <p className="employer-hint">Learners you requested contact with. They will be notified and can accept or decline.</p>
            {contactRequests.length === 0 ? (
              <p className="employer-empty">No contact requests yet.</p>
            ) : (
              <div className="employer-talent-table-wrap">
                <table className="employer-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Center</th>
                      <th>Status</th>
                      <th>Requested</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contactRequests.map((r) => (
                      <tr key={r.id}>
                        <td>{r.display_name}</td>
                        <td>{r.status === 'approved' ? r.email : '—'}</td>
                        <td>{r.center || '-'}</td>
                        <td>
                          <span className={`employer-status employer-status-${r.status}`}>{r.status}</span>
                        </td>
                        <td>{r.requested_at ? new Date(r.requested_at).toLocaleDateString() : '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
