/**
 * Experience level selection — before starting the interview.
 * Shapes AI question type and expectations. Supports mode: technical, coding, systemdesign, behavioral.
 */
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { INTERVIEW_ROLES } from '../data/interviewRoles';
import { INTERVIEW_EXPERIENCE_LEVELS } from '../data/interviewExperience';
import './InterviewExperiencePage.css';

const INTERVIEW_MODES = [
  { id: 'technical', label: 'Technical', desc: 'Concepts, scenarios, behavioral mix', roles: null },
  { id: 'coding', label: 'Live Coding', desc: 'LeetCode-style problems, paste code', roles: ['backend', 'frontend', 'fullstack', 'algorithms'] },
  { id: 'systemdesign', label: 'System Design', desc: 'Design URL shortener, chat, etc.', roles: ['backend', 'fullstack', 'cloud'] },
  { id: 'behavioral', label: 'Behavioral', desc: 'STAR: conflict, failure, leadership', roles: ['behavioral'] },
];

function getModeForRole(roleId, selectedMode) {
  if (roleId === 'behavioral') return 'behavioral';
  return selectedMode || 'technical';
}

export default function InterviewExperiencePage() {
  const { roleId } = useParams();
  const role = INTERVIEW_ROLES.find((r) => r.id === roleId);
  const [selectedMode, setSelectedMode] = useState('technical');

  const availableModes = roleId === 'behavioral'
    ? INTERVIEW_MODES.filter((m) => m.id === 'behavioral')
    : INTERVIEW_MODES.filter((m) => m.id !== 'behavioral' && (m.roles === null || m.roles.includes(roleId)));
  const showModeSelector = availableModes.length > 1 && roleId !== 'behavioral';

  if (!role) {
    return (
      <div className="interview-experience-page">
        <p>Role not found.</p>
        <Link to="/app/interviews">← Back to interviews</Link>
      </div>
    );
  }

  const mode = getModeForRole(roleId, selectedMode);

  return (
    <div className="interview-experience-page">
      <header className="interview-experience-hero">
        <Link to="/app/interviews" className="interview-experience-back">
          ← Change role
        </Link>
        <div className="interview-experience-role">
          <span className="interview-experience-role-icon">{role.icon}</span>
          <div>
            <h1>{role.label}</h1>
            <p className="interview-experience-role-focus">{role.focus}</p>
          </div>
        </div>
      </header>

      {showModeSelector && (
        <section className="interview-experience-section interview-mode-section">
          <h2>Interview type</h2>
          <div className="interview-mode-chips">
            {availableModes.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`interview-mode-chip ${selectedMode === m.id ? 'active' : ''}`}
                onClick={() => setSelectedMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="interview-mode-desc">{availableModes.find((m) => m.id === selectedMode)?.desc}</p>
        </section>
      )}

      <section className="interview-experience-section">
        <h2>Select your experience level</h2>
        <p className="interview-experience-intro">
          This sets the type of questions and expectations. Pick the level that matches your current profile.
        </p>
        <div className="interview-experience-grid">
          {INTERVIEW_EXPERIENCE_LEVELS.map((level) => (
            <Link
              key={level.id}
              to={`/app/interviews/${roleId}/session?experience=${level.id}&mode=${mode}`}
              className="interview-experience-card"
            >
              <span className="interview-experience-card-icon">{level.icon}</span>
              <h3>{level.label}</h3>
              <span className="interview-experience-card-subtitle">{level.subtitle}</span>
              <p className="interview-experience-card-desc">{level.description}</p>
              <div className="interview-experience-card-details">
                <p><strong>Questions:</strong> {level.questionFocus}</p>
                <p><strong>Expectations:</strong> {level.expectations}</p>
              </div>
              <span className="interview-experience-card-duration">{level.duration}</span>
              <span className="interview-experience-card-cta">Begin interview →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
