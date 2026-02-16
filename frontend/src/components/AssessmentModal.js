import React, { useState, useEffect } from 'react';
import { getAssessmentQuestions, submitAssessment, getAssessmentResult } from '../services/assessmentService';
import './AssessmentModal.css';

function AssessmentModal({ onComplete, onSkip }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState('loading');
  const [result, setResult] = useState(null);

  useEffect(() => {
    getAssessmentResult().then((r) => {
      if (r?.hasResult) {
        setResult(r);
        setStep('result');
      } else {
        getAssessmentQuestions().then((q) => {
          setQuestions(q || []);
          setStep('quiz');
        });
      }
    });
  }, []);

  const handleSubmit = async () => {
    const ans = questions.map((_, i) => answers[i] ?? -1);
    const r = await submitAssessment(ans);
    setResult(r);
    setStep('result');
    onComplete?.(r.recommendedStartDay, r.recommendedSkillPath);
  };

  if (step === 'loading') return <div className="assessment-modal"><p>Loading...</p></div>;

  if (step === 'result' && result) {
    const skillPath = result.recommendedSkillPath || 'Java Full Stack';
    return (
      <div className="assessment-modal-overlay">
        <div className="assessment-modal assessment-result">
          <span className="assessment-emoji">✨</span>
          <h2>Your learning path is ready</h2>
          <p className="assessment-recommendation">{result.message}</p>
          {skillPath && (
            <p className="assessment-skill-path">📚 Recommended path: <strong>{skillPath}</strong></p>
          )}
          <button onClick={() => onComplete?.(result.recommendedStartDay, skillPath)} className="assessment-btn">
            Start at Day {result.recommendedStartDay}
          </button>
          <button onClick={() => onSkip?.()} className="assessment-skip">Browse all content</button>
        </div>
      </div>
    );
  }

  if (step === 'quiz' && questions.length > 0) {
    return (
      <div className="assessment-modal-overlay">
        <div className="assessment-modal">
          <div className="assessment-hero">
            <span className="assessment-emoji">🎯</span>
            <h2>Find your starting point</h2>
            <p>Answer 9 quick questions so we can recommend your skill path and where to begin. Takes ~2 minutes.</p>
          </div>
          <div className="assessment-questions">
            {questions.map((q, i) => (
              <div key={q.id} className="assessment-q">
                <p>{i + 1}. {q.q}</p>
                <div className="assessment-options">
                  {q.options.map((opt, j) => (
                    <label key={j}>
                      <input type="radio" name={`q${i}`} checked={answers[i] === j} onChange={() => setAnswers((a) => ({ ...a, [i]: j }))} />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="assessment-progress-dots">
            {questions.map((_, i) => (
              <span key={i} className={answers[i] != null ? 'filled' : ''} />
            ))}
          </div>
          <div className="assessment-actions">
            <button onClick={handleSubmit} className="assessment-btn" disabled={Object.keys(answers).length < questions.length}>
              Get my recommendation
            </button>
            <button onClick={() => onSkip?.()} className="assessment-skip">Skip for now</button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default AssessmentModal;
