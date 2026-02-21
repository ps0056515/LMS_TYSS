import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Leaderboard.css';

const API = process.env.REACT_APP_API_URL || '/api';

function Leaderboard({ onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API}/leaderboard`).then((r) => {
      setData(r.data);
    }).catch((err) => {
      setError(err.response?.data?.error || err.message || 'Failed to load leaderboard');
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="leaderboard-overlay" onClick={onClose}>
      <div className="leaderboard-modal" onClick={(e) => e.stopPropagation()}>
        <h2>🏆 Leaderboard</h2>
        {loading && <div className="leaderboard-loading">Loading…</div>}
        {error && <div className="leaderboard-error">{error}</div>}
        {data && !loading && (
          <div className="leaderboard-content">
            <p className="leaderboard-subtitle">
              Ranked by completion, quiz scores, streak & projects
            </p>
            <ol className="leaderboard-list">
              {data.leaderboard.map((entry, i) => (
                <li key={entry.id} className="leaderboard-item">
                  <span className="leaderboard-rank">#{i + 1}</span>
                  <span className="leaderboard-name">{entry.name}</span>
                  <span className="leaderboard-stats">
                    <span title="Completion">{entry.completionPct}%</span>
                    {entry.avgQuizScore != null && (
                      <span title="Avg quiz">📝 {entry.avgQuizScore}</span>
                    )}
                    <span title="Streak">🔥 {entry.streak}</span>
                    {entry.projectCount > 0 && (
                      <span title="Projects">📂 {entry.projectCount}</span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
            {data.leaderboard.length === 0 && (
              <p className="leaderboard-empty">No learners yet. Start learning to climb the ranks!</p>
            )}
          </div>
        )}
        <button onClick={onClose} className="leaderboard-close">Close</button>
      </div>
    </div>
  );
}

export default Leaderboard;
