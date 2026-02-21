# Trainer Guide — Adding Training Content

**Just drop your doc(s) here. Focus on content and videos. We'll handle the rest.**

---

## 3 steps

1. **Write** your training content (Word or Markdown). *(PowerPoint .pptx support planned—see `PARSING_REDESIGN.md`.)*
2. **Name** it: `Technology-Topic` (e.g. `Java-Day1-Setup.docx`, `Kubernetes-Basics.pptx`).
3. **Drop** it in this folder (or the right technology subfolder).

---

## One doc or many?

| Option | How it works |
|--------|--------------|
| **One doc with all topics** | Use `# Day 1:`, `# Day 2:`, etc. — each `# Day X` becomes a separate day in the curriculum |
| **One doc per topic** | Each file = one day. Simple. |
| **Multiple docs per technology** | Put in the same folder (e.g. `Java-Full-Stack/`). Each file becomes one or more days. |

---

## Breaking content into days

### Option A: Multiple days in ONE doc

Use Heading 1 (`#`) for each day. The system splits by day:

```
# Day 1: Java - REST Services

## Lesson: REST Basics

**Duration:** 45 min
**Description:** Learn REST fundamentals.
**Key points:**
- Stateless
- Resource-based

---

# Day 2: Java - SOAP

## Lesson: SOAP Basics

**Duration:** 40 min
**Description:** Learn SOAP.
```

→ **Result:** 2 days created from 1 doc.

### Option B: One doc = one day

```
# Day 1: Java - REST Services

## Lesson: REST Basics
...
## Lesson: REST Advanced
```

→ **Result:** 1 day with 2 lessons.

### Option C: Separate files per topic

- `Java-REST.docx` → 1 day
- `Java-SOAP.docx` → 1 day
- `Java-JUnit.docx` → 1 day

→ **Result:** 3 days from 3 files.

---

## Adding a video

Add **Video:** followed by the URL in your lesson. The video will show in that lesson.

```
## Lesson: Setting Up IDE

**Duration:** 15 min
**Video:** https://www.youtube.com/embed/abc123
**Description:** Install JDK 17.
```

Or for a D-ID or Vimeo link:

```
**Video:** https://player.vimeo.com/video/123456
```

---

## Adding a quiz

Add **Quiz:** followed by multiple-choice questions. Each question uses the format `Q: Question | Option1 | Option2 | Option3` — put `*` after the correct option.

```
## Lesson: REST Basics

**Quiz:**
- Q: What does REST stand for? | Representational State Transfer* | Rest Easy | Remote State
- Q: Is REST stateless? | Yes* | No
- Q: Which HTTP method is used to create a resource? | POST* | GET | DELETE
```

**For tougher assessments:** Add a larger question pool (8–15+ questions). The system randomly selects 5 questions each time, shuffles both questions and answer options. Students cannot predict which questions they will see.

---

## Structure summary

| Element | Format | What it does |
|---------|--------|--------------|
| **# Day X: Title** | Heading 1 | Starts a new day (use multiple for many days in one doc) |
| **## Lesson: Title** | Heading 2 | Starts a new lesson within that day |
| **### Subtopic** | Heading 3 | Subtopic within a lesson (shows in TOC, topic structure) |
| **Video:** url | Bold label | Attaches video to current lesson |
| **Whiteboard: Title** (then code block) | Bold label + ``` block | Whiteboard section with orange header. Use multiple per lesson. |
| **Term:** Definition | Bold label (unknown) | Term-definition pair, shown as two-column card. E.g. **What is React:** A JavaScript library... |
| **Quiz:** (then list items) | Section + bullets | Multiple-choice questions; `*` marks correct answer |
| **Duration:**, **Difficulty:** | Bold labels | Lesson metadata |
| **Key points:**, **Pitfalls to avoid:** | Bold + bullets | Learning points |

---

## Parsing-friendly content (topic by topic with full explanations)

To get the best display — topic structure, term definitions, multiple whiteboards — use these patterns:

### Term definitions

Use **Term:** followed by the definition on the same line. The parser treats any unknown bold label as a term-definition pair. Examples:

```
**What is React:** A JavaScript library for building user interfaces via reusable components.
**Props:** Read-only data passed from parent to child as function parameters.
**useState:** Hook that adds local state to a functional component.
```

These appear as two-column cards (term | definition) in the portal.

### Multiple whiteboard sections

Each **Whiteboard: Title** starts a new whiteboard block. The next code block (```) provides the content. You can have several per lesson:

```
**Whiteboard: Component Composition**
```
const Hello = ({ name }) => <p>Hello {name}</p>
const App = () => <div><Hello name="Alice" /></div>
```

**Whiteboard: Array methods used in React**
```
map: arr.map(x => <Item key={x.id} />)
filter: arr.filter(x => x.active)
```

### Topic and subtopic structure

Use `### Subtopic Name` for subtopics. They appear in "In this lesson" and create clear topic-by-topic flow:

```
## Lesson: Introduction to React

**Duration:** 20 min
**Key points:**
- Understand components and JSX
- Use props for data flow

### What is React
**What is React:** A JavaScript library for building UIs. Uses virtual DOM.

### Components and Props
**Component:** A function that returns JSX.
**Props:** Data passed from parent to child.
```

---

## How to choose difficulty

Use **Difficulty:** with one of `beginner`, `intermediate`, or `advanced`. This helps learners know what to expect and helps the platform recommend where to start.

### Quick rubric

| Level | Prior knowledge | Content type | Exercise style |
|-------|------------------|--------------|----------------|
| **Beginner** | None assumed | One concept, step-by-step | Guided, fill-in, copy-and-run |
| **Intermediate** | Basics covered | 2–3 concepts combined | Code-and-run, debug, adapt |
| **Advanced** | Core concepts solid | Integration, patterns, design | Open-ended, design, optimize |

### Examples from our content

- **Beginner:** HTML, CSS, JavaScript, React basics, Wireframing
- **Intermediate:** REST/SOAP, Docker, FastAPI, TypeScript, Prometheus
- **Advanced:** Kubernetes, Agentic AI, complex architecture

### Tips

- Err on the side of **beginner** when unsure.
- If a lesson builds on 2+ prior lessons in the path, lean **intermediate**.
- Use **advanced** for topics that assume real-world experience in the domain.

---

## Word document template

To create a correctly formatted Word doc from scratch:

```bash
cd backend
npm run create-word-template
```

This creates `content-inbox/Java-Full-Stack/Java-Full-Stack-React-Template.docx`. Open it in Word, replace the sample content with yours, and keep the structure.

**To format your existing Word doc:**
1. Open the generated template and your doc side by side.
2. In your doc, apply **Heading 1** (Word styles) to each Day title.
3. Apply **Heading 2** to each Lesson title.
4. Use **Bold** for labels: **Duration:**, **Difficulty:**, **Description:**, **Key points:**, **Summary:**, **Pitfalls to avoid:**, **Exercise:**, **Quiz:**, **Resources:**.
5. Use **bullet lists** for Key points, Pitfalls, Quiz questions, and Resources.
6. Save as .docx and drop in `content-inbox/Java-Full-Stack/`.

---

## Where to put files

- **Root:** `content-inbox/`
- **By technology:** `content-inbox/Java-Full-Stack/`, `content-inbox/Python-Full-Stack/`, etc.

Path: `C:\Projects\training-platformv0.1\content-inbox` (or your project root)

---

## What happens next

- Run `npm run parse-inbox` (or it runs on schedule).
- Your doc is parsed and converted to curriculum.
- Each `# Day X` → one day. Each `## Lesson` → one lesson.
- Videos from **Video:** appear in the lesson.
- Quizzes from **Quiz:** appear in the Quiz tab.
- Progress (completed lessons, quiz scores) is saved in the browser.
- Processed files move to `done/`.

---

**Questions?** Contact the platform team.
