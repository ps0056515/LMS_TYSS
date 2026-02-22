import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import * as adminService from '../services/adminService';
import Logo from '../components/Logo';
import ContentReview from '../components/ContentReview';
import ContentAuditTab from '../components/ContentAuditTab';
import AdminScheduleTab from '../components/AdminScheduleTab';
import './Admin.css';

const CHART_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(() => searchParams.get('tab') || 'overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [eligible, setEligible] = useState(null);
  const [learners, setLearners] = useState(null);
  const [selectedLearner, setSelectedLearner] = useState(null);
  const [learnerDetail, setLearnerDetail] = useState(null);
  const [auditReport, setAuditReport] = useState(null);
  const [auditLoading, setAuditLoading] = useState(false);
  const [feedbackData, setFeedbackData] = useState(null);
  const [jobAlignment, setJobAlignment] = useState(null);
  const [interviewStats, setInterviewStats] = useState(null);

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

  const loadFeedback = async () => {
    try {
      const data = await adminService.getFeedbackSummary();
      setFeedbackData(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const loadJobAlignment = async () => {
    try {
      const data = await adminService.getJobAlignment();
      setJobAlignment(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const loadInterviewStats = async () => {
    try {
      const data = await adminService.getInterviewStats();
      setInterviewStats(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && tab !== activeTab) setActiveTab(tab);
  }, [searchParams]);

  useEffect(() => {
    if (activeTab === 'feedback' && !feedbackData) loadFeedback();
    if (activeTab === 'job-alignment' && !jobAlignment) loadJobAlignment();
    if (activeTab === 'interview' && !interviewStats) loadInterviewStats();
  }, [activeTab]);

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
    const headers = ['Name', 'Email', 'Center', 'Completion %', 'Readiness', 'Placement', 'Avg Quiz', 'Streak', 'Projects', 'Last Active', 'Eligible'];
    const rows = eligible.eligible.map((r) => [
      r.name,
      r.email,
      r.center || '-',
      r.completionPct,
      `${r.readinessScore ?? '-'} (${r.readinessLevel || '-'})`,
      r.placementScore ?? '-',
      r.avgQuizScore ?? '-',
      r.streak,
      r.projectCount ?? 0,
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
    { id: 'schedule', label: 'Schedule', icon: '📅' },
    { id: 'audit', label: 'Content Audit', icon: '📋' },
    { id: 'feedback', label: 'Learner Feedback', icon: '⭐' },
    { id: 'interview', label: 'AI Interview', icon: '🎤' },
    { id: 'job-alignment', label: 'Job Alignment', icon: '💼' },
    { id: 'eligible', label: 'Deployment Eligible', icon: '✅' },
    { id: 'assessments', label: 'Assessments', icon: '📋' },
    { id: 'learners', label: 'Learners', icon: '👥' },
    { id: 'content', label: 'Content Review', icon: '📝' }
  ];

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <Link to="/app" className="admin-logo">
            <Logo size="small" />
          </Link>
          <span className="admin-sidebar-title">Admin</span>
        </div>
        <nav className="admin-nav">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`admin-nav-item ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              <span className="admin-nav-icon">{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <div className="admin-user-badge">
            <span className="admin-user-avatar">{user?.displayName?.charAt(0) || user?.email?.charAt(0) || '?'}</span>
            <div className="admin-user-info">
              <span className="admin-user-name">{user?.displayName || 'Admin'}</span>
              <span className="admin-user-email">{user?.email}</span>
            </div>
          </div>
          <div className="admin-sidebar-actions">
            <Link to="/app" className="admin-sidebar-link">← Back to App</Link>
            <button onClick={logout} className="admin-sidebar-logout">Log out</button>
          </div>
        </div>
      </aside>

      <main className={`admin-main ${activeTab === 'content' ? 'admin-main-content-review' : ''}`}>
        <header className="admin-main-header">
          <h1 className="admin-page-title">{tabs.find((t) => t.id === activeTab)?.label || 'Admin'}</h1>
        </header>
        <div className="admin-main-content">
        {error && (
          <div className="admin-error">
            {error}
            <button onClick={() => setError('')}>×</button>
          </div>
        )}

        {activeTab === 'interview' ? (
          <section className="admin-section">
            <h2>AI Interview Ratings & Usage</h2>
            <button onClick={loadInterviewStats} className="admin-export-btn">Refresh</button>
            {interviewStats && (
              <>
                <div className="admin-kpis" style={{ marginBottom: 24 }}>
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{interviewStats.totalRatings ?? 0}</span>
                    <span className="admin-kpi-label">Total Rated</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi-value">{interviewStats.overallAvgScore ?? 0}/10</span>
                    <span className="admin-kpi-label">Overall Avg</span>
                  </div>
                </div>
                <h3>By Role</h3>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Role</th><th>Count</th><th>Avg Score</th></tr></thead>
                    <tbody>
                      {(interviewStats.byRole || []).map((r, i) => (
                        <tr key={i}><td>{r.role}</td><td>{r.count}</td><td>{r.avgScore}/10</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h3>By Mode</h3>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Mode</th><th>Count</th><th>Avg Score</th></tr></thead>
                    <tbody>
                      {(interviewStats.byMode || []).map((r, i) => (
                        <tr key={i}><td>{r.mode}</td><td>{r.count}</td><td>{r.avgScore}/10</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h3>By Experience Level</h3>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Level</th><th>Count</th><th>Avg Score</th></tr></thead>
                    <tbody>
                      {(interviewStats.byExperience || []).map((r, i) => (
                        <tr key={i}><td>{r.experienceLevel}</td><td>{r.count}</td><td>{r.avgScore}/10</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h3>Recent Ratings</h3>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr><th>Learner</th><th>Role</th><th>Mode</th><th>Level</th><th>Score</th><th>Date</th></tr>
                    </thead>
                    <tbody>
                      {(interviewStats.recentRatings || []).map((r) => (
                        <tr key={r.id}>
                          <td title={r.email}>{r.display_name}</td>
                          <td>{r.role_id}</td>
                          <td>{r.mode}</td>
                          <td>{r.experience_level}</td>
                          <td><strong>{r.score}/{r.max_score}</strong></td>
                          <td>{r.created_at ? new Date(r.created_at).toLocaleString() : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {(!interviewStats.recentRatings || interviewStats.recentRatings.length === 0) && (
                  <p className="admin-hint">No AI interview ratings yet. Ratings are saved when learners click &quot;End &amp; get rating&quot;.</p>
                )}
              </>
            )}
          </section>
        ) : activeTab === 'feedback' ? (
          <section className="admin-section">
            <h2>Learner Feedback</h2>
            <button onClick={loadFeedback} className="admin-export-btn">Load Feedback</button>
            {feedbackData && (
              <>
                <h3>Lesson Ratings</h3>
                <p className="admin-hint">Average rating (1–5) per lesson. Use to find low-quality lessons.</p>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr><th>Day</th><th>Lesson</th><th>Avg Rating</th><th>Count</th></tr>
                    </thead>
                    <tbody>
                      {(feedbackData.ratings || []).map((r, i) => (
                        <tr key={i}>
                          <td>{r.day}</td>
                          <td>{r.lesson_index}</td>
                          <td>{Number(r.avg_rating).toFixed(1)}</td>
                          <td>{r.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {(feedbackData.ratings || []).length === 0 && <p className="admin-hint">No ratings yet.</p>}
              </>
            )}
          </section>
        ) : activeTab === 'job-alignment' ? (
          <section className="admin-section">
            <h2>Job-Market Alignment</h2>
            <button onClick={loadJobAlignment} className="admin-export-btn">Load Job Alignment</button>
            {jobAlignment?.jobAlignment && jobAlignment.jobAlignment.map((item, i) => (
              <details key={i} className="audit-missing-details" style={{ marginTop: 16 }}>
                <summary><strong>{item.role}</strong> ({item.lessons?.length || 0} lessons)</summary>
                <ul className="audit-missing-lessons">
                  {item.lessons?.map((l, j) => (
                    <li key={j}>[{l.id}] {l.title} (Day {l.day})</li>
                  ))}
                </ul>
              </details>
            ))}
            {jobAlignment && !jobAlignment.jobAlignment?.length && <p className="admin-hint">Edit backend/data/jobSkillsMapping.json to map roles to lesson IDs.</p>}
          </section>
        ) : activeTab === 'content' ? (
          <ContentReview />
        ) : activeTab === 'schedule' ? (
          <AdminScheduleTab />
        ) : activeTab === 'audit' ? (
          <ContentAuditTab auditReport={auditReport} onLoad={loadAudit} loading={auditLoading} />
        ) : loading ? (
          <div className="admin-loading">Loading admin data…</div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <>
                <section className="admin-section">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h2 style={{ margin: 0 }}>Key Metrics</h2>
                    <button onClick={loadData} className="admin-export-btn">Refresh</button>
                  </div>
                  <div className="admin-kpis admin-kpis-grid">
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
                      <span className="admin-kpi-label">Avg Placement</span>
                    </div>
                    <div className="admin-kpi">
                      <span className="admin-kpi-value">{analytics?.kpis?.curriculumCompleted ?? 0}</span>
                      <span className="admin-kpi-label">Curriculum Done</span>
                    </div>
                    <div className="admin-kpi">
                      <span className="admin-kpi-value">{analytics?.kpis?.projectsSubmitted ?? 0}</span>
                      <span className="admin-kpi-label">Projects Submitted</span>
                    </div>
                    <div className="admin-kpi">
                      <span className="admin-kpi-value">{analytics?.kpis?.practiceAttempts ?? 0}</span>
                      <span className="admin-kpi-label">Practice Attempts</span>
                    </div>
                    <div className="admin-kpi">
                      <span className="admin-kpi-value">{analytics?.kpis?.practiceAvgScore ?? '-'}%</span>
                      <span className="admin-kpi-label">Practice Avg</span>
                    </div>
                    <div className="admin-kpi admin-kpi-highlight">
                      <span className="admin-kpi-value">{analytics?.kpis?.interviewRatings ?? 0}</span>
                      <span className="admin-kpi-label">AI Interviews</span>
                    </div>
                    <div className="admin-kpi admin-kpi-highlight">
                      <span className="admin-kpi-value">{analytics?.kpis?.interviewAvgScore ?? '-'}/10</span>
                      <span className="admin-kpi-label">Interview Avg</span>
                    </div>
                  </div>
                </section>

                <section className="admin-section admin-chart-section">
                  <h3>Activity (Last 14 Days)</h3>
                  <p className="admin-hint">Lesson completions per day</p>
                  <div className="admin-chart">
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={analytics?.activityByDay || []} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                        <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                        <Bar dataKey="completions" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Completions" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="admin-section admin-chart-section">
                  <h3>Placement Score Distribution</h3>
                  <p className="admin-hint">Distribution of placement assessment scores</p>
                  <div className="admin-chart">
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart
                        data={analytics?.placementDistribution ? Object.entries(analytics.placementDistribution).map(([name, count]) => ({ name, count })) : []}
                        margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                        <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]} name="Learners">
                          {(analytics?.placementDistribution ? Object.entries(analytics.placementDistribution) : []).map((_, i) => (
                            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="admin-section admin-chart-section">
                  <h3>Practice Exams by Track</h3>
                  <p className="admin-hint">Attempts per practice track (hover for avg score %)</p>
                  <div className="admin-chart">
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart
                        data={analytics?.practiceByTrack || []}
                        margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
                        layout="vertical"
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis type="number" stroke="#94a3b8" fontSize={11} domain={[0, 'auto']} />
                        <YAxis dataKey="track" type="category" stroke="#94a3b8" fontSize={11} width={130} />
                        <Tooltip
                          contentStyle={{ background: '#1e293b', border: '1px solid #334155' }}
                          content={({ active, payload }) =>
                            active && payload?.[0] ? (
                              <div style={{ padding: '8px 12px', background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}>
                                <div style={{ fontWeight: 600, marginBottom: 4 }}>{payload[0].payload.track}</div>
                                <div>Attempts: {payload[0].value}</div>
                                <div>Avg score: {payload[0].payload.avg_pct != null ? `${Math.round(payload[0].payload.avg_pct)}%` : '-'}</div>
                              </div>
                            ) : null
                          }
                        />
                        <Bar dataKey="count" fill="#f59e0b" radius={[0, 4, 4, 0]} name="attempts" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  {analytics?.practiceByTrack?.length > 0 && (
                    <div className="admin-table-wrap" style={{ marginTop: 12 }}>
                      <table className="admin-table">
                        <thead><tr><th>Track</th><th>Attempts</th><th>Avg Score</th></tr></thead>
                        <tbody>
                          {analytics.practiceByTrack.map((r, i) => (
                            <tr key={i}>
                              <td>{r.track}</td>
                              <td>{r.count}</td>
                              <td>{r.avg_pct != null ? `${Math.round(r.avg_pct)}%` : '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                <section className="admin-section admin-chart-section admin-interview-section">
                  <h3>🎤 AI Interview Metrics</h3>
                  <p className="admin-hint">Mock interview ratings by role and mode</p>
                  <div className="admin-interview-stats">
                    <div className="admin-interview-kpis">
                      <div className="admin-kpi">
                        <span className="admin-kpi-value">{analytics?.kpis?.interviewRatings ?? 0}</span>
                        <span className="admin-kpi-label">Total Rated</span>
                      </div>
                      <div className="admin-kpi">
                        <span className="admin-kpi-value">{analytics?.kpis?.interviewAvgScore ?? '-'}</span>
                        <span className="admin-kpi-label">Avg Score /10</span>
                      </div>
                    </div>
                    <div className="admin-chart-row">
                      <div className="admin-chart-half">
                        <h4>By Role</h4>
                        <ResponsiveContainer width="100%" height={180}>
                          <BarChart
                            data={analytics?.interviewByRole || []}
                            margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="role" stroke="#94a3b8" fontSize={10} angle={-25} textAnchor="end" height={50} />
                            <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                            <Bar dataKey="count" fill="#ec4899" radius={[4, 4, 0, 0]} name="Sessions" />
                            <Bar dataKey="avgScore" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Avg" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="admin-chart-half">
                        <h4>By Mode</h4>
                        <ResponsiveContainer width="100%" height={180}>
                          <BarChart
                            data={analytics?.interviewByMode || []}
                            margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="mode" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                            <Bar dataKey="count" fill="#ec4899" radius={[4, 4, 0, 0]} name="Sessions" />
                            <Bar dataKey="avgScore" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Avg" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    {(analytics?.interviewByRole?.length === 0 && analytics?.interviewByMode?.length === 0) && (
                      <p className="admin-hint">No AI interview ratings yet. Ratings appear when learners complete mock interviews and click &quot;End &amp; get rating&quot;.</p>
                    )}
                  </div>
                </section>
              </>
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
                        <th>Center</th>
                        <th>Completion</th>
                        <th>Readiness</th>
                        <th>Placement</th>
                        <th>Avg Quiz</th>
                        <th>Streak</th>
                        <th>Projects</th>
                        <th>Last Active</th>
                        <th>Eligible</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(eligible?.eligible ?? []).map((r) => (
                        <tr key={r.id} className={r.eligible ? 'eligible-row' : ''}>
                          <td>{r.name}</td>
                          <td>{r.email}</td>
                          <td>{r.center || '-'}</td>
                          <td>{r.completionPct}%</td>
                          <td title="Project-readiness (0-100)"><strong>{r.readinessScore ?? '-'}</strong> {r.readinessLevel && `(${r.readinessLevel})`}</td>
                          <td>{r.placementScore ?? '-'}</td>
                          <td>{r.avgQuizScore ?? '-'}</td>
                          <td>🔥 {r.streak}</td>
                          <td>{r.projectCount ?? 0}</td>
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
                        <th>Center</th>
                        <th>Completion</th>
                        <th>Readiness</th>
                        <th>Placement</th>
                        <th>Avg Quiz</th>
                        <th>Streak</th>
                        <th>Projects</th>
                        <th>Last Active</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {(learners?.learners ?? []).map((r) => (
                        <tr key={r.id}>
                          <td>{r.name}</td>
                          <td>{r.email}</td>
                          <td>{r.center || '-'}</td>
                          <td>{r.completionPct}%</td>
                          <td title="Project-readiness (0-100)"><strong>{r.readinessScore ?? '-'}</strong> {r.readinessLevel && `(${r.readinessLevel})`}</td>
                          <td>{r.placementScore ?? '-'}</td>
                          <td>{r.avgQuizScore ?? '-'}</td>
                          <td>🔥 {r.streak}</td>
                          <td>{r.projectCount ?? 0}</td>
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
        </div>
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
                <p><strong>Center:</strong> {learnerDetail.center || '-'}</p>
                <p><strong>Joined:</strong> {new Date(learnerDetail.createdAt).toLocaleDateString()}</p>
                <p><strong>Last login:</strong> {learnerDetail.lastLoginAt ? new Date(learnerDetail.lastLoginAt).toLocaleString() : '-'}</p>
                <p><strong>Completion:</strong> {learnerDetail.completionPct}% ({learnerDetail.completedCount}/{learnerDetail.totalLessons})</p>
                <p><strong>Project-readiness Score:</strong> <strong>{learnerDetail.readinessScore ?? '-'}</strong>/100 {learnerDetail.readinessLevel && `(${learnerDetail.readinessLevel})`}</p>
                <p><strong>Projects submitted:</strong> {learnerDetail.projectCount ?? 0}</p>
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
