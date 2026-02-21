# Content Standards for SkillForge Curriculum

**For content authors and trainers.** Every lesson should meet these standards before publishing.

> **For full industry-aligned framework (Backward Design, Bloom's Taxonomy, lesson structure):** see [CONTENT_CREATION_STANDARDS.md](CONTENT_CREATION_STANDARDS.md)

---

## Priority Levels (Content Audit)

| Priority | Field | Rationale |
|----------|-------|-----------|
| **P1** | codeExample | Most important for learning—learners need runnable examples |
| **P2** | exerciseDetail.starterCode, exerciseDetail.solutionCode | Blocks real coding practice in the editor |
| **P3** | quiz | Weakens comprehension checks and retention |
| **P4** | resources | Reduces depth and external references |

Fix P1 first, then P2, P3, P4.

---

## Required Fields (Every Lesson)

| Field | Purpose | Format |
|-------|---------|--------|
| **codeExample** | At least one runnable example per lesson | Code block in markdown, or `codeExamples` array |
| **keyPoints** | 3–5 main takeaways | Bullet list |
| **summary** | Short recap of the lesson | 1–2 sentences |
| **exercise** | Brief description of what to build/do | 1–3 sentences |
| **quiz** | Comprehension check | 2–5 multiple-choice questions |

---

## Recommended Fields (Strongly Encouraged)

| Field | Purpose | Format |
|-------|---------|--------|
| **exerciseDetail.starterCode** | Minimal boilerplate so learners start coding | Code block labeled "Starter code:" |
| **exerciseDetail.solutionCode** | Full solution for checking | Code block labeled "Solution:" |
| **exerciseDetail.hints** | 2–3 hints before revealing solution | Bullet list under "Hints:" |
| **resources** | 1–3 external links (docs, tutorials) | URLs with optional titles |
| **pitfalls** | Common mistakes to avoid | Bullet list |

---

## Markdown Format Reference

Use these section headings in your .md or Word docs:

```
## Lesson: Your Lesson Title

**Duration:** 15 min
**Difficulty:** beginner

**Description:** One-sentence overview.

**Key points:**
- Point 1
- Point 2
- Point 3

**Summary:** Short recap sentence.

**Code example:**
```java
// Runnable code here
```

**Exercise:** What the learner should build.

**Starter code:**
```java
// Boilerplate for learner to complete
```

**Hints:**
- Hint 1
- Hint 2

**Solution:**
```java
// Full solution
```

**Resources:**
- https://docs.example.com
- https://tutorial.example.com

**Pitfalls to avoid:**
- Common mistake 1
- Common mistake 2

**Quiz:**
- Q: Question text? | Option A | Option B* | Option C
```

(`*` marks the correct answer)

---

## Word Template

Run `npm run create-word-template` from `backend/` to generate a Word template with the correct structure. Open it and follow the same sections as above.

---

## Validation

After adding or updating content:

1. Run `npm run parse-inbox` (from `backend/`)
2. Run `npm run validate-curriculum` to check for missing fields
3. Fix any P1–P4 gaps reported
4. Use Admin → Content Review to edit lessons in place if needed

---

---

## Curriculum Enhancements (15 Best Practices)

| Enhancement | Field / Practice | Purpose |
|-------------|------------------|---------|
| **1. Learner feedback** | lesson_ratings, lesson_events | Track ratings & drop-off via API; use Admin feedback summary |
| **2. Narrative arcs** | scenario, persona | Add scenario/persona block for relatable context |
| **3. Spaced repetition** | recallPrompt, reviewCheckpoint | Add "Do you remember…?" prompts and review checkpoints |
| **4. Progressive difficulty** | progressiveLevels | Level 1 (core) → Level 2 (real-world) → Level 3 (edge cases) |
| **5. Common mistakes** | pitfalls | Already supported—ensure every lesson has 2–3 pitfalls |
| **6. Prerequisites** | prerequisites, prerequisitesCheck | Make explicit; add 2–3 diagnostic questions |
| **7. Diverse formats** | diagramUrl, cheatSheetUrl | Diagrams, cheat sheets—different learning styles |
| **8. Industry context** | industryContext | Real tools (AWS, GitHub), real company examples |
| **9. Can you explain?** | canYouExplain | End-of-module metacognition prompt |
| **10. Cross-references** | relatedLessons | Links to related lessons, "Builds on…" |
| **11. Time estimates** | estimatedMinutes | Per-lesson time (e.g., 15–20 min) |
| **12. Extension paths** | extensionPath, wantMore | "Want more?" or "Advanced" optional sections |
| **13. Content review** | contentOwner, lastReviewedAt | Assign owners; schedule reviews |
| **14. Job alignment** | jobSkills | Map to roles; see backend/data/jobSkillsMapping.json |
| **15. Peer teaching** | peerTeachingPrompt | "Teach this to someone" activity |

---

## Markdown: New Optional Sections

```
**Estimated time:** 20 min

**Scenario:** Sarah needs to secure her REST API before deploying to production. She'll use Spring Security and JWT.

**Progressive levels:**
- Level 1: Basic auth flow
- Level 2: Real-world JWT with refresh tokens
- Level 3: Edge cases (token expiry, revocation)

**Prerequisites check:** (2–3 diagnostic questions)
- Q: Do you know what REST is? | Yes* | No
- Q: Have you used Postman? | Yes* | No

**Industry context:** Spring Security is used at Netflix, Amazon; JWT is the standard for stateless auth.

**Can you explain?** Can you explain JWT authentication to a new teammate in 2 minutes?

**Related lessons:** 4-2 (REST APIs), 5-1 (Spring Boot Security)

**Want more?** OAuth2 flows, custom claims, token blacklisting

**Peer teaching:** Pair up and explain how JWT works—teach it to someone!
```

---

## Quick Checklist

Before publishing a lesson, verify:

- [ ] At least one code example
- [ ] 3–5 key points
- [ ] Summary sentence
- [ ] Exercise description
- [ ] Starter code (for coding exercises)
- [ ] Solution code (for coding exercises)
- [ ] 2–3 hints
- [ ] 2–5 quiz questions
- [ ] 1–3 resource links
- [ ] Pitfalls (common mistakes)
- [ ] Estimated time (optional)
- [ ] Scenario or industry context (optional)
