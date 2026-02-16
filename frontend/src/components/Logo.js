import React from 'react';
import './Logo.css';

function Logo({ size = 'medium', showText = true }) {
  return (
    <div className={`logo logo-${size}`}>
      <span className="logo-icon">⚒️</span>
      {showText && <span className="logo-text">SkillForge</span>}
    </div>
  );
}

export default Logo;
