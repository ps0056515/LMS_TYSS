/**
 * AI Mock Interview Session — voice-over, camera, transcript, AI rating.
 * Interviewer speaks (TTS), candidate can use camera + voice (STT).
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { INTERVIEW_ROLES } from '../data/interviewRoles';
import { INTERVIEW_EXPERIENCE_LEVELS } from '../data/interviewExperience';
import * as interviewService from '../services/interviewService';
import speechService from '../services/speechService';
import './InterviewSessionPage.css';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function InterviewSessionPage() {
  const { roleId } = useParams();
  const [searchParams] = useSearchParams();
  const experienceLevel = searchParams.get('experience') || 'mid';
  const role = INTERVIEW_ROLES.find((r) => r.id === roleId);
  const expLabel = INTERVIEW_EXPERIENCE_LEVELS.find((e) => e.id === experienceLevel)?.label;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [videoStream, setVideoStream] = useState(null);
  const streamRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const [rating, setRating] = useState(null);
  const [ratingLoading, setRatingLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const transcriptEndRef = useRef(null);
  const videoRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const startCamera = useCallback(async () => {
    if (!cameraEnabled) return;
    try {
      streamRef.current?.getTracks?.().forEach((t) => t.stop());
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      setVideoStream(stream);
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      console.warn('Camera/mic access denied:', err);
      setCameraEnabled(false);
    }
  }, [cameraEnabled]);

  useEffect(() => {
    if (cameraEnabled) startCamera();
    return () => {
      streamRef.current?.getTracks?.().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, [cameraEnabled, startCamera]);

  useEffect(() => {
    if (videoRef.current && videoStream) {
      videoRef.current.srcObject = videoStream;
    }
  }, [videoStream]);

  const speak = useCallback((text) => {
    if (!voiceEnabled || !text?.trim()) return;
    speechService.stop();
    speechService.speak(text, { rate: 0.95 });
  }, [voiceEnabled]);

  const sendMessage = useCallback(async (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || loading || !role) return;

    const userMessage = { role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const history = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const { response } = await interviewService.sendInterviewMessage(roleId, trimmed, history, experienceLevel);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      speak(response);
    } catch (err) {
      console.error('Interview error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again or go back to select another role.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, role, roleId, messages, speak, experienceLevel]);

  const toggleListening = useCallback(() => {
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Try Chrome.');
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.onresult = (e) => {
      const last = e.results.length - 1;
      const transcript = e.results[last][0].transcript;
      if (transcript) setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  }, [isListening]);

  const recognitionRef = useRef(null);

  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (role && !hasStartedRef.current && messages.length === 0 && !loading) {
      hasStartedRef.current = true;
      sendMessage('start');
    }
  }, [role?.id]);

  const handleEndInterview = useCallback(async () => {
    if (messages.length < 2 || ratingLoading) return;
    setRatingLoading(true);
    speechService.stop();
    try {
      const transcript = messages.map((m) => ({ role: m.role, content: m.content }));
      const { rating: r } = await interviewService.getInterviewRating(roleId, transcript, experienceLevel);
      setRating(r);
    } catch (err) {
      console.error('Rating error:', err);
      setRating({ score: 0, maxScore: 10, strengths: [], improvements: [], summary: 'Could not generate rating.' });
    } finally {
      setRatingLoading(false);
    }
  }, [messages, roleId, ratingLoading]);

  if (!role) {
    return (
      <div className="interview-session-page">
        <p>Role not found.</p>
        <Link to="/app/interviews">← Back to interviews</Link>
      </div>
    );
  }

  return (
    <div className="interview-session-page">
      <header className="interview-session-header">
        <Link to={`/app/interviews/${roleId}`} className="interview-session-back">
          ← Change experience
        </Link>
        <div className="interview-session-role">
          <span className="interview-session-role-icon">{role.icon}</span>
          <div>
            <h1>{role.label} Interview</h1>
            <span className="interview-session-role-desc">
              {role.focus}
              {expLabel && (
                <span className="interview-session-experience-badge">· {expLabel}</span>
              )}
            </span>
          </div>
        </div>
        <div className="interview-session-controls">
          <label className="interview-session-toggle">
            <input
              type="checkbox"
              checked={voiceEnabled}
              onChange={(e) => setVoiceEnabled(e.target.checked)}
            />
            🔊 AI voice
          </label>
          <label className="interview-session-toggle">
            <input
              type="checkbox"
              checked={cameraEnabled}
              onChange={(e) => {
                setCameraEnabled(e.target.checked);
                if (!e.target.checked) streamRef.current?.getTracks?.().forEach((t) => t.stop());
              }}
            />
            📹 Camera
          </label>
          <button
            type="button"
            onClick={handleEndInterview}
            disabled={messages.length < 2 || ratingLoading}
            className="interview-session-end-btn"
          >
            {ratingLoading ? 'Rating…' : 'End & get rating'}
          </button>
        </div>
      </header>

      <div className="interview-session-main">
        <div className="interview-session-video-panel">
          <div className="interview-session-video-wrap">
            {cameraEnabled ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="interview-session-video"
              />
            ) : (
              <div className="interview-session-video-placeholder">
                Camera off
              </div>
            )}
            <span className="interview-session-you-badge">You</span>
          </div>
          <p className="interview-session-transcript-label">Live transcript</p>
          <div className="interview-session-transcript">
            {messages.map((m, i) => (
              <div key={i} className={`interview-session-transcript-line ${m.role}`}>
                <strong>{m.role === 'user' ? 'You' : 'Interviewer'}:</strong> {m.content}
              </div>
            ))}
            {loading && (
              <div className="interview-session-transcript-line assistant">
                <strong>Interviewer:</strong> <em>Thinking…</em>
              </div>
            )}
            <div ref={transcriptEndRef} />
          </div>
        </div>

        <div className="interview-session-chat">
          <div className="interview-session-messages">
            {messages.length === 0 && !loading && (
              <p className="interview-session-placeholder">Starting your interview…</p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`interview-session-msg interview-session-msg-${m.role}`}
              >
                <div className="interview-session-msg-bubble">
                  {m.role === 'assistant' && (
                    <span className="interview-session-msg-avatar">Interviewer</span>
                  )}
                  <div className="interview-session-msg-content">{m.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="interview-session-msg interview-session-msg-assistant">
                <div className="interview-session-msg-bubble">
                  <span className="interview-session-loading">Thinking…</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="interview-session-input-area">
            {SpeechRecognition && (
              <button
                type="button"
                onClick={toggleListening}
                className={`interview-session-mic ${isListening ? 'listening' : ''}`}
                title={isListening ? 'Stop listening' : 'Voice input'}
              >
                🎤
              </button>
            )}
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Type your answer or use the mic…"
              rows={2}
              disabled={loading}
              className="interview-session-input"
            />
            <button
              type="button"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="interview-session-send"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {rating && (
        <div className="interview-session-rating-overlay" onClick={() => setRating(null)}>
          <div
            className="interview-session-rating-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Your Interview Rating</h2>
            <div className="interview-session-rating-score">
              {rating.score}/{rating.maxScore ?? 10}
            </div>
            <p className="interview-session-rating-summary">{rating.summary}</p>
            {rating.strengths?.length > 0 && (
              <div>
                <strong>Strengths</strong>
                <ul>
                  {rating.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
            {rating.improvements?.length > 0 && (
              <div>
                <strong>Areas to improve</strong>
                <ul>
                  {rating.improvements.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>
            )}
            <button
              type="button"
              onClick={() => setRating(null)}
              className="interview-session-rating-close"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
