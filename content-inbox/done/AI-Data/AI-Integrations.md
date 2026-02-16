# Day 4: AI - Data - AI Integrations

## Lesson: Integrating AI into Applications

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Integrate AI APIs: REST calls, streaming, rate limits, retries, and fallbacks.

---

**Key points:**
- Make REST calls to chat/completion APIs
- Use streaming (SSE) for better UX
- Handle rate limits with exponential backoff
- Implement fallbacks for degraded service
- Set timeouts and retries

---

**Summary:**  
AI integration needs robustness: streaming, retries, fallbacks. Don't block the UI.

---

**Pitfalls to avoid:**
- No timeout—hangs on slow API
- Blocking UI during streaming
- No retry logic

---

**Code example:**
```javascript
const stream = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message }),
  headers: { 'Content-Type': 'application/json' }
});
const reader = stream.body.getReader();
```

---

**Exercise:**  
Build a chat UI with streaming AI responses. Add error handling and a loading state.

---

**Resources (optional):**
- https://platform.openai.com/docs/api-reference
- https://developer.mozilla.org/en-US/docs/Web/API/Streams_API
