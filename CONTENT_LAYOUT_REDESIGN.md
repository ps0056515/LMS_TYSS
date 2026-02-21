# Content Layout Redesign: Articulated Document View

## Business Context

- **Content source**: Word (.docx) or PowerPoint (.pptx) only. No manual curriculum to conflate with.
- **Authors**: Non-technical trainers. Documents may be loosely formatted—some have tables, some don't.
- **Goal**: Every topic and sub-topic from the source must appear on screen. Nothing dropped. Clear, readable presentation.

---

## 1. Design Principles

| Principle | Meaning |
|-----------|---------|
| **Single source** | Only parsed documents. No "manual vs parsed" distinction. |
| **Capture everything** | Headings, paragraphs, tables, lists—preserve document order and hierarchy. |
| **Tolerant parsing** | Don't require **Bold labels:** or strict structure. Infer sections from headings and layout. |
| **Articulated display** | Content shown in a natural reading flow, like a well-formatted article. |
| **Graceful degradation** | No tables → no Tables section. Have tables → show them. Same for diagrams, lists. |

---

## 2. New Parser Output: Document-Flow Structure

Instead of rigid fields (`description`, `keyPoints`, `summary`, etc.), store content as an ordered list of **blocks** that mirrors the document.

```json
{
  "id": "207-2",
  "title": "Fundamentals of Web Apps",
  "contentBlocks": [
    { "type": "heading", "level": 3, "text": "Introduction" },
    { "type": "paragraph", "text": "Explore an example app to understand: HTTP GET/POST..." },
    { "type": "heading", "level": 3, "text": "Key concepts" },
    { "type": "list", "items": ["HTTP protocol", "DOM", "Traditional vs SPA"] },
    { "type": "heading", "level": 3, "text": "Reference table" },
    { "type": "table", "headers": ["Term", "Description"], "rows": [["HTTP", "..."], ["DOM", "..."]] },
    { "type": "heading", "level": 3, "text": "Whiteboard" },
    { "type": "diagram", "ascii": "Browser → Server\n..." }
  ]
}
```

**Block types:** `heading`, `paragraph`, `list`, `table`, `diagram`, `code`

**Parser behavior:**
- Walk HTML/DOM in order. Each `<h1>`, `<h2>`, `<h3>`, `<p>`, `<table>`, `<ul>`, `<pre>` → one block.
- No dependency on **Key points:** or **Summary:**. If present, treat as a heading + content. If not, use actual headings.
- Tables with no label → still captured as `table` blocks.

---

## 3. New Content Screen Layout

### 3.1 High-Level Structure

```
┌─────────────────────────────────────────────────────────────┐
│  [Lesson Title]                                              │
│  [Duration] [Type] [Difficulty] [Day] [Source]                │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─ DOCUMENT CONTENT (single scroll, no tabs for main flow) ─┐│
│  │                                                           ││
│  │  ### Introduction                                         ││
│  │  Paragraph text...                                        ││
│  │                                                           ││
│  │  ### Key concepts                                         ││
│  │  • Bullet 1                                               ││
│  │  • Bullet 2                                               ││
│  │                                                           ││
│  │  ### Reference table                                      ││
│  │  ┌─────────────┬──────────────────────────┐             ││
│  │  │ Term        │ Description               │             ││
│  │  ├─────────────┼──────────────────────────┤             ││
│  │  │ HTTP        │ ...                       │             ││
│  │  └─────────────┴──────────────────────────┘             ││
│  │                                                           ││
│  │  ### Whiteboard diagram                                  ││
│  │  ┌─────────────────────────────────────┐                 ││
│  │  │  Browser → Server                    │                 ││
│  │  │  ...                                 │                 ││
│  │  └─────────────────────────────────────┘                 ││
│  │                                                           ││
│  └───────────────────────────────────────────────────────────┘│
│                                                              │
│  ┌─ MY NOTES ─────────────────────────────────────────────┐  │
│  │ [Text area]                                              │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌─ SECONDARY TABS (only when relevant) ───────────────────┐  │
│  │ [Examples] [Exercise] [Quiz] [Resources] [Video]          │  │
│  │ (Show only tabs that have content)                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                              │
│  [Was this helpful?] [Submit]                                 │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Key Behaviors

1. **Single main content area** – All document blocks rendered in order. No Overview/Details split. One continuous article.

2. **Headings drive structure** – H3 = section, H4 = sub-section. Visual hierarchy via font size and spacing.

3. **Tables inline** – Tables appear where they occur in the document, not in a separate "Tables" collapsible.

4. **Diagrams inline** – Whiteboard/diagram blocks rendered where they appear in the flow.

5. **No empty sections** – If a block type has no content, don't show it. No "Tables" header with nothing under it.

6. **Optional tabs** – Examples, Exercise, Quiz, Resources, Video only if that content exists.

7. **Notes stay** – My Notes remains a collapsible for learner annotations.

---

## 4. Handling Loosely Formatted Documents

### 4.1 Scenarios

| Doc structure | Parser action | Display |
|---------------|---------------|---------|
| No headings, just paragraphs | Treat as sequential paragraphs, maybe first as "Overview" | All shown in order |
| Headings (H2, H3) with mixed content | Map to heading + following content blocks | Natural section flow |
| Tables with no label | Capture as table block | Render inline |
| Tables with "Whiteboard:" or "Table:" | Same; optional: tag as diagram vs data | Both render inline |
| Bullet lists | Capture as list block | Render as UL |
| Mixed: heading + table + paragraphs | Preserve order | Section → Table → Paragraphs |
| PPT: one slide = one section | Each slide → heading + content blocks | Same flow |

### 4.2 Parser Improvements (for tolerance)

1. **Block-by-block extraction** – Don't require `## Lesson:` to start. Any H2 or major break → new lesson. Remaining content → blocks for that lesson.

2. **Fallback for unlabeled tables** – Every `<table>` → table block. No need for preceding "Table:" text.

3. **Fallback for diagrams** – Table with 1–2 rows or single cell with ASCII-like content → optionally tag as diagram. Still render.

4. **Orphan content** – Content before first heading → "Overview" or attach to first lesson. Never drop.

---

## 5. Backward Compatibility

Existing lessons (from current parser) have `description`, `keyPoints`, `summary`, `tableContent`, etc. During transition:

- **Legacy mapping**: If `contentBlocks` is missing, build it from existing fields:
  - `description` → paragraph blocks
  - `keyPoints` → heading "Key points" + list block
  - `tableContent` → table blocks
  - `whiteboardDiagram` → diagram block
- **Unified render path**: Same component renders both `contentBlocks` and legacy structure.

---

## 6. Implementation Phases

### Phase 1: Display layer
- Add `DocumentContentView` component that renders `contentBlocks` in order.
- Support block types: heading, paragraph, list, table, diagram, code.
- Refactor lesson screen to use this as the main content area.
- Map legacy fields → contentBlocks when blocks absent.

### Phase 2: Parser output
- Extend parser to emit `contentBlocks` instead of (or in addition to) rigid fields.
- HTML-first: walk DOM, emit blocks in order.
- Ensure no content is dropped.

### Phase 3: PPTX
- PPTX → blocks (one slide = section). Same display component.

---

## 7. Success Criteria

- [ ] Every heading from the Word doc appears as a section on screen.
- [ ] Every paragraph appears (no truncation).
- [ ] Every table appears inline in document order.
- [ ] Documents without tables render correctly (no empty table sections).
- [ ] Loosely formatted docs (minimal bold/labels) still parse and display well.
- [ ] Single source of truth: parsed doc only. No manual/parsed toggle for business users.
