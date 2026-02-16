import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as adminService from '../services/adminService';
import Logo from '../components/Logo';
import ContentReview from '../components/ContentReview';
import ContentAuditTab from '../components/ContentAuditTab';
import './Admin.css';

function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [eligible, setEligible] = useState(null);
  const [learners, setLearners] = useState(null);
  const [selectedLearner, setSelectedLearner] = useState(null);
  const [learnerDetail, setLearnerDetail] = useState(null);
  const [auditReport, setAuditReport] = useState(null);
  const [auditLoading, setAuditLoading] = useState(false);

  useEffect(() => {
    if (!user?.isAdmin) {
      navigate('/app', { replace: true });
      return;
    }
    loadData();
  }, [user?.isAdmin, navigate]);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [a, e, l] = await Promise.all([
        adminService.getAnalytics(),
        adminService.getEligible(),
        adminService.getLearners()
      ]);
      setAnalytics(a);
      setEligible(e);
      setLearners(l);
    } catch (err) {
      setError(err.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const loadAudit = async () => {
    setAuditLoading(true);
    setError('');
    try {
      const data = await adminService.getAudit();
      setAuditReport(data.report);
    } catch (err) {
      setError(err.message);
      setAuditReport(null);
    } finally {
      setAuditLoading(false);
    }
  };

  const openLearnerDetail = async (id) => {
    setSelectedLearner(id);
    try {
      const data = await adminService.getLearner(id);
      setLearnerDetail(data.learner);
    } catch (err) {
      setError(err.message);
      setLearnerDetail(null);
    }
  };

  const exportCsv = () => {
    if (!eligible?.eligible?.length) return;
    const headers = ['Name', 'Email', 'Completion %', 'Placement', 'Avg Quiz', 'Streak', 'Last Active', 'Eligible'];
    const rows = eligible.eligible.map((r) => [
      r.name,
      r.email,
      r.completionPct,
      r.placementScore ?? '-',
      r.avgQuizScore ?? '-',
      r.streak,
      r.lastActive ? new Date(r.lastActive).toLocaleDateString() : '-',
      r.eligible ? 'Yes' : 'No'
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deployment-eligible-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!user?.isAdmin) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'audit', label: 'Content Audit', icon: '📋' },
    { id: 'eligible', label: 'Deployment Eligible', icon: '✅' },
    { id: 'assessments', label: 'Assessments', icon: '📋' },
    { id: 'learners', label: 'Learners', icon: '👥' },
    { id: 'content', label: 'Content Review', icon: '📝' }
  ];

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="admin-header-left">
          <Link to="/app" className="admin-logo">
            <Logo size="small" />
          </Link>
          <nav className="admin-tabs">
            {tabs.map((t) => (
              <button
                key={t.id}
                className={`admin-tab ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                <span className="admin-tab-icon">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="admin-header-right">
          <span className="admin-user">{user?.displayName || user?.email}</span>
          <Link to="/app" className="admin-back-btn">Back to App</Link>
          <button onClick={logout} className="admin-logout-btn">Logout</button>
        </div>
      </header>

      <main className={`admin-main ${activeTab === 'content' ? 'admin-main-content-review' : ''}`}>
        {error && (
          <div className="admin-error">
            {error}
            <button onClick={() => setError('')}>×</button>
          </div>
        )}

        {activeTab === 'content' ? (
          <ContentReview />
        ) : activeTab === 'audit' ? (
          <ContentAuditTab auditReport={auditReport} onLoad={loadAudit} loading={auditLoading} />
        ) : loading ? (
          <div className="admin-loading">Loading admin data…</div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <section className="admin-section">
                <h2>Key Metrics</h2>
                <div className="admin-kpis">
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{analytics?.kpis?.totalLearners ?? 0}</span>
                    <span className="admin-kpi-label">Total Learners</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{analytics?.kpis?.activeLearners ?? 0}</span>
                    <span className="admin-kpi-label">Active (7 days)</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{analytics?.kpis?.eligibleCount ?? 0}</span>
                    <span className="admin-kpi-label">Deployment Eligible</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{analytics?.kpis?.avgPlacementScore ?? '-'}%</span>
                    <span className="admin-kpi-label">Avg Placement Score</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{analytics?.kpis?.curriculumCompleted ?? 0}</span>
                    <span className="admin-kpi-label">Curriculum Completed</span>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'eligible' && (
              <section className="admin-section">
                <div className="admin-section-header">
                  <h2>Deployment Eligible Learners</h2>
                  <button onClick={exportCsv} className="admin-export-btn" disabled={!eligible?.eligible?.length}>
                    Export CSV
                  </button>
                </div>
                <p className="admin-hint">Eligibility: ≥80% completion, avg quiz ≥70%</p>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Completion</th>
                        <th>Placement</th>
                        <th>Avg Quiz</th>
                        <th>Streak</th>
                        <th>Last Active</th>
                        <th>Eligible</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(eligible?.eligible ?? []).map((r) => (
                        <tr key={r.id} className={r.eligible ? 'eligible-row' : ''}>
                          <td>{r.name}</td>
                          <td>{r.email}</td>
                          <td>{r.completionPct}%</td>
                          <td>{r.placementScore ?? '-'}</td>
                          <td>{r.avgQuizScore ?? '-'}</td>
                          <td>🔥 {r.streak}</td>
                          <td>{r.lastActive ? new Date(r.lastActive).toLocaleDateString() : '-'}</td>
                          <td>{r.eligible ? '✓ Yes' : 'No'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeTab === 'assessments' && (
              <section className="admin-section">
                <h2>Placement Assessment Distribution</h2>
                <div className="admin-distribution">
                  {analytics?.placementDistribution && Object.entries(analytics.placementDistribution).map(([bucket, count]) => (
                    <div key={bucket} className="admin-dist-bar">
                      <span className="admin-dist-label">{bucket}%</span>
                      <div className="admin-dist-track">
                        <div
                          className="admin-dist-fill"
                          style={{ width: `${Math.max(2, (count / Math.max(1, analytics.kpis?.totalLearners || 1)) * 100)}%` }}
                        />
                      </div>
                      <span className="admin-dist-count">{count}</span>
                    </div>
                  ))}
                </div>
                <p className="admin-hint">Distribution of placement quiz scores (0–20, 21–40, etc.)</p>
              </section>
            )}

            {activeTab === 'learners' && (
              <section className="admin-section">
                <h2>All Learners</h2>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Completion</th>
                        <th>Placement</th>
                        <th>Avg Quiz</th>
                        <th>Streak</th>
                        <th>Last Active</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {(learners?.learners ?? []).map((r) => (
                        <tr key={r.id}>
                          <td>{r.name}</td>
                          <td>{r.email}</td>
                          <td>{r.completionPct}%</td>
                          <td>{r.placementScore ?? '-'}</td>
                          <td>{r.avgQuizScore ?? '-'}</td>
                          <td>🔥 {r.streak}</td>
                          <td>{r.lastActive ? new Date(r.lastActive).toLocaleDateString() : '-'}</td>
                          <td>
                            <button onClick={() => openLearnerDetail(r.id)} className="admin-detail-btn">
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      {selectedLearner && (
        <div className="admin-modal-overlay" onClick={() => { setSelectedLearner(null); setLearnerDetail(null); }}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Learner Detail</h3>
              <button onClick={() => { setSelectedLearner(null); setLearnerDetail(null); }} className="admin-modal-close">×</button>
            </div>
            {learnerDetail ? (
              <div className="admin-modal-body">
                <p><strong>Name:</strong> {learnerDetail.displayName}</p>
                <p><strong>Email:</strong> {learnerDetail.email}</p>
                <p><strong>Joined:</strong> {new Date(learnerDetail.createdAt).toLocaleDateString()}</p>
                <p><strong>Last login:</strong> {learnerDetail.lastLoginAt ? new Date(learnerDetail.lastLoginAt).toLocaleString() : '-'}</p>
                <p><strong>Completion:</strong> {learnerDetail.completionPct}% ({learnerDetail.completedCount}/{learnerDetail.totalLessons})</p>
                <p><strong>Avg Quiz Score:</strong> {learnerDetail.avgQuizScore ?? '-'}</p>
                <p><strong>Streak:</strong> {learnerDetail.streak} days</p>
                {learnerDetail.placementAssessments?.length > 0 && (
                  <div>
                    <strong>Placement Assessments:</strong>
                    <ul>
                      {learnerDetail.placementAssessments.map((a, i) => (
                        <li key={i}>
                          Score: {a.score != null ? Math.round(a.score) : '-'}% → Day {a.recommendedDay} ({new Date(a.completedAt).toLocaleDateString()})
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="admin-modal-body">Loading…</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
