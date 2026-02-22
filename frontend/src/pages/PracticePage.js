/**
 * Practice hub — Review & Timed modes, domain filter, attempt history.
 */
import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { getPracticeSets, getPracticeQuestions, saveAttempt, getAttemptHistory } from '../services/practiceService';
import './PracticePage.css';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function PracticeSession({ track, onBack, mode, domain }) {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState({});
  const answersRef = useRef({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(null);
  const timedMode = mode === 'timed';

  answersRef.current = answers;

  useEffect(() => {
    getPracticeQuestions(track, timedMode ? 15 : 10, domain || undefined, true).then((q) => {
      setQuestions(q || []);
      setIndex(0);
      setRevealed(false);
      setAnswers({});
      answersRef.current = {};
      setTimeLeft(timedMode ? 600 : null);
      setLoading(false);
    });
  }, [track, mode, domain]);

  useEffect(() => {
    if (!timedMode || timeLeft === null || timeLeft <= 0 || finished) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const ans = answersRef.current;
          const domainCorrect = {};
          let correct = 0;
          questions.forEach((q, i) => {
            const ok = ans[i] === q.correct;
            if (ok) correct++;
            const d = q.domain || q.track;
            if (d) {
              if (!domainCorrect[d]) domainCorrect[d] = { c: 0, t: 0 };
              domainCorrect[d].t++;
              if (ok) domainCorrect[d].c++;
            }
          });
          const domainScores = {};
          Object.entries(domainCorrect).forEach(([d, v]) => {
            domainScores[d] = v.t ? Math.round((v.c / v.t) * 100) : 0;
          });
          setScore({
            correct,
            total: questions.length,
            pct: questions.length ? Math.round((correct / questions.length) * 100) : 0,
            domainScores
          });
          setFinished(true);
          if (user) {
            saveAttempt({
              track,
              mode: 'timed',
              correct,
              total: questions.length,
              score_pct: questions.length ? (correct / questions.length) * 100 : 0,
              domain_scores: domainScores
            }).catch(() => {});
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [timedMode, finished, questions, track, user]);

  const computeScore = () => {
    const ans = answersRef.current;
    const domainCorrect = {};
    let correct = 0;
    questions.forEach((q, i) => {
      const ok = ans[i] === q.correct;
      if (ok) correct++;
      const d = q.domain || q.track;
      if (d) {
        if (!domainCorrect[d]) domainCorrect[d] = { c: 0, t: 0 };
        domainCorrect[d].t++;
        if (ok) domainCorrect[d].c++;
      }
    });
    const domainScores = {};
    Object.entries(domainCorrect).forEach(([d, v]) => {
      domainScores[d] = v.t ? Math.round((v.c / v.t) * 100) : 0;
    });
    const sc = {
      correct,
      total: questions.length,
      pct: questions.length ? Math.round((correct / questions.length) * 100) : 0,
      domainScores
    };
    setScore(sc);
    if (user) {
      saveAttempt({
        track,
        mode: 'timed',
        correct,
        total: questions.length,
        score_pct: sc.pct,
        domain_scores: domainScores
      }).catch(() => {});
    }
  };

  if (loading) return <div className="practice-loading">Loading questions...</div>;

  if (questions.length === 0) {
    return (
      <div className="practice-session">
        <p>No questions available for this track.</p>
        <button onClick={onBack}>Back</button>
      </div>
    );
  }

  const q = questions[index];
  const isLast = index >= questions.length - 1;
  const selected = answers[index];

  const handleNext = () => {
    if (timedMode) {
      if (isLast) {
        setFinished(true);
        computeScore();
      } else {
        setIndex((i) => i + 1);
        setRevealed(false);
      }
    } else {
      if (isLast) onBack?.();
      else {
        setIndex((i) => i + 1);
        setRevealed(false);
      }
    }
  };

  const selectOption = (i) => {
    if (timedMode) setAnswers((a) => ({ ...a, [index]: i }));
  };

  if (finished && score) {
    const weakDomains = score.domainScores ? Object.entries(score.domainScores).filter(([, p]) => p < 70) : [];
    return (
      <div className="practice-session">
        <div className="practice-score-card">
          <h2>Timed Mode Complete</h2>
          <p className="practice-score-pct">{score.pct}%</p>
          <p>{score.correct} / {score.total} correct</p>
          {score.domainScores && Object.keys(score.domainScores).length > 0 && (
            <div className="practice-topic-breakdown">
              <h4>Topic breakdown</h4>
              {Object.entries(score.domainScores).map(([d, p]) => (
                <div key={d} className={`practice-domain-row ${p < 70 ? 'weak' : ''}`}>
                  <span>{d}</span>
                  <span>{p}%</span>
                </div>
              ))}
              {weakDomains.length > 0 && (
                <p className="practice-weak-hint">Review: {weakDomains.map(([d]) => d).join(', ')}</p>
              )}
            </div>
          )}
          <button onClick={onBack} className="practice-next-btn">Back to Practice</button>
        </div>
      </div>
    );
  }

  return (
    <div className="practice-session">
      <div className="practice-session-header">
        <button onClick={onBack} className="practice-back">← Back</button>
        <span className="practice-track-badge">{track}</span>
        <span>Question {index + 1} of {questions.length}</span>
        {timedMode && timeLeft !== null && (
          <span className={`practice-timer ${timeLeft < 60 ? 'low' : ''}`}>{formatTime(timeLeft)}</span>
        )}
      </div>

      <div className="practice-card">
        <p className="practice-question">{q.q}</p>

        {q.options && (
          <div className="practice-options">
            {q.options.map((opt, i) => (
              <div
                key={i}
                className={`practice-option ${revealed && i === q.correct ? 'correct' : ''} ${timedMode && selected === i ? 'selected' : ''}`}
                onClick={timedMode ? () => selectOption(i) : undefined}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </div>
            ))}
          </div>
        )}

        {!timedMode && (
          <>
            {!revealed ? (
              <button onClick={() => setRevealed(true)} className="practice-reveal-btn">
                Reveal Answer
              </button>
            ) : (
              <div className="practice-answer-block">
                <p><strong>Answer:</strong> {q.answer || (q.options?.[q.correct])}</p>
                {q.explanation && <p><strong>Tip:</strong> {q.explanation}</p>}
                {q.cheatsheetId && (
                  <Link to={`/cheatsheets/${q.cheatsheetId}`} className="practice-cheatsheet-link">
                    📋 View cheat sheet
                  </Link>
                )}
              </div>
            )}
          </>
        )}

        <div className="practice-nav">
          <button onClick={handleNext} className="practice-next-btn">
            {timedMode ? (isLast ? 'Submit' : 'Next →') : (isLast ? 'Finish' : 'Next →')}
          </button>
        </div>
      </div>
    </div>
  );
}

function PracticePage() {
  const { trackId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [sets, setSets] = useState([]);
  const [history, setHistory] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    getPracticeSets().then(setSets);
    if (user) getAttemptHistory().then((d) => setHistory(d)).catch(() => {});
  }, [user]);

  if (trackId) {
    const mode = searchParams.get('mode') || 'review';
    const domain = searchParams.get('domain') || '';
    const set = sets.find((s) => s.track === decodeURIComponent(trackId));
    return (
      <div className="practice-page">
        <main className="practice-main">
          <div className="practice-session-mode-bar">
            <Link
              to={`/practice/${trackId}${domain ? `?domain=${encodeURIComponent(domain)}` : ''}`}
              className={mode === 'review' ? 'active' : ''}
            >
              Review
            </Link>
            <Link
              to={`/practice/${trackId}?mode=timed${domain ? `&domain=${encodeURIComponent(domain)}` : ''}`}
              className={mode === 'timed' ? 'active' : ''}
            >
              Timed (10 min)
            </Link>
            {set?.domains?.length > 0 && (
              <select
                className="practice-domain-select"
                value={domain}
                onChange={(e) => {
                  const d = e.target.value;
                  navigate(`/practice/${trackId}?mode=${mode}${d ? `&domain=${encodeURIComponent(d)}` : ''}`);
                }}
              >
                <option value="">All domains</option>
                {set.domains.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            )}
          </div>
          <PracticeSession
            track={decodeURIComponent(trackId)}
            onBack={() => navigate('/practice')}
            mode={mode}
            domain={domain || undefined}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const totalQuestions = sets.reduce((s, x) => s + (x.count || 0), 0);
  const sidebar = (
    <>
      <div className="sidebar-block">
        <h3>Quick links</h3>
        <ul>
          <li><Link to="/coding">Coding Problems</Link></li>
          <li><Link to="/system-design">System Design</Link></li>
          <li><Link to="/behavioral">Behavioral Prep</Link></li>
          <li><Link to="/flashcards">Flashcards</Link></li>
        </ul>
      </div>
      <div className="sidebar-block">
        <h3>Tips</h3>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Use <strong>Review</strong> to see answers as you go. Use <strong>Timed (10 min)</strong> to simulate the real exam.
        </p>
      </div>
    </>
  );

  return (
    <PageLayout maxWidth="wide" withSidebar sidebar={sidebar}>
        <PageHero
          icon="✍️"
          title="Practice Exams"
          description="Review or Timed mode. Build exam confidence with track-specific MCQs and detailed explanations."
          stats={[
            { label: 'Tracks', value: sets.length },
            { label: 'Questions', value: totalQuestions },
            { label: 'Modes', value: '2' }
          ]}
        />
        <div className="practice-sets practice-sets-enhanced">
          {sets.map((s, i) => (
            <Link
              key={s.track}
              to={`/practice/${encodeURIComponent(s.track)}`}
              className="practice-set-card practice-set-card-enhanced"
              style={{ '--card-accent': `hsl(${(i * 47) % 360}, 60%, 45%)` }}
            >
              <div className="practice-card-thumb" />
              <div className="practice-card-body">
                <h3>{s.track}</h3>
                <span className="practice-card-meta">{s.count} questions</span>
                <span className="practice-set-cta">Start →</span>
              </div>
            </Link>
          ))}
        </div>

        {user && history?.attempts?.length > 0 && (
          <section className="practice-history">
            <h2>Recent attempts</h2>
            <ul>
              {history.attempts.slice(0, 8).map((a) => (
                <li key={a.id}>
                  {a.track} — {a.mode} — {a.correct}/{a.total} ({Math.round(a.score_pct)}%)
                </li>
              ))}
            </ul>
            {history.weakAreas?.length > 0 && (
              <p className="practice-weak-areas">Focus on: {history.weakAreas.map((w) => w.domain).join(', ')}</p>
            )}
          </section>
        )}

        <section className="practice-cta">
        <p>Need interview-style open-ended practice?</p>
        <Link to="/app">Sign in and use Interview Prep</Link>
      </section>
    </PageLayout>
  );
}

export default PracticePage;
