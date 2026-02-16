# Day 2: AI - Data - Prompt Engineering

## Lesson: Effective Prompting

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Write effective prompts: structure, few-shot examples, chain-of-thought, and structured output.

---

**Key points:**
- Use system prompts for role and format
- Add few-shot examples for consistency
- Use chain-of-thought for reasoning tasks
- Request structured output (JSON, XML)

---

**Summary:**  
Prompt quality drives output quality. Clear instructions, examples, and format specs improve results.

---

**Pitfalls to avoid:**
- Vague instructions
- Overly long prompts
- No format specification

---

**Code example:**
```
System: You are a helpful assistant. Reply in JSON.
User: Summarize this article.
Assistant: {"summary": "..."}
```

---

**Exercise:**  
Write prompts for summarization, extraction, and JSON generation. Compare outputs.

---

**Resources (optional):**
- https://www.promptingguide.ai/
- https://platform.openai.com/docs/guides/prompt-engineering
