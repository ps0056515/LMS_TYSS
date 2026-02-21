/**
 * Study sprints — "Focus for 25 min" with optional accountability.
 */
import React, { useState, useEffect } from 'react';
import './StudySprintModal.css';

const POMODORO_MINUTES = 25;

export default function StudySprintModal({ onClose }) {
  const [minutes, setMinutes] = useState(POMODORO_MINUTES);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (seconds > 0) setSeconds((s) => s - 1);
      else if (minutes > 0) {
        setMinutes((m) => m - 1);
        setSeconds(59);
      } else {
        setRunning(false);
        if (typeof window !== 'undefined' && window.Notification?.permission === 'granted') {
          new Notification('SkillForge', { body: 'Sprint complete! Time for a break.' });
        }
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running, minutes, seconds]);

  return (
    <div className="sprint-overlay" onClick={onClose}>
      <div className="sprint-modal" onClick={(e) => e.stopPropagation()}>
        <h2>🍅 Study Sprint</h2>
        <p className="sprint-desc">Focus for {POMODORO_MINUTES} minutes. No distractions.</p>
        <div className="sprint-timer">
          <span>{String(minutes).padStart(2, '0')}</span>:<span>{String(seconds).padStart(2, '0')}</span>
        </div>
        <div className="sprint-actions">
          <button type="button" onClick={() => setRunning(!running)} className="sprint-btn">
            {running ? 'Pause' : 'Start'}
          </button>
          <button type="button" onClick={() => { setMinutes(POMODORO_MINUTES); setSeconds(0); setRunning(false); }} className="sprint-btn secondary">
            Reset
          </button>
        </div>
        <p className="sprint-hint">Tip: Close other tabs. You got this!</p>
        <button type="button" onClick={onClose} className="sprint-close">Close</button>
      </div>
    </div>
  );
}
