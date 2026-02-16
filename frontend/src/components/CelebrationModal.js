import React, { useEffect } from 'react';
import './CelebrationModal.css';

function CelebrationModal({ onClose, title = 'Lesson complete!', subtext, delay = 1800 }) {
  useEffect(() => {
    const t = setTimeout(onClose, delay);
    return () => clearTimeout(t);
  }, [onClose, delay]);

  return (
    <div className="celebration-overlay" onClick={onClose}>
      <div className="celebration-modal" onClick={(e) => e.stopPropagation()}>
        <div className="celebration-confetti" aria-hidden />
        <div className="celebration-content">
          <span className="celebration-emoji">🎉</span>
          <h3>{title}</h3>
          {subtext && <p>{subtext}</p>}
        </div>
      </div>
    </div>
  );
}

export default CelebrationModal;
