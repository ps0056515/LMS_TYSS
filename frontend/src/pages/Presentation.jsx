import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { STUDENT_ROADMAPS } from '../data/studentRoadmaps';
import './Presentation.css';

const SLIDES = [
  {
    id: 'title',
    type: 'title',
    title: 'SkillForge',
    subtitle: 'Enterprise Learning & Upskilling Platform',
    tagline: 'Scalable training across all centers'
  },
  {
    id: 'value',
    type: 'value',
    title: 'What It Delivers',
    items: [
      { icon: '📚', text: 'Structured curricula across 8 technology tracks (Module-based progress)' },
      { icon: '🎬', text: 'In-platform courses — Scrimba-style catalog, all content hosted here' },
      { icon: '🎤', text: 'AI Mock Interviews — role + experience selection, voice, camera, transcript, AI rating' },
      { icon: '✅', text: 'Curriculum Quality Assurance — review, edit, approve before rollout' },
      { icon: '🎯', text: 'Guided projects, quizzes, hands-on exercises, practice, flashcards' },
      { icon: '🤖', text: 'AI-powered learning assistant and tutoring' },
      { icon: '📊', text: 'Progress tracking, streaks, and analytics' }
    ]
  },
  {
    id: 'tech',
    type: 'tech',
    title: 'Technologies Covered',
    items: Object.entries(STUDENT_ROADMAPS).map(([name, config]) => ({
      name,
      icon: config.icon,
      color: config.color
    }))
  },
  {
    id: 'interviews',
    type: 'feature',
    title: 'AI Mock Interviews',
    subtitle: 'Practice like a real interview',
    items: [
      { icon: '📋', label: 'Role selection', desc: 'Backend, Frontend, Full Stack, Data, Cloud, Security, DSA, AI/ML' },
      { icon: '📈', label: 'Experience level', desc: 'Fresher → Junior → Mid → Senior — shapes question type & expectations' },
      { icon: '🔊', label: 'Voice & camera', desc: 'AI speaks questions (TTS), you respond by voice (STT) or typing, webcam on' },
      { icon: '📝', label: 'Live transcript', desc: 'Full conversation captured for review' },
      { icon: '⭐', label: 'AI rating', desc: 'Score, strengths, improvements based on Q&A — tailored to experience level' }
    ]
  },
  {
    id: 'scale',
    type: 'scale',
    title: 'Built for Scale',
    items: [
      { label: 'Multi-Center Ready', desc: 'Approve curriculum once, deploy to all centers' },
      { label: 'Content Review Workflow', desc: 'Draft → Review → Approved pipeline' },
      { label: 'Executive Sign-Off', desc: 'Approve for All Centers — one-click rollout' }
    ]
  },
  {
    id: 'cta',
    type: 'cta',
    title: 'Next Steps',
    items: [
      'Demo the platform',
      'Review Content QA and rollout flow',
      'Plan pilot and center expansion'
    ]
  }
];

function Presentation() {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); setSlide((s) => Math.min(s + 1, SLIDES.length - 1)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSlide((s) => Math.max(s - 1, 0)); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="presentation">
      <div className="presentation-slide">
        {current?.type === 'title' && (
          <div className="slide-title">
            <Logo size="large" />
            <h1>{current.title}</h1>
            <p className="slide-subtitle">{current.subtitle}</p>
            <p className="slide-tagline">{current.tagline}</p>
          </div>
        )}

        {current?.type === 'value' && (
          <div className="slide-value">
            <h2>{current.title}</h2>
            <ul className="value-list">
              {current.items.map((item, i) => (
                <li key={i}>
                  <span className="value-icon">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {current?.type === 'tech' && (
          <div className="slide-tech">
            <h2>{current.title}</h2>
            <div className="tech-grid">
              {current.items.map((item, i) => (
                <div key={i} className="tech-card" style={{ borderColor: item.color }}>
                  <span className="tech-icon">{item.icon}</span>
                  <span className="tech-name">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {current?.type === 'feature' && (
          <div className="slide-feature">
            <h2>{current.title}</h2>
            {current.subtitle && <p className="slide-feature-subtitle">{current.subtitle}</p>}
            <div className="feature-grid">
              {current.items.map((item, i) => (
                <div key={i} className="feature-card">
                  <span className="feature-icon">{item.icon}</span>
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {current?.type === 'scale' && (
          <div className="slide-scale">
            <h2>{current.title}</h2>
            <div className="scale-cards">
              {current.items.map((item, i) => (
                <div key={i} className="scale-card">
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {current?.type === 'cta' && (
          <div className="slide-cta">
            <h2>{current.title}</h2>
            <ol className="cta-list">
              {current.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
            <Link to="/" className="presentation-demo-link">View platform</Link>
          </div>
        )}
      </div>

      <div className="presentation-controls">
        <button type="button" onClick={() => setSlide((s) => Math.max(0, s - 1))} disabled={slide === 0}>
          ← Prev
        </button>
        <span className="slide-indicator">{slide + 1} / {SLIDES.length}</span>
        <button type="button" onClick={() => setSlide((s) => Math.min(SLIDES.length - 1, s + 1))} disabled={slide === SLIDES.length - 1}>
          Next →
        </button>
      </div>

      <div className="presentation-progress">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`progress-dot ${i === slide ? 'active' : ''}`}
            onClick={() => setSlide(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Presentation;
