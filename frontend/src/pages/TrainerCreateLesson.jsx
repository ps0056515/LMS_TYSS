/**
 * Trainer Create/Edit Lesson – form following Content Creation Standards.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as trainerService from '../services/trainerService';
import './Trainer.css';
import './TrainerCreateLesson.css';

const BLOOM_VERBS = [
  'Remember', 'Recall', 'List', 'Define', 'Name',
  'Understand', 'Explain', 'Describe', 'Summarize', 'Interpret',
  'Apply', 'Use', 'Implement', 'Execute', 'Demonstrate',
  'Analyze', 'Compare', 'Differentiate', 'Debug', 'Examine',
  'Evaluate', 'Assess', 'Critique', 'Justify', 'Judge',
  'Create', 'Build', 'Design', 'Compose', 'Develop'
];

function arrayField(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') {
    try {
      const p = JSON.parse(value);
      return Array.isArray(p) ? p : [value];
    } catch {
      return value ? [value] : [];
    }
  }
  return [];
}

function ensureArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter((x) => x != null && String(x).trim());
}

export default function TrainerCreateLesson() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    technology: '',
    skill_path: '',
    day_title: '',
    duration: '45 min',
    difficulty: 'intermediate',
    scenario: '',
    description: '',
    key_points: [],
    code_example: '',
    summary: '',
    exercise: '',
    starter_code: '',
    solution_code: '',
    hints: [],
    pitfalls: [],
    industry_context: '',
    progressive_levels: [],
    resources: [],
    quiz: [],
    status: 'draft'
  });

  useEffect(() => {
    if (isEdit) {
      trainerService.getTrainerContentById(id)
        .then((d) => {
          const c = d.content || {};
          setForm({
            title: c.title || '',
            technology: c.technology || '',
            skill_path: c.skill_path || '',
            day_title: c.day_title || '',
            duration: c.duration || '45 min',
            difficulty: c.difficulty || 'intermediate',
            scenario: c.scenario || '',
            description: c.description || '',
            key_points: arrayField(c.key_points),
            code_example: c.code_example || '',
            summary: c.summary || '',
            exercise: c.exercise || '',
            starter_code: c.starter_code || '',
            solution_code: c.solution_code || '',
            hints: arrayField(c.hints),
            pitfalls: arrayField(c.pitfalls),
            industry_context: c.industry_context || '',
            progressive_levels: arrayField(c.progressive_levels),
            resources: arrayField(c.resources),
            quiz: arrayField(c.quiz),
            status: c.status || 'draft'
          });
        })
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const addArrayItem = (key) => {
    setForm((f) => ({ ...f, [key]: [...(f[key] || []), ''] }));
  };

  const updateArrayItem = (key, idx, val) => {
    setForm((f) => {
      const arr = [...(f[key] || [])];
      arr[idx] = val;
      return { ...f, [key]: arr };
    });
  };

  const removeArrayItem = (key, idx) => {
    setForm((f) => {
      const arr = [...(f[key] || [])];
      arr.splice(idx, 1);
      return { ...f, [key]: arr };
    });
  };

  const payload = () => ({
    ...form,
    key_points: ensureArray(form.key_points),
    hints: ensureArray(form.hints),
    pitfalls: ensureArray(form.pitfalls),
    progressive_levels: ensureArray(form.progressive_levels),
    resources: ensureArray(form.resources),
    quiz: ensureArray(form.quiz)
  });

  const handleSubmit = async (submitForReview) => {
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    setError('');
    setSaving(true);
    try {
      const p = payload();
      if (submitForReview) p.status = 'submitted';

      if (isEdit) {
        await trainerService.updateTrainerContent(id, p);
      } else {
        const res = await trainerService.createTrainerContent(p);
        navigate(`/trainer/edit/${res.content.id}`);
        return;
      }
      navigate('/trainer/content');
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="trainer-page"><main className="trainer-main"><p className="trainer-loading">Loading…</p></main></div>;

  return (
    <div className="trainer-page">
      <header className="trainer-header">
        <div className="trainer-header-left">
          <Link to="/trainer/content" className="trainer-back-btn">← My Content</Link>
          <Link to="/trainer" className="trainer-logo">📚 Trainer Portal</Link>
        </div>
        <nav className="trainer-nav">
          <span className="trainer-user">{user?.displayName || user?.email}</span>
          <button type="button" onClick={logout} className="trainer-logout-btn">Logout</button>
        </nav>
      </header>

      <main className="trainer-main trainer-form-main">
        <h1>{isEdit ? 'Edit Lesson' : 'Create Lesson'}</h1>
        <p className="trainer-subtitle">Follow the Content Creation Standards. Required: title, objectives (key points), scenario, description, code example, exercise, quiz.</p>

        {error && <div className="trainer-error">{error}</div>}

        <div className="trainer-form">
          {/* 1. METADATA */}
          <section className="trainer-form-section">
            <h2>1. Metadata</h2>
            <div className="trainer-form-row">
              <label>Title *</label>
              <input
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                placeholder="Lesson title"
              />
            </div>
            <div className="trainer-form-row inline">
              <div>
                <label>Duration</label>
                <input
                  value={form.duration}
                  onChange={(e) => update('duration', e.target.value)}
                  placeholder="45 min"
                />
              </div>
              <div>
                <label>Difficulty</label>
                <select value={form.difficulty} onChange={(e) => update('difficulty', e.target.value)}>
                  <option value="beginner">beginner</option>
                  <option value="intermediate">intermediate</option>
                  <option value="advanced">advanced</option>
                </select>
              </div>
              <div>
                <label>Technology</label>
                <input
                  value={form.technology}
                  onChange={(e) => update('technology', e.target.value)}
                  placeholder="e.g. Python, React"
                />
              </div>
              <div>
                <label>Skill Path</label>
                <input
                  value={form.skill_path}
                  onChange={(e) => update('skill_path', e.target.value)}
                  placeholder="e.g. Backend Developer"
                />
              </div>
              <div>
                <label>Day/Module Title</label>
                <input
                  value={form.day_title}
                  onChange={(e) => update('day_title', e.target.value)}
                  placeholder="e.g. Day 1: Foundations"
                />
              </div>
            </div>
          </section>

          {/* 2. LEARNING OBJECTIVES (key points) */}
          <section className="trainer-form-section">
            <h2>2. Learning Objectives (3–6, Bloom verbs)</h2>
            <p className="trainer-form-hint">Start each with a Bloom verb: Apply, Explain, Use, etc.</p>
            {(form.key_points || []).map((obj, i) => (
              <div key={i} className="trainer-form-array-row">
                <input
                  value={obj}
                  onChange={(e) => updateArrayItem('key_points', i, e.target.value)}
                  placeholder={`Objective ${i + 1}`}
                />
                <button type="button" onClick={() => removeArrayItem('key_points', i)} className="trainer-array-rm">×</button>
              </div>
            ))}
            <button type="button" onClick={() => addArrayItem('key_points')} className="trainer-array-add">+ Add objective</button>
          </section>

          {/* 3. SCENARIO */}
          <section className="trainer-form-section">
            <h2>3. Scenario</h2>
            <textarea
              value={form.scenario}
              onChange={(e) => update('scenario', e.target.value)}
              placeholder="Real-world situation where this skill is needed (2–4 sentences)"
              rows={3}
            />
          </section>

          {/* 4. CONTENT */}
          <section className="trainer-form-section">
            <h2>4. Content</h2>
            <div className="trainer-form-row">
              <label>Description</label>
              <textarea
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="2–4 paragraphs: concept and when to use"
                rows={5}
              />
            </div>
            <div className="trainer-form-row">
              <label>Code Example</label>
              <textarea
                value={form.code_example}
                onChange={(e) => update('code_example', e.target.value)}
                placeholder="Runnable code (use ```lang for markdown)"
                rows={8}
              />
            </div>
            <div className="trainer-form-row">
              <label>Summary</label>
              <textarea
                value={form.summary}
                onChange={(e) => update('summary', e.target.value)}
                placeholder="2 short paragraphs: recap and when to use vs alternatives"
                rows={3}
              />
            </div>
          </section>

          {/* 5. PRACTICE */}
          <section className="trainer-form-section">
            <h2>5. Practice</h2>
            <div className="trainer-form-row">
              <label>Exercise</label>
              <textarea
                value={form.exercise}
                onChange={(e) => update('exercise', e.target.value)}
                placeholder="What to build (1–2 sentences)"
                rows={2}
              />
            </div>
            <div className="trainer-form-row">
              <label>Starter Code</label>
              <textarea
                value={form.starter_code}
                onChange={(e) => update('starter_code', e.target.value)}
                rows={4}
              />
            </div>
            <div className="trainer-form-row">
              <label>Hints (2–3)</label>
              {(form.hints || []).map((h, i) => (
                <div key={i} className="trainer-form-array-row">
                  <input
                    value={h}
                    onChange={(e) => updateArrayItem('hints', i, e.target.value)}
                    placeholder={`Hint ${i + 1}`}
                  />
                  <button type="button" onClick={() => removeArrayItem('hints', i)} className="trainer-array-rm">×</button>
                </div>
              ))}
              <button type="button" onClick={() => addArrayItem('hints')} className="trainer-array-add">+ Add hint</button>
            </div>
            <div className="trainer-form-row">
              <label>Solution Code</label>
              <textarea
                value={form.solution_code}
                onChange={(e) => update('solution_code', e.target.value)}
                rows={6}
              />
            </div>
          </section>

          {/* 6. ASSESSMENT */}
          <section className="trainer-form-section">
            <h2>6. Quiz (3–5 questions)</h2>
            <p className="trainer-form-hint">Format: Q: question | correct* | wrong | wrong</p>
            {(form.quiz || []).map((q, i) => (
              <div key={i} className="trainer-form-array-row">
                <input
                  value={q}
                  onChange={(e) => updateArrayItem('quiz', i, e.target.value)}
                  placeholder={`Q: … | correct* | wrong1 | wrong2`}
                />
                <button type="button" onClick={() => removeArrayItem('quiz', i)} className="trainer-array-rm">×</button>
              </div>
            ))}
            <button type="button" onClick={() => addArrayItem('quiz')} className="trainer-array-add">+ Add question</button>
          </section>

          {/* 7. SUPPORT */}
          <section className="trainer-form-section">
            <h2>7. Support</h2>
            <div className="trainer-form-row">
              <label>Pitfalls (3–4)</label>
              {(form.pitfalls || []).map((p, i) => (
                <div key={i} className="trainer-form-array-row">
                  <input
                    value={p}
                    onChange={(e) => updateArrayItem('pitfalls', i, e.target.value)}
                    placeholder="Mistake: brief explanation"
                  />
                  <button type="button" onClick={() => removeArrayItem('pitfalls', i)} className="trainer-array-rm">×</button>
                </div>
              ))}
              <button type="button" onClick={() => addArrayItem('pitfalls')} className="trainer-array-add">+ Add pitfall</button>
            </div>
            <div className="trainer-form-row">
              <label>Industry Context</label>
              <textarea
                value={form.industry_context}
                onChange={(e) => update('industry_context', e.target.value)}
                placeholder="2–3 sentences: real tools, companies, certifications"
                rows={2}
              />
            </div>
            <div className="trainer-form-row">
              <label>Resources (title + URL)</label>
              {(form.resources || []).map((r, i) => (
                <div key={i} className="trainer-form-array-row">
                  <input
                    value={r}
                    onChange={(e) => updateArrayItem('resources', i, e.target.value)}
                    placeholder="Title (URL) or [Title](URL)"
                  />
                  <button type="button" onClick={() => removeArrayItem('resources', i)} className="trainer-array-rm">×</button>
                </div>
              ))}
              <button type="button" onClick={() => addArrayItem('resources')} className="trainer-array-add">+ Add resource</button>
            </div>
          </section>

          <div className="trainer-form-actions">
            <button
              type="button"
              onClick={() => handleSubmit(false)}
              disabled={saving}
              className="trainer-save-btn"
            >
              {saving ? 'Saving…' : 'Save as Draft'}
            </button>
            <button
              type="button"
              onClick={() => handleSubmit(true)}
              disabled={saving}
              className="trainer-submit-btn"
            >
              Submit for Review
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
