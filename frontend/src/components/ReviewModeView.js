/**
 * Review mode: Spaced repetition - key points + quiz focused.
 */
import React, { useState, useMemo } from 'react';
import './ReviewModeView.css';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function ReviewModeView({ lessonData, currentDay, currentLesson, onMarkComplete }) {
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(null);

  const quizPool = useMemo(() => lessonData?.quiz || [], [lessonData?.quiz]);
  const drawnQuiz = useMemo(() => {
    if (quizPool.length < 2) return quizPool;
    return shuffleArray(quizPool).slice(0, Math.min(5, quizPool.length));
  }, [quizPool, currentDay, currentLesson]);

  const handleQuizSubmit = () => {
    let correct = 0;
    drawnQuiz.forEach((q, i) => {
      if (quizAnswers[i] === q.correct) correct++;
    });
    const score = drawnQuiz.length > 0 ? Math.round((correct / drawnQuiz.length) * 100) : 0;
    setQuizScore(score);
    setQuizSubmitted(true);
    onMarkComplete?.(currentDay, currentLesson, { quizScore: score });
  };

  if (!lessonData) return null;

  return (
    <div className="review-mode-view">
      <h2>📝 Review: {lessonData.title}</h2>

      {lessonData.keyPoints?.length > 0 && (
        <section className="review-key-points">
          <h3>Key Points to Remember</h3>
          <ul>
            {lessonData.keyPoints.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>
      )}

      {lessonData.summary && (
        <section className="review-summary">
          <h3>Summary</h3>
          <p>{lessonData.summary}</p>
        </section>
      )}

      {drawnQuiz.length > 0 && (
        <section className="review-quiz">
          <h3>Quick Quiz</h3>
          {!quizSubmitted ? (
            <>
              <div className="review-quiz-questions">
                {drawnQuiz.map((q, i) => (
                  <div key={i} className="review-quiz-item">
                    <p className="review-quiz-q">{q.q || q.question}</p>
                    <div className="review-quiz-options">
                      {(q.options || []).map((opt, j) => (
                        <label key={j} className="review-quiz-option">
                          <input
                            type="radio"
                            name={`quiz-${i}`}
                            checked={quizAnswers[i] === j}
                            onChange={() => setQuizAnswers((a) => ({ ...a, [i]: j }))}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="review-quiz-submit" onClick={handleQuizSubmit}>
                Submit Quiz
              </button>
            </>
          ) : (
            <div className="review-quiz-result">
              <p className="review-quiz-score">You scored {quizScore}%</p>
              {quizScore >= 70 ? (
                <p className="review-quiz-pass">✓ Well done! You’ve reinforced this material.</p>
              ) : (
                <p className="review-quiz-retry">Review the key points above and try again later.</p>
              )}
            </div>
          )}
        </section>
      )}

      {!lessonData.keyPoints?.length && !lessonData.summary && drawnQuiz.length === 0 && (
        <p className="review-mode-empty">No review content for this lesson. Switch to Learn mode for full content.</p>
      )}
    </div>
  );
}

export default ReviewModeView;
