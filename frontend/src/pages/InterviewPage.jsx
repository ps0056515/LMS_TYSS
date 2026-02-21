/**
 * AI Mock Interviews — HackerRank-style role selection.
 * Pick a role and start an AI-powered mock interview.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { INTERVIEW_ROLES } from '../data/interviewRoles';
import './InterviewPage.css';

export default function InterviewPage() {
  return (
    <div className="interview-page">
      <header className="interview-page-hero">
        <h1>AI Mock Interviews</h1>
        <p className="interview-page-hero-sub">
          Practice for real interviews with an AI interviewer. Select a role below and get started.
        </p>
      </header>

      <section className="interview-page-roles">
        <h2>Choose Your Role</h2>
        <div className="interview-page-grid">
          {INTERVIEW_ROLES.map((role) => (
            <Link
              key={role.id}
              to={`/app/interviews/${role.id}`}
              className="interview-page-card"
              style={{ '--role-color': role.color }}
            >
              <span className="interview-page-card-icon">{role.icon}</span>
              <h3 className="interview-page-card-title">{role.label}</h3>
              <p className="interview-page-card-desc">{role.description}</p>
              <span className="interview-page-card-focus">{role.focus}</span>
              <span className="interview-page-card-duration">{role.duration}</span>
              <span className="interview-page-card-cta">Select role →</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="interview-page-back">
        <Link to="/app/hub">← Back to Hub</Link>
      </div>
    </div>
  );
}
