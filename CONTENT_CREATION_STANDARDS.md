# Content Creation Standards – Industry-Aligned Framework

**Purpose:** Ensure uniform, high-quality content across all trainers. Based on ADDIE, Backward Design, Bloom's Taxonomy, and Learning Experience Design (LXD) principles.

---

## 1. Industry Frameworks We Align With

| Framework | What It Provides | Our Use |
|-----------|------------------|---------|
| **Backward Design** | Start with learning outcomes, then design content | Every lesson must have clear learning objectives first |
| **Bloom's Taxonomy** | Action verbs for objectives (Remember → Create) | Key points use Bloom-aligned verbs; quiz tests the right level |
| **ADDIE** | Analysis, Design, Develop, Implement, Evaluate | Our workflow: Analyze gap → Design lesson → Develop → Review → Publish |
| **LXD / Learning Experience Canvas** | Structured design template | Our lesson template enforces the same structure for all content |
| **Chunking (Miller's Law)** | 5–9 items per cognitive unit | Key points: 4–6; pitfalls: 3–4; quiz: 3–5 questions |

---

## 2. Mandatory Lesson Structure (Uniformity)

Every lesson MUST follow this structure. The trainer UI enforces it.

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. METADATA                                                      │
│    Title, Duration, Difficulty, Technology/Skill Path            │
├─────────────────────────────────────────────────────────────────┤
│ 2. LEARNING OBJECTIVES (Backward Design – start here)            │
│    3–5 objectives, each starting with a Bloom verb               │
├─────────────────────────────────────────────────────────────────┤
│ 3. SCENARIO                                                      │
│    Real-world situation where this skill is needed               │
├─────────────────────────────────────────────────────────────────┤
│ 4. CONTENT                                                       │
│    • Description (2–3 paragraphs)                                │
│    • Key points (4–6, with brief explanation each)               │
│    • Code example(s) – at least one runnable                      │
│    • Summary (2 short paragraphs)                                │
├─────────────────────────────────────────────────────────────────┤
│ 5. PRACTICE                                                      │
│    Exercise + Starter code + Hints + Solution                     │
├─────────────────────────────────────────────────────────────────┤
│ 6. ASSESSMENT                                                    │
│    Quiz (3–5 questions) aligned with objectives                  │
├─────────────────────────────────────────────────────────────────┤
│ 7. SUPPORT                                                       │
│    Pitfalls, Industry context, Resources                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Bloom's Taxonomy – Verb Guide for Objectives

**Use the right verb for the cognitive level you want to test:**

| Level | Verbs | Example Objective |
|-------|-------|-------------------|
| **Remember** | list, name, recall, define | "Recall the syntax for defining a function in Python" |
| **Understand** | explain, describe, summarize | "Explain when to use async vs threading" |
| **Apply** | use, implement, execute | "Implement a REST endpoint with FastAPI" |
| **Analyze** | compare, differentiate, debug | "Compare trade-offs of RAG vs fine-tuning" |
| **Evaluate** | assess, critique, justify | "Evaluate which caching strategy fits this use case" |
| **Create** | build, design, compose | "Build a microservice with health checks" |

**Rule:** Your quiz and exercise must align with the objective's Bloom level. If the objective says "Apply," the exercise should require applying, not just remembering.

---

## 4. Backward Design Checklist (Per Lesson)

Before writing content, the trainer must answer:

1. **Desired result:** What should the learner be able to do after this lesson?
2. **Evidence:** How will we know? (Quiz question? Exercise? Both?)
3. **Content:** What explanation, examples, and practice will get them there?

**Validation:** Every lesson must have at least one quiz question and one exercise that directly test the stated objectives.

---

## 5. Content Chunking Rules (Cognitive Load)

| Element | Min | Max | Rationale |
|---------|-----|-----|-----------|
| Learning objectives | 3 | 6 | Miller's Law: 5–9 items in working memory |
| Key points | 4 | 6 | Same |
| Pitfalls | 3 | 4 | Focus on most critical |
| Quiz questions | 3 | 5 | Enough to assess, not fatigue |
| Code examples per lesson | 1 | 3 | One core + optional extensions |
| Paragraphs in description | 2 | 4 | Avoid walls of text |

---

## 6. Quality Rubric (Reviewer Use)

| Criterion | 1 (Weak) | 3 (Good) | 5 (Excellent) |
|-----------|----------|----------|---------------|
| **Clarity** | Vague, jargon-heavy | Understandable | Crystal clear, no ambiguity |
| **Completeness** | Missing required fields | All present | Rich scenario, context, industry |
| **Correctness** | Errors or outdated info | Mostly correct | Verified, current |
| **Alignment** | Objectives ≠ assessment | Partially aligned | Quiz/exercise directly test objectives |
| **Usability** | No code or broken | Runnable code | Starter + solution + hints |

**Publish threshold:** Average ≥ 3.5 across criteria, no 1 in any criterion.

---

## 7. Format Standards (Technical Uniformity)

| Field | Format | Example |
|-------|--------|---------|
| **Duration** | `NN min` | `45 min` |
| **Difficulty** | `beginner` \| `intermediate` \| `advanced` | lowercase |
| **Code blocks** | Language-tagged | ` ```python ` |
| **Objectives** | Start with Bloom verb | "Use async def and await for non-blocking I/O" |
| **Scenario** | 2–4 sentences, present tense | "You're building a dashboard that aggregates..." |
| **Resources** | Title + URL | `{ "title": "FastAPI docs", "url": "https://..." }` |

---

## 8. Lesson Template (Copy-Paste for Trainers)

```markdown
## Lesson: [Title]

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Learning objectives:** (Bloom verbs)
- [Verb] [what learner will do]
- [Verb] [what learner will do]
- [Verb] [what learner will do]

---

**Scenario:**  
[2–4 sentences: real situation, who, what problem, why this skill helps]

---

**Description:**  
[Paragraph 1: concept and when to use]  
[Paragraph 2: key ideas and trade-offs]

---

**Key points:**
- [Point with 1–2 sentence explanation]
- [Point with 1–2 sentence explanation]
- [Point with 1–2 sentence explanation]

---

**Code example:**
```[lang]
[runnable code]
```

---

**Summary:**  
[Paragraph 1: recap]  
[Paragraph 2: when to use vs alternatives]

---

**Exercise:**  
[What to build, 1–2 sentences]

**Starter code:** [optional]  
**Hints:** [2–3]  
**Solution:** [full solution]

---

**Quiz:**
- Q: [question] | [correct]* | [wrong] | [wrong]

---

**Pitfalls:**
- [Mistake]: [brief explanation]

---

**Industry context:**  
[2–3 sentences: real tools, companies, certifications]

---

**Resources:**
- [Title](URL)
```

---

## 9. How This Enforces Uniformity

| Mechanism | How It Works |
|-----------|--------------|
| **Fixed structure** | Every lesson has the same sections in the same order |
| **Required fields** | UI/validation blocks submit until required fields are filled |
| **Bloom verbs** | Dropdown or validator for objectives ensures consistent phrasing |
| **Min/max lengths** | Prevents one-liners and walls of text |
| **Quality rubric** | Reviewers score the same criteria; threshold gates publish |
| **Template** | Trainers start from the same blank; no "your way vs my way" |

---

## 10. Implementation in Trainer Portal

### Phase 1
- Lesson form with required fields (title, objectives, scenario, description, key points, code, exercise, quiz)
- Validation: required present, min lengths
- Template download

### Phase 2
- Bloom verb picker for objectives
- Chunking hints (e.g. "4–6 key points recommended")
- Standards checklist before submit
- Reviewer rubric in review queue

### Phase 3
- Alignment check: quiz questions mapped to objectives
- Auto-suggest improvements (e.g. "Add scenario")
- Quality dashboard (avg scores per trainer, per lesson)

---

## References

- [ADDIE Model](https://instructionaldesign.org/models/addie)
- [Backward Design](https://www.uvm.edu/ctl/backward-design-and-learning-objectives)
- [Bloom's Taxonomy Revised](https://www.bloomstaxonomy.net/)
- [Learning Experience Canvas](https://lxd.org/learning-experience-canvas/)
- [SCORM / xAPI](https://www.adlnet.gov/) (for future LMS interoperability)
