import React, { useState, useEffect } from 'react';
import * as interviewService from '../services/interviewService';
import './InterviewPrep.css';

function InterviewPrep({ onClose }) {
  const [question, setQuestion] = useState(null);
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(0);
  const [started, setStarted] = useState(false);
  const [reviewMode, setReviewMode] = useState(true);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    interviewService.getCurrentQuestion().then((d) => {
      if (d?.question) {
        setQuestion(d.question);
        setIndex(d.index);
        setTotal(d.total);
        setStarted(true);
        setRevealed(false);
      }
    });
  }, []);

  const handleStart = async () => {
    const d = await interviewService.startInterview(5);
    setQuestion(d.questions?.[0] || null);
    setIndex(0);
    setTotal(d.total || 5);
    setStarted(true);
    setRevealed(false);
  };

  const handleNext = async () => {
    setRevealed(false);
    await interviewService.nextQuestion();
    const d = await interviewService.getCurrentQuestion();
    setQuestion(d?.question);
    setIndex(d?.index ?? 0);
  };

  const handleReset = async () => {
    await interviewService.resetInterview();
    setQuestion(null);
    setStarted(false);
    setRevealed(false);
  };

  if (!started) {
    return (
      <div className="interview-prep-overlay" onClick={onClose}>
        <div className="interview-prep-modal" onClick={(e) => e.stopPropagation()}>
          <h2>Interview Prep</h2>
          <p>Practice common Java Full Stack interview questions.</p>
          <label className="interview-review-toggle">
            <input type="checkbox" checked={reviewMode} onChange={(e) => setReviewMode(e.target.checked)} />
            Review Mode (show answer before next)
          </label>
          <button onClick={handleStart} className="interview-start-btn">Start Session</button>
          <button onClick={onClose} className="interview-close-btn">Close</button>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="interview-prep-overlay" onClick={onClose}>
        <div className="interview-prep-modal" onClick={(e) => e.stopPropagation()}>
          <p>Session complete!</p>
          <button onClick={handleReset}>Start New Session</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="interview-prep-overlay" onClick={onClose}>
      <div className="interview-prep-modal" onClick={(e) => e.stopPropagation()}>
        <div className="interview-header">
          <span>Question {index + 1} of {total}</span>
          <span className="interview-difficulty">{question.difficulty}</span>
        </div>
        <p className="interview-question">{question.question}</p>
        {question.topic && <span className="interview-topic">Topic: {question.topic}</span>}

        {reviewMode && (question.answer || question.explanation) ? (
          <>
            {!revealed ? (
              <button onClick={() => setRevealed(true)} className="interview-reveal-btn">Reveal Answer</button>
            ) : (
              <div className="interview-answer-block">
                {question.answer && <p className="interview-answer"><strong>Answer:</strong> {question.answer}</p>}
                {question.explanation && <p className="interview-explanation"><strong>Tip:</strong> {question.explanation}</p>}
              </div>
            )}
          </>
        ) : null}

        <div className="interview-nav">
          <button onClick={handleNext}>Next</button>
          <button onClick={handleReset}>New Session</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default InterviewPrep;
