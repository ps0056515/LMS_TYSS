# Content Parsing Guide — How to Write for the Portal

This guide explains how your Word or Markdown content is parsed and displayed on the portal. Use it to structure content for **topic-by-topic flow with full explanations**.

---

## 1. Document structure

| Level | Format | Result on portal |
|-------|--------|------------------|
| Day | `# Day 1: Topic Name` | New curriculum day |
| Lesson | `## Lesson: Lesson Title` | New lesson within the day |
| Subtopic | `### Subtopic Name` | Section heading in lesson; appears in "In this lesson" sidebar |

**Example:**
```markdown
# Day 1: React Fundamentals

## Lesson: Introduction to React

### What is React
**What is React:** A JavaScript library for building user interfaces.

### Components
**Component:** A function that returns JSX.
```

---

## 2. Term definitions (**Term:** Description)

Any line in the form **Term:** Description is parsed as a term-definition pair, unless the label is a known field (Duration, Key points, etc.).

**Known labels** (not treated as term-def): Duration, Difficulty, Description, Summary, Exercise, Video, Whiteboard, Table, Quiz, Key points, Pitfalls, etc.

**Term-definition examples:**
```
**What is React:** A JavaScript library for building UIs via reusable components.
**Props:** Read-only data passed from parent to child.
**JSX:** JavaScript XML — HTML-like syntax inside JavaScript.
**useState:** Hook that returns [value, setter] for local state.
```

**On the portal:** Each appears as a two-column card (term | definition) with teal accent.

---

## 3. Multiple whiteboard sections

You can have several whiteboard blocks per lesson. Each **Whiteboard: Title** starts a new section. The next code block provides the content.

```
**Whiteboard: Component composition**
```
const Hello = ({ name }) => <p>Hello {name}</p>
const App = () => <div><Hello name="Alice" /></div>
```

**Whiteboard: Array methods**
```
map: items.map(i => <Item key={i.id} />)
filter: items.filter(i => i.active)
```

**On the portal:** Each appears with an orange header and monospace content.

---

## 4. Tables (term | definition style)

For many term-definition pairs, you can use a markdown table:

```
**Table:**
| Term | Definition |
| --- | --- |
| Big O | Upper bound on growth rate |
| Omega | Lower bound |
| Theta | Tight bound |
```

**On the portal:** Rendered as a two-column table with term column emphasized.

---

## 5. Topic-by-topic flow

Best practice for full explanations:

1. Start each major concept with `### Concept Name`
2. Add **Term:** definitions for key vocabulary
3. Add **Whiteboard:** sections for code or diagrams
4. Use **Key points:** for learning objectives (links to content and AI Explain)

**Example flow:**
```markdown
## Lesson: Recursion

**Duration:** 25 min
**Key points:**
- Understand base case and recursive case
- Write a simple recursive function

### Base case
**Base case:** Condition where recursion stops; no further calls.

### Recursive case
**Recursive case:** Part where the function calls itself with a smaller input.

**Whiteboard: Factorial example**
```
int fact(int n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}
```
```

---

## 6. Checklist for authors

- [ ] Use `###` for subtopics within a lesson
- [ ] Add **Term:** definitions for important concepts
- [ ] Use **Whiteboard: Title** + code block for code/diagrams (multiple per lesson)
- [ ] Ensure each key point has corresponding content (term-def, whiteboard, or paragraph)
- [ ] Run `npm run parse-inbox` from `backend/` after adding content

---

*See `_TRAINER_GUIDE.md` for full trainer guide and `templates/lesson-template.md` for a starter template.*
