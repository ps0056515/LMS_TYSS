/**
 * Employer / L&D Dashboard — placeholder.
 * For teams: assign tracks, view skills gaps, analytics.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './EmployerDashboard.css';

export default function EmployerDashboard() {
  return (
    <div className="employer-dashboard">
      <header className="employer-header">
        <Link to="/app/hub" className="employer-back">← Back to SkillForge</Link>
        <h1>🏢 L&D Dashboard</h1>
      </header>
      <main className="employer-main">
        <div className="employer-placeholder">
          <h2>Coming soon</h2>
          <p>
            Team analytics, skills gaps, and track assignments.
            Assign tracks to your team, track completion, and identify learning needs.
          </p>
          <ul>
            <li>Assign learning tracks to team members</li>
            <li>View team progress and completion rates</li>
            <li>Skills gap analysis</li>
            <li>Certification paths</li>
            <li>Enterprise SSO integration</li>
          </ul>
          <p className="employer-contact">Contact your administrator for early access.</p>
        </div>
      </main>
    </div>
  );
}
