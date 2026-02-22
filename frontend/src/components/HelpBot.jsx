/**
 * Help Bot — platform assistant. RAG from internal data only.
 * UI: floating bubble + chat panel. Accessible from bubble or nav "Ask".
 */
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { sendAssistMessage } from '../services/assistService';
import './HelpBot.css';

const GREETING = 'Hi! I\'m the SkillForge help assistant. Ask me about tracks, paths, practice, employer tools, or how to get started.';

function HelpBot({ onClose }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: GREETING }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const history = [...messages, { role: 'user', content: text }];
      const conv = history.map((m) => ({ role: m.role, content: m.content }));
      const { response } = await sendAssistMessage(text, conv.slice(0, -1));
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Request failed. Make sure the backend is running and ANTHROPIC_API_KEY is set.';
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Sorry, I couldn't get a response: ${msg}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div className="help-bot-overlay" onClick={onClose} aria-hidden="true" />
      <div className="help-bot-panel">
        <div className="help-bot-header">
          <div className="help-bot-header-title">
            <span className="help-bot-header-icon">💬</span>
            Help assistant
          </div>
          <p className="help-bot-header-sub">Guided by platform content only</p>
          <button
            type="button"
            className="help-bot-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="help-bot-messages">
          {messages.map((m, i) => (
            <div key={i} className={`help-bot-msg help-bot-msg-${m.role}`}>
              {m.role === 'assistant' && <span className="help-bot-msg-avatar">🤖</span>}
              <div className="help-bot-msg-content">
                <HelpBotMessage content={m.content} />
              </div>
            </div>
          ))}
          {loading && (
            <div className="help-bot-msg help-bot-msg-assistant">
              <span className="help-bot-msg-avatar">🤖</span>
              <div className="help-bot-msg-content help-bot-typing">Thinking…</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="help-bot-input-wrap">
          <input
            ref={inputRef}
            type="text"
            className="help-bot-input"
            placeholder="Ask about tracks, paths, practice, employer..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            type="button"
            className="help-bot-send"
            onClick={handleSend}
            disabled={!input.trim() || loading}
            aria-label="Send"
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}

/** Render message; paths like /app/hub become clickable links */
function HelpBotMessage({ content }) {
  if (!content) return null;
  const pathRegex = /(\/(?:app\/hub|paths|employer|opportunities|trainer|help|practice|labs|cheatsheets|app\/interviews)(?:\?[^\s)]*)?)/g;
  const parts = [];
  let last = 0;
  let m;
  while ((m = pathRegex.exec(content)) !== null) {
    parts.push({ t: 'text', v: content.slice(last, m.index) });
    parts.push({ t: 'link', v: m[1] });
    last = m.index + m[1].length;
  }
  parts.push({ t: 'text', v: content.slice(last) });
  return (
    <>
      {parts.map((p, i) =>
        p.t === 'link' ? (
          <Link key={i} to={p.v} className="help-bot-inline-link">{p.v}</Link>
        ) : (
          <span key={i}>{p.v}</span>
        )
      )}
    </>
  );
}

/** Floating bubble — always visible when HelpBot can be opened */
export function HelpBotBubble({ onClick }) {
  return (
    <button
      type="button"
      className="help-bot-bubble"
      onClick={onClick}
      aria-label="Open help assistant"
    >
      <span className="help-bot-bubble-icon">💬</span>
    </button>
  );
}

export default HelpBot;
