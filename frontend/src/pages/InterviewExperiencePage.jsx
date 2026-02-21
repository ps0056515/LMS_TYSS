/**
 * Experience level selection — before starting the interview.
 * Shapes AI question type and expectations.
 */
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { INTERVIEW_ROLES } from '../data/interviewRoles';
import { INTERVIEW_EXPERIENCE_LEVELS } from '../data/interviewExperience';
import './InterviewExperiencePage.css';

export default function InterviewExperiencePage() {
  const { roleId } = useParams();
  const role = INTERVIEW_ROLES.find((r) => r.id === roleId);

  if (!role) {
    return (
      <div className="interview-experience-page">
        <p>Role not found.</p>
        <Link to="/app/interviews">← Back to interviews</Link>
      </div>
    );
  }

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

      <section className="interview-experience-section">
        <h2>Select your experience level</h2>
        <p className="interview-experience-intro">
          This sets the type of questions and expectations. Pick the level that matches your current profile.
        </p>
        <div className="interview-experience-grid">
          {INTERVIEW_EXPERIENCE_LEVELS.map((level) => (
            <Link
              key={level.id}
              to={`/app/interviews/${roleId}/session?experience=${level.id}`}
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
