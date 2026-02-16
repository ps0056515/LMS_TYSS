import React, { useState, useEffect } from 'react';
import * as interviewService from '../services/interviewService';
import './InterviewPrep.css';

function InterviewPrep({ onClose }) {
  const [question, setQuestion] = useState(null);
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    interviewService.getCurrentQuestion().then((d) => {
      if (d?.question) {
        setQuestion(d.question);
        setIndex(d.index);
        setTotal(d.total);
        setStarted(true);
      }
    });
  }, []);

  const handleStart = async () => {
    const d = await interviewService.startInterview(5);
    setQuestion(d.questions?.[0] || null);
    setIndex(0);
    setTotal(d.total || 5);
    setStarted(true);
  };

  const handleNext = async () => {
    await interviewService.nextQuestion();
    const d = await interviewService.getCurrentQuestion();
    setQuestion(d?.question);
    setIndex(d?.index ?? 0);
  };

  const handleReset = async () => {
    await interviewService.resetInterview();
    setQuestion(null);
    setStarted(false);
  };

  if (!started) {
    return (
      <div className="interview-prep-overlay" onClick={onClose}>
        <div className="interview-prep-modal" onClick={(e) => e.stopPropagation()}>
          <h2>Interview Prep</h2>
          <p>Practice common Java Full Stack interview questions.</p>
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
