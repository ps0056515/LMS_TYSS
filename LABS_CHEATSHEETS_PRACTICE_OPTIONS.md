# Labs, Cheat Sheets & Practice Exams — Detailed Options

Proposal for enhancing SkillForge with a **Labs/Playgrounds** section, **Cheat Sheets**, and **Practice Exams** inspired by Tutorials Dojo and the Playgrounds concept.

---

## 1. Labs / Playgrounds

### Current State
- Code editor lives inside lesson flow (Read → Code → Review)
- Users may skip or underuse it when "just studying"
- No standalone entry point for "I want to practice coding"

### Proposal: Dedicated Labs Page + Landing Link

**Landing Page**: Add a clear **"Labs"** or **"Playgrounds"** link/CTA alongside "Start learning" — positioned as: *"Practice in-browser. No setup. Pick a language and go."*

**Structure** (as in your reference image):

| Category | Technologies | Purpose |
|----------|--------------|---------|
| **Cloud** | AWS, Azure, Google Cloud | CLI / config snippets, architecture diagrams, or links to free tier consoles |
| **Tech Basics** | Linux, SQL, git, VS Code | Terminal simulation, SQL runner, git commands, IDE tips |
| **Dev Labs** | JavaScript, React, Vue, Node.js | In-browser editors for each |
| **Code Labs** | Python, BASH, Go, Java, C, C++, Rust, JS | Language-specific playgrounds |

### Implementation Options

| Option | Description | Effort | Notes |
|--------|-------------|--------|-------|
| **A. Reuse existing editor** | Labs page = grid of cards; each card opens `/labs/python` or `/labs/java` — same CodeEditor component, standalone | Low | Minimal new code. Editor supports Java, SQL, JS. Add Python via same execution service. |
| **B. Embed 3rd-party playgrounds** | Cards link to Replit, CodeSandbox, or JSFiddle embeds | Low | No backend. Dependency on external. Good for JS/React. |
| **C. Hybrid** | Our editor for Java/Python/SQL; embed or link for React/Go/Rust | Medium | Best UX per language. Some maintenance. |
| **D. Full custom** | New sandbox per tech (e.g. AWS CLI sim, Linux terminal) | High | Maximum control. Requires significant build. |

**Recommendation**: **Option A** first — Labs page with cards → `/labs/:tech` reuses CodeEditor. Add Python execution if needed. Later add embeds (Option C) for React/Node.

### Labs Page UX
- **Grid layout** like your image: category rows, logo cards
- **Click card** → full-page playground for that tech
- **Deep link**: `skillforge.com/labs` (public or post-login)
- **Optional**: "Quick snippet" mode — paste code, run, no lesson context

---

## 2. Cheat Sheets

### Concept
- One-page reference per topic (e.g. "Spring Annotations", "SQL Joins", "AWS Services")
- Printable, scannable, linked from lessons and practice exams
- Tutorials Dojo uses cheat sheets as **bonus material** with practice exams

### Content Sources

| Source | Approach | Effort |
|--------|----------|--------|
| **Curriculum keyPoints** | Auto-generate from lesson `keyPoints` + `summary` | Low |
| **Manually curated** | Author per topic (Java, Spring, SQL, AWS) | Medium |
| **Community / OSS** | Link to or adapt from Devhints, Quickref, etc. | Low |
| **AI-generated** | Use fill-missing-fields style pipeline to create sheets | Medium |

### Format Options

| Format | Pros | Cons |
|--------|------|------|
| **Markdown → HTML** | Easy to edit, version with curriculum | Need styling |
| **PDF** | Printable, familiar | Harder to update |
| **Interactive (expand/collapse)** | Modern, scannable | More dev |
| **Notion / external** | Fast to build | Less integrated |

### Cheat Sheet Structure (per sheet)
```
# Spring Boot Annotations

| Annotation | Purpose |
|------------|---------|
| @SpringBootApplication | Main entry |
| @RestController | REST API |
| @Autowired | DI |
...

## Common Patterns
- Constructor injection preferred
- ...
```

### Where to Surface
- **Dedicated /cheatsheets** page — list all sheets by track/topic
- **Lesson sidebar** — "Cheat sheet: Spring" link when viewing Spring lesson
- **Practice exam** — "View cheat sheet" next to each question
- **Labs** — "Reference" panel with relevant cheat sheet

### Implementation Options

| Option | Description | Effort |
|--------|-------------|--------|
| **A. Static MD files** | One `.md` per topic, rendered with react-markdown | Low |
| **B. JSON + React** | Structured data (sections, tables) rendered as components | Medium |
| **C. From curriculum** | Build sheets from `keyPoints` + `summary` per module | Low |
| **D. Admin-authored** | Admin UI to create/edit sheets, stored in DB or JSON | High |

**Recommendation**: **Option A** — Start with 5–10 key topics as Markdown. Add route `/cheatsheets` and links from lessons and practice.

---

## 3. Practice Exams

### Tutorials Dojo Model (Summary)
- **Review Mode**: Answer → see correct answer + explanation immediately
- **Timed Mode**: Full exam simulation with countdown
- **Section-Based**: Practice by domain
- **Final Test**: Full-length exam
- **Flashcards**: Reinforce concepts
- **Detailed explanations** + references + cheat sheets per question

### SkillForge Practice Exam Options

#### 3.1 Modes

| Mode | Description | Priority |
|------|-------------|----------|
| **Review Mode** | One question at a time → select answer → show correct + explanation. No timer. | P1 |
| **Timed Mode** | N questions, countdown, submit at end, see score + breakdown | P1 |
| **Section-Based** | Filter by domain (Java, Spring, SQL, AWS Cloud) | P2 |
| **Final Test** | Full-length (e.g. 65 questions for AWS CP style) | P2 |
| **Flashcards** | Flip card: term ↔ definition, from keyPoints | P2 |

#### 3.2 Question Bank Strategy

| Source | Questions | Use |
|--------|-----------|-----|
| **Curriculum quiz arrays** | 100s (from lessons) | Pool by skillPath, topic |
| **Interview questions** | 8 (expand to 50+) | Add answer + explanation |
| **Assessment questions** | 9 | Fold into pool |
| **New cert-aligned sets** | 50–100 per cert | AWS CP, Java OCA, etc. |
| **Contributors** | Ongoing | Admin add, community submit |

#### 3.3 Per-Track / Per-Cert Banks

| Track / Cert | Est. Questions | Notes |
|--------------|----------------|-------|
| Java Full Stack | 80–150 | From curriculum + new |
| Python Full Stack | 60–100 | Same |
| AWS Cloud Practitioner | 50–80 | New bank, domain-aligned |
| DSA | 40–60 | Algorithms, patterns |
| Frontend | 40–60 | React, JS, CSS |
| Cybersecurity | 30–50 | From new curriculum |

#### 3.4 UI Flow (Tutorials Dojo Style)

**Entry**: Hub or nav → **Practice Exams** (or **Exam Prep**)

**Practice Exams page**:
- List exams/tracks: "Java Full Stack", "AWS Cloud Practitioner", etc.
- Each card: # of questions, modes available, "Start"

**Inside an exam**:
- **Mode selector**: Review | Timed (10/20/50 q) | Section
- **Progress**: "Question 5 of 20" with dots
- **Question**: stem + 4 options (radio)
- **After answer (Review)**: Show correct, your choice, full explanation, "Next"
- **After submit (Timed)**: Score, pass/fail, topic breakdown, "Review incorrect"

#### 3.5 Data Model Additions
```
practice_exams: id, name, skill_path, question_count
practice_questions: id, exam_id, q, options[], correct, explanation, references[], domain
practice_attempts: user_id, exam_id, mode, answers[], score, started_at, completed_at
```

---

## 4. Integration on Landing Page

### Proposed Landing Sections

**Current**: Hero → Roadmap → Features (4) → CTA

**Add**:
1. **Playgrounds section** (after hero or after features)
   - Title: "Labs & Playgrounds"
   - Subtitle: "Practice in-browser. No setup."
   - Grid: Cloud | Tech Basics | Dev Labs | Code Labs (as in your image)
   - CTA: "Open Labs" → `/labs`

2. **Practice & Cheat Sheets** (new feature row or combined)
   - "Practice Exams" — Review, Timed, per-track. Tutorials Dojo style.
   - "Cheat Sheets" — One-page references. Print or save.
   - CTA: "Practice" → `/practice`, "Cheat Sheets" → `/cheatsheets`

3. **Nav** (header)
   - Add: `Labs` | `Practice` | `Cheat Sheets` (or under "Resources")

### Landing Layout Options

| Option | Layout |
|--------|--------|
| **A. Single row** | Labs | Practice | Cheat Sheets — three equal cards |
| **B. Playgrounds full-width** | Big Labs grid (like your image), then Practice + Cheat Sheets |
| **C. Tabs** | "Learn" | "Practice" | "Labs" — switch content |
| **D. Footer links** | Labs, Practice, Cheat Sheets in footer + one hero CTA |

**Recommendation**: **B** — Prominent Playgrounds grid, then Practice + Cheat Sheets as supporting features.

---

## 5. Implementation Phases

### Phase 1 — Quick Wins (1–2 weeks)
- [ ] **Labs page** (`/labs`): Grid of tech cards (Cloud, Tech Basics, Dev Labs, Code Labs)
- [ ] **Labs deep link** (`/labs/java`, `/labs/python`): Reuse CodeEditor, standalone
- [ ] **Landing**: Add Labs section + "Open Labs" CTA
- [ ] **Cheat sheets**: 5–10 MD files, `/cheatsheets` route, list by topic
- [ ] **Interview**: Add answer + explanation to existing 8 questions; Review Mode

### Phase 2 — Practice Exams (2–3 weeks)
- [ ] **Practice hub** (`/practice`): List exams by track
- [ ] **Review Mode**: One question → answer → explanation → next
- [ ] **Question bank**: Merge curriculum quiz + interview; add 30–50 new
- [ ] **Cheat sheet links**: In practice, in lessons
- [ ] **Landing**: Add Practice section

### Phase 3 — Full Tutorials Dojo Parity (3–4 weeks)
- [ ] **Timed Mode**: Countdown, submit, score, topic breakdown
- [ ] **Section-based**: Filter by domain
- [ ] **Cert-aligned banks**: AWS CP, Java (50+ each)
- [ ] **Flashcards**: From keyPoints
- [ ] **Attempt history**: Per-user, show weak areas

---

## 6. Comparison: Before vs After

| Area | Now | After (Full) |
|------|-----|--------------|
| **Code practice** | Buried in lesson flow | Dedicated Labs, prominent on landing |
| **Cheat sheets** | None | 10+ topics, linked from lessons + practice |
| **Practice** | 8 interview Qs, no answers | Review + Timed, 100s of questions, explanations |
| **Landing** | Learn + 4 features | Learn + Labs + Practice + Cheat Sheets |
| **Tutorials Dojo parity** | Low | High (modes, explanations, structure) |

---

## 7. Suggested Next Steps

1. **Decide scope**: Phase 1 only, or Phase 1+2?
2. **Labs grid**: Confirm tech list (Cloud: AWS/Azure/GCP; Tech: Linux/SQL/git/VS Code; Dev: JS/React/Vue/Node; Code: Python/Java/etc.)
3. **Cheat sheet topics**: Pick first 5 (e.g. Java Basics, Spring, SQL, AWS Services, Git)
4. **Practice**: Start with Review Mode + expanded bank; add Timed in Phase 2

If you tell me which phase and which options (A/B/C/D) you prefer for Labs, Cheat Sheets, and Practice, I can turn this into a concrete implementation plan and start building.
