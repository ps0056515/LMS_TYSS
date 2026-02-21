import React, { useState, useEffect, useCallback, useMemo } from 'react';
import * as adminService from '../services/adminService';
import { AutoResizeTextarea, CharCountInput } from './EnhancedInputs';
import MarkdownEditor from './MarkdownEditor';
import RichTextEditor from './RichTextEditor';
import './ContentReview.css';

const TECH_LABELS = {
  'Java Full Stack': 'Java',
  'Python Full Stack': 'Python',
  'Frontend Technologies': 'Frontend',
  DevOps: 'DevOps',
  Cloud: 'Cloud',
  'AI - Data': 'AI',
  'UX Design': 'UX',
  'Core Curriculum': 'Core'
};

function ContentReview() {
  const [curriculum, setCurriculum] = useState([]);
  const [overrides, setOverrides] = useState({});
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState(null);
  const [techFilter, setTechFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedTech, setExpandedTech] = useState(new Set());
  const [expandedDays, setExpandedDays] = useState(new Set());
  const [collapsedSections, setCollapsedSections] = useState(new Set());
  const [rolloutApproved, setRolloutApproved] = useState(false);

  const groupedByTech = useMemo(() => {
    const groups = {};
    curriculum.forEach((d) => {
      const tech = d.skillPath || d.technology || 'Core Curriculum';
      if (!groups[tech]) groups[tech] = [];
      groups[tech].push(d);
    });
    return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }, [curriculum]);

  const technologies = useMemo(() => {
    const set = new Set(['all']);
    groupedByTech.forEach(([tech]) => set.add(tech));
    return Array.from(set);
  }, [groupedByTech]);

  const filteredCurriculum = useMemo(() => {
    return curriculum.filter((d) => {
      const tech = d.skillPath || d.technology || '';
      const matchTech = techFilter === 'all' || tech === techFilter;
      const matchSearch =
        !search ||
        [
          d.title,
          d.skillPath,
          d.technology,
          ...(d.lessons || []).map((l) => l.title)
        ]
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase());
      return matchTech && matchSearch;
    });
  }, [curriculum, techFilter, search]);

  const filteredGrouped = useMemo(() => {
    const groups = {};
    filteredCurriculum.forEach((d) => {
      const tech = d.skillPath || d.technology || 'Core Curriculum';
      if (!groups[tech]) groups[tech] = [];
      groups[tech].push(d);
    });
    return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filteredCurriculum]);

  const stats = useMemo(() => {
    let total = 0;
    let approved = 0;
    const byTech = {};
    curriculum.forEach((d) => {
      const tech = d.skillPath || d.technology || 'Core Curriculum';
      if (!byTech[tech]) byTech[tech] = { total: 0, approved: 0 };
      (d.lessons || []).forEach((_, idx) => {
        total++;
        byTech[tech].total++;
        const key = `${d.day}-${idx}`;
        if (overrides[key]?.status === 'approved') {
          approved++;
          byTech[tech].approved++;
        }
      });
    });
    return { total, approved, pending: total - approved, byTech };
  }, [curriculum, overrides]);

  const loadContent = useCallback(async () => {
    setLoading(true);
    try {
      const { curriculum: c, overrides: o } = await adminService.getContent();
      setCurriculum(c || []);
      setOverrides(o || {});
      if (c?.length) {
        const techs = new Set();
        const days = new Set();
        c.forEach((d) => {
          techs.add(d.skillPath || d.technology || 'Core Curriculum');
          days.add(d.day);
        });
        setExpandedTech(techs);
        setExpandedDays(days);
        if (!selected) {
          const first = c[0];
          if (first?.lessons?.length) {
            setSelected({ day: first.day, lessonIndex: 0, dayData: first });
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selected]);

  useEffect(() => {
    loadContent();
  }, []);

  const dayData = selected ? curriculum.find((d) => d.day === selected.day) : null;
  const lesson = dayData?.lessons?.[selected?.lessonIndex];
  const lessonKey = selected ? `${selected.day}-${selected.lessonIndex}` : '';
  const override = overrides[lessonKey];
  const status = override?.status || 'pending';

  useEffect(() => {
    if (lesson) {
      setEditData({
        title: lesson.title || '',
        duration: lesson.duration || '15 min',
        difficulty: lesson.difficulty || 'beginner',
        description: lesson.description || '',
        descriptionLong: lesson.descriptionLong || lesson.description || '',
        keyPoints: Array.isArray(lesson.keyPoints) ? [...lesson.keyPoints] : [],
        summary: lesson.summary || '',
        pitfalls: Array.isArray(lesson.pitfalls) ? [...lesson.pitfalls] : [],
        exercise: lesson.exercise || '',
        whiteboardDiagram: lesson.whiteboardDiagram || '',
        videoUrl: lesson.videoUrl || '',
        quiz: Array.isArray(lesson.quiz) ? JSON.parse(JSON.stringify(lesson.quiz)) : [],
        resources: Array.isArray(lesson.resources) ? JSON.parse(JSON.stringify(lesson.resources)) : []
      });
    } else {
      setEditData(null);
    }
  }, [lesson, selected?.day, selected?.lessonIndex]);

  const toggleTech = (tech) => {
    setExpandedTech((prev) => {
      const next = new Set(prev);
      if (next.has(tech)) next.delete(tech);
      else next.add(tech);
      return next;
    });
  };

  const toggleDay = (day) => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  const toggleSection = (id) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const showFeedback = (msg, type = 'success') => {
    setSaveFeedback({ msg, type });
    setTimeout(() => setSaveFeedback(null), 2500);
  };

  const validateObjectivesHaveContent = (data, baseLesson) => {
    const n = (data?.keyPoints || baseLesson?.keyPoints || []).filter(Boolean).length;
    if (n === 0) return null;
    const merged = { ...baseLesson, ...data };
    const hasTable = (merged?.tableContent || []).some((t) => t?.trim().length > 50);
    const hasSummary = (merged?.summary || '').trim().length > 30;
    const hasDesc = (merged?.descriptionLong || merged?.description || '')
      .replace(/<[^>]*>/g, '')
      .trim().length > 100;
    const hasCode = (merged?.codeExamples || []).length > 0;
    const hasWhiteboard = !!(merged?.whiteboardDiagram || '').trim();
    const contentCount = [hasTable, hasSummary, hasDesc, hasCode, hasWhiteboard].filter(Boolean).length;
    if (contentCount < 2) {
      return `${n} learning objective(s) but little explanation content (tables, summary, description, code). Consider adding content for each objective.`;
    }
    return null;
  };

  const handleSave = async () => {
    if (!selected || !editData) return;
    const validationWarning = validateObjectivesHaveContent(editData, lesson);
    if (validationWarning && !window.confirm(`${validationWarning}\n\nSave anyway?`)) {
      return;
    }
    setSaving(true);
    try {
      await adminService.updateLessonContent(selected.day, selected.lessonIndex, editData);
      const { overrides: o } = await adminService.getContent();
      setOverrides(o || {});
      showFeedback(validationWarning ? 'Saved (please review objectives coverage)' : 'Changes saved.');
    } catch (err) {
      showFeedback(err.message || 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleApprove = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await adminService.approveLesson(selected.day, selected.lessonIndex);
      const { overrides: o } = await adminService.getContent();
      setOverrides(o || {});
      showFeedback('Lesson approved ✓');
    } catch (err) {
      showFeedback(err.message || 'Failed to approve', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (key, value) => setEditData((d) => (d ? { ...d, [key]: value } : d));
  const addListItem = (key) =>
    setEditData((d) =>
      d ? { ...d, [key]: [...(d[key] || []), ''] } : d
    );
  const updateListItem = (key, index, value) =>
    setEditData((d) => {
      if (!d) return d;
      const arr = [...(d[key] || [])];
      arr[index] = value;
      return { ...d, [key]: arr };
    });
  const removeListItem = (key, index) =>
    setEditData((d) =>
      d ? { ...d, [key]: (d[key] || []).filter((_, i) => i !== index) } : d
    );
  const addQuizQuestion = () =>
    setEditData((d) =>
      d ? { ...d, quiz: [...(d.quiz || []), { q: '', options: ['', '', ''], correct: 0 }] } : d
    );
  const updateQuizQuestion = (index, field, value) =>
    setEditData((d) => {
      if (!d) return d;
      const quiz = [...(d.quiz || [])];
      quiz[index] = { ...quiz[index], [field]: value };
      return { ...d, quiz };
    });
  const removeQuizQuestion = (index) =>
    setEditData((d) => (d ? { ...d, quiz: (d.quiz || []).filter((_, i) => i !== index) } : d));
  const addResource = () =>
    setEditData((d) => (d ? { ...d, resources: [...(d.resources || []), { title: '', url: '' }] } : d));
  const updateResource = (index, field, value) =>
    setEditData((d) => {
      if (!d) return d;
      const resources = [...(d.resources || [])];
      resources[index] = { ...resources[index], [field]: value };
      return { ...d, resources };
    });
  const removeResource = (index) =>
    setEditData((d) => (d ? { ...d, resources: (d.resources || []).filter((_, i) => i !== index) } : d));

  const SectionCard = ({ id, title, hint, children }) => (
    <section className={`content-review-card ${collapsedSections.has(id) ? 'collapsed' : ''}`}>
      <button
        type="button"
        className="content-review-card-header"
        onClick={() => toggleSection(id)}
      >
        <span className="content-review-card-title">{title}</span>
        <span className="content-review-card-toggle">{collapsedSections.has(id) ? '▶' : '▼'}</span>
      </button>
      {!collapsedSections.has(id) && (
        <div className="content-review-card-body">
          {hint && <p className="content-review-card-hint">{hint}</p>}
          {children}
        </div>
      )}
    </section>
  );

  if (loading) {
    return (
      <div className="content-review content-review-loading">
        <div className="content-review-loading-content">
          <div className="content-review-spinner" />
          <p>Loading curriculum…</p>
          <span className="content-review-loading-sub">All technologies</span>
        </div>
      </div>
    );
  }

  const approvalPct = stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0;

  return (
    <div className="content-review">
      {saveFeedback && (
        <div className={`content-review-toast content-review-toast-${saveFeedback.type}`}>
          {saveFeedback.msg}
        </div>
      )}

      {/* Executive KPI Strip — Showable, rollout-ready */}
      <div className="content-review-executive">
        <div className="content-review-executive-inner">
          <div className="content-review-executive-row">
            <div className="content-review-executive-title">
              <h2>Curriculum Quality Assurance</h2>
              <p>Review, approve, and ensure consistency across all learning content—ready for deployment across all centers.</p>
            </div>
            <div className="content-review-rollout-cta">
              <div className="content-review-rollout-status">
                <span className={`content-review-rollout-badge ${rolloutApproved ? 'approved' : approvalPct === 100 ? 'ready' : ''}`}>
                  {rolloutApproved ? 'Approved for Rollout' : approvalPct === 100 ? 'Ready' : 'In Progress'}
                </span>
                <span className="content-review-rollout-label">
                  {rolloutApproved
                    ? 'Curriculum approved—ready for deployment across all centers'
                    : approvalPct === 100
                      ? 'All lessons approved. Sign off to roll out to all centers.'
                      : `${100 - approvalPct}% remaining for rollout approval`}
                </span>
              </div>
              {!rolloutApproved && (
                <button
                  type="button"
                  className="content-review-approve-rollout"
                  disabled={approvalPct < 100}
                  title={approvalPct < 100 ? 'Complete all lesson approvals first' : 'Approve curriculum for deployment across all centers'}
                  onClick={() => {
                    if (approvalPct >= 100 && window.confirm('Approve this curriculum for deployment across all training centers? This will enable rollout at scale.')) {
                      setRolloutApproved(true);
                      showFeedback('Curriculum approved for rollout across all centers ✓', 'success');
                    }
                  }}
                >
                  Approve for All Centers
                </button>
              )}
            </div>
          </div>
          <div className="content-review-executive-kpis">
            <div className="content-review-kpi">
              <span className="content-review-kpi-value">{stats.total}</span>
              <span className="content-review-kpi-label">Total Lessons</span>
            </div>
            <div className="content-review-kpi content-review-kpi-approved">
              <span className="content-review-kpi-value">{stats.approved}</span>
              <span className="content-review-kpi-label">Approved</span>
            </div>
            <div className="content-review-kpi content-review-kpi-pending">
              <span className="content-review-kpi-value">{stats.pending}</span>
              <span className="content-review-kpi-label">Pending Review</span>
            </div>
            <div className="content-review-kpi content-review-kpi-pct">
              <span className="content-review-kpi-value">{approvalPct}%</span>
              <span className="content-review-kpi-label">Quality Assured</span>
            </div>
            <div className="content-review-kpi">
              <span className="content-review-kpi-value">{technologies.length - 1}</span>
              <span className="content-review-kpi-label">Technologies</span>
            </div>
          </div>
          <div className="content-review-executive-breakdown">
            {Object.entries(stats.byTech || {}).map(([tech, s]) => (
              <div key={tech} className="content-review-breakdown-item">
                <span className="content-review-breakdown-name">{TECH_LABELS[tech] || tech}</span>
                <span className="content-review-breakdown-bar">
                  <span className="content-review-breakdown-fill" style={{ width: `${s.total > 0 ? (s.approved / s.total) * 100 : 0}%` }} />
                </span>
                <span className="content-review-breakdown-count">{s.approved}/{s.total}</span>
              </div>
            ))}
          </div>
          <div className={`content-review-rollout-banner ${rolloutApproved ? 'approved' : ''}`}>
            <span className="content-review-rollout-pilot">Pilot</span>
            <span className="content-review-rollout-arrow">→</span>
            <span className={`content-review-rollout-phase ${approvalPct === 100 || rolloutApproved ? 'ready' : ''}`}>
              {rolloutApproved ? 'Approved' : approvalPct === 100 ? 'Ready for Rollout' : 'Review & Approve'}
            </span>
            <span className="content-review-rollout-arrow">→</span>
            <span className="content-review-rollout-phase content-review-rollout-all">All Centers</span>
          </div>
        </div>
      </div>

      <div className="content-review-body">
      <div className="content-review-sidebar">
        <div className="content-review-sidebar-header">
          <h3>Browse Curriculum</h3>
          <select
            value={techFilter}
            onChange={(e) => setTechFilter(e.target.value)}
            className="content-review-tech-select"
          >
            <option value="all">All Technologies</option>
            {technologies.filter((t) => t !== 'all').map((tech) => (
              <option key={tech} value={tech}>{tech}</option>
            ))}
          </select>
          <div className="content-review-search-wrap">
            <input
              type="text"
              placeholder="Search lessons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="content-review-search"
            />
          </div>
        </div>

        <div className="content-review-tree">
          {filteredGrouped.map(([tech, days]) => (
            <div key={tech} className="content-review-tech-group">
              <button
                type="button"
                className="content-review-tech-btn"
                onClick={() => toggleTech(tech)}
              >
                <span className="content-review-tech-caret">
                  {expandedTech.has(tech) ? '▼' : '▶'}
                </span>
                <span className="content-review-tech-name">{tech}</span>
                <span className="content-review-tech-count">
                  {days.reduce((a, d) => a + (d.lessons?.length || 0), 0)}
                </span>
              </button>
              {expandedTech.has(tech) && (
                <div className="content-review-days">
                  {days.map((d) => (
                    <div key={d.day} className="content-review-day">
                      <button
                        type="button"
                        className="content-review-day-btn"
                        onClick={() => toggleDay(d.day)}
                      >
                        <span className="content-review-day-caret">
                          {expandedDays.has(d.day) ? '▼' : '▶'}
                        </span>
                        <span>Day {d.day}</span>
                        <span className="content-review-day-title">{d.title?.slice(0, 25)}</span>
                      </button>
                      {expandedDays.has(d.day) && (
                        <div className="content-review-lessons">
                          {(d.lessons || []).map((les, idx) => {
                            const key = `${d.day}-${idx}`;
                            const ov = overrides[key];
                            const isSelected = selected?.day === d.day && selected?.lessonIndex === idx;
                            return (
                              <button
                                key={key}
                                type="button"
                                className={`content-review-lesson-btn ${isSelected ? 'active' : ''}`}
                                onClick={() => setSelected({ day: d.day, lessonIndex: idx, dayData: d })}
                              >
                                <span className="content-review-lesson-title">{les.title}</span>
                                {ov?.status === 'approved' && <span className="content-review-lesson-badge">✓</span>}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="content-review-main">
        {!lesson ? (
          <div className="content-review-empty">
            <div className="content-review-empty-icon" aria-hidden="true">📝</div>
            <h2>Select a lesson to review</h2>
            <p>Browse the curriculum by technology and day, then select a lesson to review and approve.</p>
            <div className="content-review-checklist">
              <p><strong>Reviewer checklist:</strong></p>
              <ul>
                <li>Description is clear and learner-focused</li>
                <li>Key points align with learning objectives</li>
                <li>Code examples are correct and runnable</li>
                <li>Quiz answers are accurate</li>
                <li>Video links work</li>
                <li>Resources are relevant and up to date</li>
              </ul>
            </div>
          </div>
        ) : (
          <>
            <header className="content-review-header">
              <nav className="content-review-breadcrumb">
                <span>{TECH_LABELS[dayData?.skillPath || dayData?.technology] || dayData?.skillPath || dayData?.technology}</span>
                <span>{dayData?.skillPath || dayData?.technology || 'Curriculum'}</span>
                <span className="content-review-breadcrumb-sep">›</span>
                <span>Day {selected.day}</span>
                <span className="content-review-breadcrumb-sep">›</span>
                <span>{lesson.title}</span>
              </nav>
              <div className="content-review-header-row">
                <h1>{editData?.title || lesson.title}</h1>
                <div className="content-review-actions">
                  <span className={`content-review-status content-review-status-${status}`}>
                    {status === 'approved' ? '✓ Approved' : '⏳ Pending'}
                  </span>
                  <button type="button" className="content-review-save" onClick={handleSave} disabled={saving}>
                    {saving ? 'Saving…' : 'Save'}
                  </button>
                  <button type="button" className="content-review-approve" onClick={handleApprove} disabled={saving}>
                    {saving ? '…' : 'Approve'}
                  </button>
                </div>
              </div>
              <div className="content-review-meta">
                <span>{editData?.duration || '15 min'}</span>
                <span>•</span>
                <span className={`content-review-difficulty difficulty-${editData?.difficulty || 'beginner'}`}>
                  {editData?.difficulty || 'beginner'}
                </span>
              </div>
            </header>

            <div className="content-review-sections">
              <SectionCard id="meta" title="Meta" hint="Lesson title, duration, and difficulty.">
                <div className="content-review-meta-grid">
                  <label>
                    <span>Title</span>
                    <CharCountInput
                      value={editData?.title || ''}
                      onChange={(v) => updateField('title', v)}
                      placeholder="e.g. Introduction to Variables"
                      maxLength={80}
                    />
                  </label>
                  <label><span>Duration</span><input value={editData?.duration || ''} onChange={(e) => updateField('duration', e.target.value)} placeholder="e.g. 25 min" /></label>
                  <label><span>Difficulty</span>
                    <select value={editData?.difficulty || 'beginner'} onChange={(e) => updateField('difficulty', e.target.value)}>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </label>
                </div>
              </SectionCard>

              <SectionCard id="desc" title="Description" hint="What the learner will do and why it matters. Use the toolbar or Markdown shortcuts.">
                <RichTextEditor
                  value={editData?.descriptionLong || editData?.description || ''}
                  onChange={(html) => {
                    const text = html.replace(/<[^>]*>/g, '').slice(0, 100);
                    updateField('descriptionLong', html);
                    updateField('description', text);
                  }}
                  placeholder="Clear, learner-focused description. Use **bold**, *italic*, lists..."
                />
              </SectionCard>

              <SectionCard id="keypoints" title="Key Points" hint="3–5 learning objectives per lesson.">
                <div className="content-review-list">
                  {(editData?.keyPoints || []).map((item, i) => (
                    <div key={i} className="content-review-list-row">
                      <input value={item} onChange={(e) => updateListItem('keyPoints', i, e.target.value)} placeholder={`Key point ${i + 1} (e.g. Understand variable scope)`} maxLength={120} />
                      <button type="button" onClick={() => removeListItem('keyPoints', i)} className="content-review-list-remove">×</button>
                    </div>
                  ))}
                  <button type="button" onClick={() => addListItem('keyPoints')} className="content-review-add">+ Add key point</button>
                </div>
              </SectionCard>

              <SectionCard id="whiteboard" title="Whiteboard Diagram" hint="ASCII diagram for whiteboard-style teaching.">
                <AutoResizeTextarea
                  value={editData?.whiteboardDiagram || ''}
                  onChange={(v) => updateField('whiteboardDiagram', v)}
                  placeholder={'+--------+     +--------+\n| Client |---->| Server |\n+--------+     +--------+'}
                  minRows={6}
                  maxRows={20}
                  className="content-review-mono"
                />
              </SectionCard>

              <SectionCard id="video" title="Video URL" hint="YouTube embed or Vimeo link.">
                <input type="url" value={editData?.videoUrl || ''} onChange={(e) => updateField('videoUrl', e.target.value)} placeholder="https://www.youtube.com/embed/xxxx or https://player.vimeo.com/video/xxxx" className="content-review-input-full" />
              </SectionCard>

              <SectionCard id="summary" title="Summary" hint="One-sentence takeaway. Supports Markdown for emphasis or links.">
                <MarkdownEditor
                  value={editData?.summary || ''}
                  onChange={(v) => updateField('summary', v)}
                  placeholder="One-sentence takeaway. Use **bold** for key terms."
                  minHeight={100}
                />
              </SectionCard>

              <SectionCard id="pitfalls" title="Pitfalls to Avoid" hint="Common mistakes learners should know.">
                <div className="content-review-list">
                  {(editData?.pitfalls || []).map((item, i) => (
                    <div key={i} className="content-review-list-row">
                      <input value={item} onChange={(e) => updateListItem('pitfalls', i, e.target.value)} placeholder={`Pitfall ${i + 1} (e.g. Forgetting semicolons)`} maxLength={150} />
                      <button type="button" onClick={() => removeListItem('pitfalls', i)} className="content-review-list-remove">×</button>
                    </div>
                  ))}
                  <button type="button" onClick={() => addListItem('pitfalls')} className="content-review-add">+ Add pitfall</button>
                </div>
              </SectionCard>

              <SectionCard id="exercise" title="Exercise" hint="Hands-on practice task. Markdown supported for steps or code.">
                <MarkdownEditor
                  value={editData?.exercise || ''}
                  onChange={(v) => updateField('exercise', v)}
                  placeholder="1. Create a variable\n2. Print its value\n3. Modify and observe..."
                  minHeight={120}
                />
              </SectionCard>

              <SectionCard id="quiz" title="Quiz" hint="4–8 questions; mark the correct option.">
                {(editData?.quiz || []).map((q, qi) => (
                  <div key={qi} className="content-review-quiz-item">
                    <div className="content-review-quiz-q">
                      <input value={q.q || ''} onChange={(e) => updateQuizQuestion(qi, 'q', e.target.value)} placeholder="Question?" />
                      <button type="button" onClick={() => removeQuizQuestion(qi)} className="content-review-list-remove">×</button>
                    </div>
                    <div className="content-review-quiz-options">
                      {(q.options || ['', '', '']).map((opt, oi) => (
                        <label key={oi} className="content-review-quiz-opt">
                          <input type="radio" name={`q${qi}`} checked={q.correct === oi} onChange={() => updateQuizQuestion(qi, 'correct', oi)} />
                          <input value={opt} onChange={(e) => { const opts = [...(q.options || ['', '', ''])]; opts[oi] = e.target.value; updateQuizQuestion(qi, 'options', opts); }} placeholder={`Option ${oi + 1}`} />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button type="button" onClick={addQuizQuestion} className="content-review-add">+ Add question</button>
              </SectionCard>

              <SectionCard id="resources" title="Resources" hint="Links to docs, articles, or videos.">
                {(editData?.resources || []).map((r, i) => (
                  <div key={i} className="content-review-resource-row">
                    <input value={r.title || ''} onChange={(e) => updateResource(i, 'title', e.target.value)} placeholder="Title" />
                    <input value={r.url || ''} onChange={(e) => updateResource(i, 'url', e.target.value)} placeholder="URL" />
                    <button type="button" onClick={() => removeResource(i)} className="content-review-list-remove">×</button>
                  </div>
                ))}
                <button type="button" onClick={addResource} className="content-review-add">+ Add resource</button>
              </SectionCard>
            </div>
          </>
        )}
      </div>
      </div>
    </div>
  );
}

export default ContentReview;
