import React, { useState, useEffect, useRef, useCallback } from 'react';
import aiService from '../services/aiService';
import videoService from '../services/videoService';
import speechService from '../services/speechService';
import { useEditor } from '../context/EditorContext';
import './AITrainer.css';

const TYPING_DELAY_MS = 20;

function AITrainer({ currentDay, currentLesson, lessonData }) {
  const editor = useEditor();
  const code = editor?.code ?? '';
  const output = editor?.output ?? '';
  const error = editor?.error ?? null;
  const language = editor?.language ?? 'java';
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentExplanation, setCurrentExplanation] = useState('');
  const [fullExplanation, setFullExplanation] = useState('');
  const [avatarState, setAvatarState] = useState('idle');
  const [chatHistory, setChatHistory] = useState([]);
  const [userQuestion, setUserQuestion] = useState('');
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoLoading, setVideoLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatEndRef = useRef(null);
  const typingRef = useRef(null);

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  const loadLessonIntro = useCallback(async () => {
    if (!lessonData) return;
    setIsGenerating(true);
    setAvatarState('thinking');
    setCurrentExplanation('');
    setFullExplanation('');
    setVideoUrl(null);

    try {
      const introduction = await aiService.generateLessonIntro(currentDay, currentLesson, lessonData);
      setFullExplanation(introduction);

      // Typewriter effect
      let idx = 0;
      const len = introduction.length;

      const typeNext = () => {
        if (idx < len) {
          setCurrentExplanation(introduction.slice(0, idx + 1));
          idx++;
          typingRef.current = setTimeout(typeNext, TYPING_DELAY_MS);
        } else {
          setAvatarState('idle');
        }
      };
      typeNext();
    } catch (err) {
      setFullExplanation('Welcome to this lesson! Let\'s learn something great today. 😊');
      setCurrentExplanation('Welcome to this lesson! Let\'s learn something great today. 😊');
      setAvatarState('idle');
    } finally {
      setIsGenerating(false);
    }
  }, [currentDay, currentLesson, lessonData]);

  useEffect(() => {
    loadLessonIntro();
    setChatHistory([]);
    return () => {
      if (typingRef.current) clearTimeout(typingRef.current);
    };
  }, [loadLessonIntro]);

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleAskQuestion = async () => {
    if (!userQuestion.trim()) return;

    const question = userQuestion.trim();
    setUserQuestion('');
    setChatHistory((h) => [...h, { role: 'user', content: question }]);
    setAvatarState('thinking');

    try {
      const lessonContext = lessonData ? `${lessonData.title}: ${lessonData.description}` : '';
      const response = await aiService.chat(
        question,
        chatHistory.map((m) => ({ role: m.role, content: m.content })),
        currentDay,
        currentLesson,
        lessonContext
      );

      setChatHistory((h) => [...h, { role: 'assistant', content: response.response }]);
      setAvatarState('idle');
    } catch (err) {
      setChatHistory((h) => [
        ...h,
        { role: 'assistant', content: 'Sorry, I had trouble responding. Please try again.' }
      ]);
      setAvatarState('idle');
    }
  };

  const regenerateIntro = () => {
    loadLessonIntro();
  };

  const clearChat = () => setChatHistory([]);

  const toggleSpeech = () => {
    const text = currentExplanation || fullExplanation;
    if (!text) return;

    if (speechService.isSpeaking()) {
      speechService.stop();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speechService.speak(text, {
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false)
      });
    }
  };

  const runAiAction = async (label, fn) => {
    setChatHistory((h) => [...h, { role: 'user', content: label }]);
    setAvatarState('thinking');
    try {
      const response = await fn();
      setChatHistory((h) => [...h, { role: 'assistant', content: response }]);
    } catch (err) {
      setChatHistory((h) => [
        ...h,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }
      ]);
    } finally {
      setAvatarState('idle');
    }
  };

  const handleExplain = () => {
    if (!code.trim()) {
      setChatHistory((h) => [...h, { role: 'user', content: 'Explain my code' }, { role: 'assistant', content: 'Write some code in the editor first, then ask me to explain it.' }]);
      return;
    }
    runAiAction('Explain my code', () => aiService.explainCode(code, language));
  };

  const handleDebug = () => {
    if (!code.trim() || !error) {
      setChatHistory((h) => [...h, { role: 'user', content: 'Debug my code' }, { role: 'assistant', content: 'Run your code first to see any errors, then click Debug to get help fixing them.' }]);
      return;
    }
    runAiAction('Debug my code', () => aiService.getDebugHelp(code, output || error, language));
  };

  const handleAiHint = () => {
    const exerciseText = lessonData?.exercise || lessonData?.exerciseDetail?.text || '';
    if (!exerciseText) {
      setChatHistory((h) => [...h, { role: 'user', content: 'Get a hint' }, { role: 'assistant', content: 'This lesson doesn\'t have an exercise. Try asking me a question about the content!' }]);
      return;
    }
    runAiAction('Give me a hint', () =>
      aiService.getExerciseHint(exerciseText, [], code, lessonData?.title, 'hint')
    );
  };

  const handleAiReview = () => {
    const exerciseText = lessonData?.exercise || lessonData?.exerciseDetail?.text || '';
    if (!exerciseText || !code.trim()) {
      setChatHistory((h) => [...h, { role: 'user', content: 'Review my code' }, { role: 'assistant', content: 'Complete the exercise in the editor, then I can review your solution.' }]);
      return;
    }
    const requirements = lessonData?.keyPoints || [];
    const solutionCode = lessonData?.exerciseDetail?.solutionCode || '';
    runAiAction('Review my code', () =>
      aiService.getExerciseFeedback(code, exerciseText, requirements, solutionCode)
    );
  };

  const generateVideo = async () => {
    const script = fullExplanation || currentExplanation || lessonData?.description || 'Welcome!';
    setVideoLoading(true);
    setVideoUrl(null);

    try {
      const talkId = await videoService.generateLessonVideo(
        currentDay,
        currentLesson,
        lessonData,
        script
      );
      const url = await videoService.waitForVideo(talkId);
      setVideoUrl(url);
    } catch (err) {
      console.error('Video error:', err);
    } finally {
      setVideoLoading(false);
    }
  };

  if (!lessonData) {
    return (
      <div className="ai-trainer ai-trainer-placeholder">
        <p>Select a lesson to see your AI assistant.</p>
      </div>
    );
  }

  return (
    <div className="ai-trainer">
      <div className="ai-trainer-media">
        {videoUrl ? (
          <div className="video-container">
            <video src={videoUrl} controls autoPlay muted playsInline />
          </div>
        ) : (
          <div className={`ai-avatar ${avatarState}`}>
            <div className="avatar-circle">🤖</div>
            <div className="avatar-status">{avatarState}</div>
            {videoLoading && (
              <div className="video-loading">
                <div className="spinner" />
                <span>Generating video...</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="lesson-header">
        <h3>{lessonData.title}</h3>
        <span>⏱️ {lessonData.duration}</span>
      </div>

      <div className="explanation-text">
        {isGenerating && !currentExplanation ? (
          <div className="spinner" />
        ) : (
          currentExplanation
        )}
      </div>

      {lessonData.keyPoints && lessonData.keyPoints.length > 0 && (
        <ul className="key-points-list">
          {lessonData.keyPoints.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}

      <div className="ai-chat">
        <div className="chat-history">
          {chatHistory.map((msg, i) => (
            <div key={i} className={`chat-message ${msg.role}`}>
              <div className="chat-avatar">{msg.role === 'user' ? '👤' : '🤖'}</div>
              <div className="chat-content">{msg.content}</div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="chat-input">
          <input
            placeholder="Ask me anything..."
            value={userQuestion}
            onChange={(e) => setUserQuestion(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
          />
          <button onClick={handleAskQuestion}>Ask AI</button>
        </div>
      </div>

      <div className="code-help-section">
        <details className="code-help-details">
          <summary>Need help with your code?</summary>
          <div className="code-help-buttons">
            <button onClick={handleExplain} title="Explain what your code does">🤖 Explain</button>
            <button onClick={handleDebug} title="Get help fixing errors">🔧 Debug</button>
            {lessonData?.exercise && (
              <>
                <button onClick={handleAiHint} title="Get a hint for the exercise">💡 Hint</button>
                <button onClick={handleAiReview} title="Get feedback on your solution">📋 Review</button>
              </>
            )}
          </div>
        </details>
      </div>

      <div className="quick-actions">
        <button onClick={regenerateIntro} disabled={isGenerating}>
          🔄 Regenerate
        </button>
        <button onClick={clearChat}>🗑️ Clear Chat</button>
        <button onClick={toggleSpeech}>{isSpeaking ? '⏹️ Stop' : '🔊 Read Aloud'}</button>
        <button onClick={generateVideo} disabled={videoLoading}>
          🎬 Generate Video
        </button>
      </div>
    </div>
  );
}

export default AITrainer;
