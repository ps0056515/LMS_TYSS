# Day 1: AI - Data - Gen AI

## Lesson: Generative AI Overview

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Introduction to LLMs, transformers, and generative AI. Use cases and limitations.

---

**Key points:**
- Understand transformer architecture basics
- Know major LLM families (GPT, Claude, Gemini)
- Identify use cases: chat, summarization, code gen
- Recognize limitations: hallucinations, latency, cost

---

**Summary:**  
Gen AI produces text, code, and more. LLMs are powerful but have limits. Use APIs for integration.

---

**Pitfalls to avoid:**
- Trusting output without verification
- Ignoring token limits
- No fallback for API failure

---

**Code example:**
```python
response = client.chat.completions.create(
  model="gpt-4",
  messages=[{"role": "user", "content": "Explain REST"}]
)
```

---

**Exercise:**  
Call an LLM API (OpenAI, Anthropic, or local) and get a response. Handle errors gracefully.

---

**Resources (optional):**
- https://platform.openai.com/docs
- https://www.anthropic.com/
