# Day 9: AI - Data - LLM Evaluation & Guardrails

## Lesson: Evaluating LLM Outputs

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Evaluate LLM outputs and add guardrails: accuracy, safety, PII filtering, output validation.

---

**Key points:**
- Define evaluation metrics (accuracy, relevance, safety)
- Add guardrails (block harmful, PII, off-topic)
- Validate output against schema
- Use human review for critical paths

---

**Summary:**  
Guardrails protect users. Evaluate with metrics. Validate structure. Don't ship without checks.

---

**Pitfalls to avoid:**
- No output validation
- Over-blocking legitimate content
- Ignoring edge cases

---

**Code example:**
```python
guard = Guard().against(
  policy="no_pii",
  input_schema=Schema(...)
)
result = guard.validate(output)
```

---

**Exercise:**  
Add guardrails to your AI endpoint: block PII, validate JSON output. Test with edge cases.

---

**Resources (optional):**
- https://www.guardrailsai.com/
- https://arxiv.org/abs/2308.02562
