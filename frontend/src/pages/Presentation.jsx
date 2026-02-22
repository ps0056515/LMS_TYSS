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
    tagline: 'Students · Employers · Trainers · Scalable across centers'
  },
  {
    id: 'value',
    type: 'value',
    title: 'What It Delivers',
    items: [
      { icon: '📚', text: 'Structured curricula: Java, Python, Frontend, DSA, AWS, DevOps, Cybersecurity, AI' },
      { icon: '🗺️', text: 'Career Paths mapped to job roles (Full Stack Dev, Cloud Architect, AI/ML, etc.)' },
      { icon: '🎬', text: 'Browse by topic — in-platform catalog, all content hosted here' },
      { icon: '🎤', text: 'AI Mock Interviews — role, experience level, voice, webcam, transcript, AI rating' },
      { icon: '✍️', text: 'Practice exams, coding problems (LeetCode-style), system design, flashcards, cheat sheets' },
      { icon: '🖥️', text: 'Hands-on labs — Java, Python, SQL, JavaScript in-browser, no setup' },
      { icon: '💬', text: 'Help Bot — RAG from internal content only, guides students/employers/trainers' },
      { icon: '🏢', text: 'Employer Dashboard — post jobs, browse talent, contact requests' },
      { icon: '✅', text: 'Content QA — review, edit, approve workflow; multi-center rollout' },
      { icon: '📊', text: 'Progress, streaks, readiness score, analytics' }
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
    title: 'AI Mock Interviews & Help Bot',
    subtitle: 'Practice + platform assistance',
    items: [
      { icon: '📋', label: 'Role selection', desc: 'Backend, Frontend, Full Stack, Data, Cloud, Security, DSA, AI/ML' },
      { icon: '📈', label: 'Experience level', desc: 'Fresher → Junior → Mid → Senior' },
      { icon: '🔊', label: 'Voice & camera', desc: 'TTS questions, voice/typing response, webcam, live transcript' },
      { icon: '⭐', label: 'AI rating', desc: 'Score, strengths, improvements tailored to level' },
      { icon: '💬', label: 'Help Bot', desc: 'RAG from curriculum, paths, employer/trainer docs—no external search' }
    ]
  },
  {
    id: 'practice',
    type: 'feature',
    title: 'Practice & Tools',
    subtitle: 'Full interview-prep toolkit',
    items: [
      { icon: '📝', label: 'Practice exams', desc: 'Review or timed mode, per-track, explanations' },
      { icon: '🧩', label: 'Coding problems', desc: 'LeetCode-style, arrays, trees, graphs—run in-browser' },
      { icon: '🏗️', label: 'System design', desc: 'URL shortener, rate limiter, chat—requirements & scale' },
      { icon: '🃏', label: 'Flashcards', desc: 'Spaced repetition from curriculum' },
      { icon: '💬', label: 'Behavioral / STAR', desc: 'Conflict, failure, leadership + AI mock' }
    ]
  },
  {
    id: 'employer',
    type: 'feature',
    title: 'Employer & Opportunities',
    subtitle: 'Connect talent with jobs',
    items: [
      { icon: '💼', label: 'Post jobs', desc: 'Employers post opportunities to the platform' },
      { icon: '👥', label: 'Browse talent', desc: 'Filter by center, skills; view open-to-opportunities learners' },
      { icon: '✉️', label: 'Contact requests', desc: 'Request contact; learners accept/decline' },
      { icon: '📋', label: 'Learner profile', desc: '"Open to opportunities" toggle in profile' }
    ]
  },
  {
    id: 'scale',
    type: 'scale',
    title: 'Built for Scale',
    items: [
      { label: 'Multi-Center Ready', desc: 'Approve curriculum once, deploy to all centers' },
      { label: 'Content Review Workflow', desc: 'Draft → Review → Approved pipeline' },
      { label: 'Executive Sign-Off', desc: 'Approve for All Centers — one-click rollout' },
      { label: 'Trainer Portal', desc: 'Create, edit, manage lessons; content ownership' },
      { label: 'Unified Hub', desc: 'Goal chips, resume, pinned tracks, explore, readiness, practice tools' }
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
