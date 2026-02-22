# Student Journey Audit — Can a Learner Get a Job?

*Audit completed from the perspective of a student going through all scenarios, lessons, practice exams, labs, and AI interviews.*

---

## Summary

**Yes, with gaps.** The platform has a strong foundation (curriculum, practice, labs, AI interviews, coding problems, system design, behavioral prep) and clear deployment eligibility logic. Several flows were broken or hidden and have been fixed. Key gaps remain around employer connection and end-to-end guided paths.

---

## 1. Entry & Onboarding

### What Exists
- **Registration** with email, password, display name, training center
- **Placement assessment** — 9 MCQs (Java, Python, Frontend) → recommended track + start day
- **Onboarding modal** — 5-step welcome, interest selection, track suggestions from `roleTracks.js`

### Fixes Applied
- **Placement assessment** now shows for new users who have not completed it (`showAssessment = !hasResult`)
- **Onboarding** shows after assessment (complete/skip) for first-time users; also on Hub load when user has result but hasn't seen onboarding

### Current Flow
1. Register → Hub
2. Placement assessment modal (can skip)
3. Onboarding modal (interest selection, track suggestions)
4. Hub with Continue / By Track / By Topic

---

## 2. Tech Lessons

### Structure
- **Tracks:** Java Full Stack, Python Full Stack, Frontend, DSA, AWS Cloud, DevOps, Cybersecurity, etc.
- **Organization:** Categories → Tracks → Days (modules) → Lessons
- **Paths page** (`/paths`): Career paths + Browse by technology

### Lesson Types
- Tutorial with scenarios (e.g., "Sarah needs to build a REST API…")
- Code examples, exercises, quizzes
- Read → Code (live editor) → Review (spaced repetition)

### Scenarios
- Per-lesson `scenario` field in curriculum; rendered when present
- Enrichment guide encourages 2–4 sentence scenarios
- No broader role-play layer; AI interviews provide role-based practice separately

---

## 3. Practice Exams

### Location
- **Route:** `/practice`, `/practice/:trackId`
- **Nav:** Learn → Practice (or Hub "Practice & Tools")
- **Backend:** `practiceQuestions.js` — 50+ MCQs across Java, Python, DSA, Frontend, AWS, Database

### Modes
- **Review:** 10 questions, show answer + explanation after each
- **Timed:** 15 questions, 10 minutes, score + domain breakdown at end

### Coverage
Java Full Stack, Python Full Stack, DSA, Frontend, AWS/Cloud, Database, Java Certification

---

## 4. Labs

### Location
- **Route:** `/labs`, `/labs/:techId`
- **Nav:** Labs in global nav

### Types
- **In-browser:** Java, Python, SQL, JavaScript playgrounds (code execution)
- **External:** React (CodeSandbox), Git (learngitbranching), Linux (Katacoda), cloud consoles

---

## 5. AI Interviews

### Location
- **Route:** `/app/interviews`, `/app/interviews/:roleId`, `/app/interviews/:roleId/session`
- **Nav:** Interviews in global nav

### Roles
Backend, Frontend, Full Stack, Data Engineer, Cloud/DevOps, Cybersecurity, Algorithms & DSA, AI/ML Engineer, Behavioral/STAR

### Modes
- **Technical** — conceptual + behavioral + scenario
- **Coding** — LeetCode-style
- **System Design** — URL shortener, rate limiter, chat, etc.
- **Behavioral** — STAR only

### Experience Levels
Fresher, Junior, Mid, Senior

---

## 6. Other Job-Prep

| Feature        | Route          | Content                                      |
|----------------|----------------|----------------------------------------------|
| Coding Problems| `/coding`      | Arrays, Strings, Trees, Graphs; Java/JS run  |
| System Design  | `/system-design` | 6 problems; requirements, scale, components |
| Behavioral     | `/behavioral`  | STAR guide + 8 questions                     |
| Flashcards     | `/flashcards`  | Key points from curriculum per track         |

---

## 7. Path to "Job Ready"

### Deployment Eligibility (Admin)
- **Criteria:** ≥80% curriculum completion, avg quiz ≥70% (or no quiz = pass)
- **Readiness score:** 0–100 = 35% completion + 35% quiz + 30% projects (vs min 3)
- **Levels:** Platinum, Gold, Silver, Bronze, In progress
- **Export:** CSV of eligible learners

### What Learners See (After Fixes)
- **Profile:** Readiness score and level; explanation of deployment criteria
- **Hub:** Readiness in "Recommended for you" card when recommendations load
- **Learn view:** Readiness in OverviewStrip / DashboardStrip

### What's Missing
- **Employer dashboard** (`/employer`): Placeholder "Coming soon"
- **No direct employer connection** — admins export CSV; no in-platform employer matching
- **Paths** show progress links but no explicit "X% ready for Java Full Stack Developer"

---

## 8. Gaps & Recommendations

| Priority | Gap | Recommendation |
|----------|-----|----------------|
| High     | Employer dashboard placeholder | Implement team analytics + eligible learner list, or label as beta |
| Medium   | Paths don't show per-path progress | Add completion % and readiness per career path on Paths page |
| Medium   | Practice exams lack domain-only mode | Add "Domain 1 only" or section filter |
| Low      | Coding/System Design not in top nav | Already under "Practice & Tools"; consider promoted link for job seekers |
| Low      | Flashcards not spaced repetition | Add SRS or clarify as "quick review" |

---

## 9. Can a Student Get a Job?

### What a Completing Student Has
1. **Curriculum** — Structured lessons with scenarios, code, quizzes
2. **Practice exams** — Timed MCQs by track
3. **Labs** — Hands-on coding in Java, Python, SQL, JS
4. **Coding problems** — LeetCode-style with in-browser run
5. **System design** — Common problems (rate limiter, chat, etc.)
6. **Behavioral** — STAR prep + AI mock
7. **AI interviews** — Role-based technical, coding, system design, behavioral
8. **Projects** — Guided projects with submissions
9. **Readiness score** — Visible on Profile; eligibility logic in Admin

### What's Needed for "Job Ready" Credibility
1. **Visible path** — Learner sees "You're 75% ready for deployment" on Profile/Hub ✅ (fixed)
2. **Guided sequence** — Assessment → Learn → Practice → Interviews → Apply (partially there; could add explicit checklist)
3. **Employer connection** — Dashboard for L&D to match eligible learners; or export + external process
4. **Portfolio/capstone** — Optional: link projects to a public portfolio view

### Verdict
A student who completes curriculum (≥80%), does well on quizzes (≥70%), submits ≥3 projects, and uses practice exams, labs, coding problems, system design, and AI interviews has a strong foundation for job applications. The platform provides the practice; the employer connection is the main missing piece for "get a job somewhere" in-app.
