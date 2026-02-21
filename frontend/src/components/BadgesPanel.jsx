/**
 * Job-ready badges — earned when completing a track.
 */
import React from 'react';
import './BadgesPanel.css';

const ROLE_BADGES = {
  'Frontend Technologies': { role: 'Frontend Developer', icon: '⚛️' },
  'Java Full Stack': { role: 'Full-Stack Developer', icon: '☕' },
  'Python Full Stack': { role: 'Python Developer', icon: '🐍' },
  'DevOps': { role: 'DevOps Engineer', icon: '🔧' },
  'Deep Dive into Modern Web Development': { role: 'Web Developer', icon: '🌐' }
};

export default function BadgesPanel({ completedTracks = [], onClose }) {
  return (
    <div className="badges-overlay" onClick={onClose}>
      <div className="badges-modal" onClick={(e) => e.stopPropagation()}>
        <div className="badges-header">
          <h2>🏆 Job-Ready Badges</h2>
          <button type="button" onClick={onClose} className="badges-close">×</button>
        </div>
        <div className="badges-grid">
          {Object.entries(ROLE_BADGES).map(([track, { role, icon }]) => {
            const earned = completedTracks.includes(track);
            return (
              <div key={track} className={`badge-card ${earned ? 'earned' : 'locked'}`}>
                <span className="badge-icon">{icon}</span>
                <span className="badge-role">{role}</span>
                <span className="badge-track">{track}</span>
                <span className="badge-status">{earned ? '✓ Earned' : 'Complete track to earn'}</span>
              </div>
            );
          })}
        </div>
        <p className="badges-hint">Complete a learning track to unlock its badge.</p>
      </div>
    </div>
  );
}
