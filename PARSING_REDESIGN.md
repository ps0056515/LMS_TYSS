# Parsing Logic Redesign: Tables & Whiteboards

## Executive Summary

Tables and whiteboards from Word and PowerPoint documents are not appearing in lessons. This document diagnoses the current pipeline, identifies failure points, and proposes a new design that supports **both .docx and .ppt/.pptx** formats with effective parsing logic.

---

## 1. Supported Input Formats

| Format | Extension | Current support | Target |
|--------|-----------|------------------|--------|
| Word | .docx | ✅ Partial (tables/whiteboards lost) | Full |
| PowerPoint | .ppt, .pptx | ❌ None | Full |
| Markdown | .md | ✅ Full | Keep |

---

## 2. Current Pipeline (docx only)

```
Word (.docx)  →  mammoth  →  HTML  →  htmlToMarkdown()  →  parseMarkdown()  →  toCurriculumEntry()  →  parsed-curriculum.json
                                                              ↑
                                                    Expects: **Whiteboard diagram:** + ```block
                                                    Expects: **Table:** + ```block or ```table
```

### Flow detail

| Stage | What happens | Potential gaps |
|-------|--------------|----------------|
| mammoth | Converts docx to HTML | Tables → `<table>`, bold → `<strong>`, headings → `<h1>` etc. Structure depends on Word styling. |
| htmlToMarkdown | Converts HTML to pseudo-markdown | Tables → `\n```table\n|...|\n```\n`. Requires `<table>` tags. |
| parseMarkdown | Line-by-line, section-aware | Requires `**Whiteboard diagram:**` before a code block. Requires `**Table:**` or ````table` block. |
| curriculumService | Merges parsed into curriculum | Passes lessons as-is; no schema validation. |

---

## 3. PowerPoint Structure (for future support)

| Element | PPTX internal | Extraction approach |
|---------|---------------|---------------------|
| Slides | `ppt/slides/slideN.xml` | Unzip pptx (it's a ZIP), parse XML |
| Text | `<a:t>` inside `<a:p>` | Extract from shape/paragraph elements |
| Tables | `<a:tbl>` with `<a:tr>`, `<a:tc>` | Map to HTML `<table>` or our schema |
| Shapes / SmartArt | `<p:sp>` (shape) | Text from nested `<a:t>`, layout from dimensions |
| Images | `ppt/media/` + relationship refs | Extract to files or base64; optional for curriculum |
| Slide titles | Often first shape or placeholder | Heuristic: first text block = title |

**NPM options:** `node-pptx-parser`, `pptx-content-extractor`, or manual `jszip` + `fast-xml-parser`.

**PPT (binary):** Legacy `.ppt` is binary; conversion typically needs LibreOffice headless, Pandoc, or cloud API. Prefer `.pptx` for first implementation.

---

## 4. Root Cause Analysis

### A. Word structure mismatch

In Word, authors may structure content in ways that **don’t map to our expectations**:

| Author intent | Word structure | mammoth HTML | Our parser |
|---------------|----------------|--------------|------------|
| Whiteboard diagram | Bold "Whiteboard diagram:" + code block | `<p><strong>Whiteboard diagram:</strong></p><pre><code>...</code></pre>` | ✅ Works |
| Whiteboard diagram | Bold + table (diagram drawn in cells) | `<p><strong>...</strong></p><table>...</table>` | ⚠️ Table → ````table`; if ** label precedes, we capture. Fragile. |
| Whiteboard diagram | Heading "Whiteboard" | `<h3>Whiteboard</h3>` | ❌ No `**Whiteboard diagram:**`; never captured |
| Whiteboard diagram | Table only (no label) | `<table>...</table>` | ⚠️ Goes to tableContent; not whiteboard |
| Data table | Bold "Table:" + table | `<p><strong>Table:</strong></p><table>...</table>` | ✅ Works |
| Data table | Table only | `<table>...</table>` | ✅ Goes to tableContent |
| Diagram in text box / shape | Non-flow content | May not appear in HTML | ❌ Lost |
| Nested tables | Table inside table | Complex HTML | ⚠️ Regex may miss inner tables |

### B. PowerPoint-specific gaps (when added)

| Element | Challenge |
|---------|-----------|
| Slide = Lesson? | Need mapping rule: 1 slide = 1 lesson, or N slides = 1 day |
| Tables in slides | XML `<a:tbl>` → must convert to our table format |
| Diagrams | SmartArt, images, or table-based layouts; each needs handling |
| Speaker notes | Could map to lesson description or summary |
| Order of shapes | Layout order in XML may not match visual order |

### C. htmlToMarkdown gaps

1. **Regex limits**: `<table[^>]*>([\s\S]*?)<\/table>` is non-greedy but can mis-handle nested tables.
2. **Order of replacements**: Tables are converted first, but bold/headings are done after. If mammoth nests content oddly, structure can break.
3. **No context**: We don’t know if a table is a diagram vs data; we rely on the preceding `**Whiteboard diagram:**` in markdown.

### D. parseMarkdown gaps

1. **Label-only matching**: Must see exact `**Whiteboard diagram:**` or `**Whiteboard:**`. Variants like `**Whiteboard:**` or `**Diagram:**` are not all handled.
2. **Section state**: If a new `## Lesson:` appears between label and table, the table goes to the next lesson.
3. **No fallback**: Tables without a label go to tableContent; we never try “diagram vs table” heuristics.

### E. Re-parse cycle

- `parse-inbox` **moves** processed files to `done/`.
- No docx remains in inbox after first run.
- Changes to the parser require manually moving files back to run again.

---

## 5. Proposed Design

### Unified architecture (docx + pptx)

```
┌─────────────────┐     ┌─────────────────┐     ┌──────────────────────────┐
│  .docx          │     │  .pptx          │     │  .md                     │
│  mammoth        │     │  pptx-extractor │     │  (unchanged)              │
│  → HTML         │     │  → HTML or      │     │  parseMarkdown()          │
└────────┬────────┘     │    slide JSON   │     └────────────┬─────────────┘
         │               └────────┬────────┘                  │
         │                        │                          │
         ▼                        ▼                          │
┌────────────────────────────────────────────────────────────────────────────┐
│  normalizeToHtml(htmlOrSlides)  OR  parseHtmlToCurriculum(html)            │
│  • Single pipeline consumes HTML                                          │
│  • pptx: convert slide XML → HTML (tables, text, structure)                │
└────────────────────────────────┬─────────────────────────────────────────┘
                                 │
                                 ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  parseHtmlToCurriculum(html)  →  { dayTitle, technology, lessons[] }       │
│  • cheerio/DOM-based                                                        │
│  • Tables → whiteboardDiagram or tableContent by context                    │
│  • Shared logic for docx and pptx-derived HTML                             │
└────────────────────────────────┬─────────────────────────────────────────┘
                                 │
                                 ▼
                    toCurriculumEntry() → parsed-curriculum.json
```

**PPTX → HTML strategy:** Use `node-pptx-parser` or `pptx-content-extractor` to get slide text + tables, then build HTML strings (e.g. `<h2>Slide Title</h2><table>...</table>`) so the same `parseHtmlToCurriculum` handles both.

### Option A: HTML-first parsing (recommended)

Parse HTML directly instead of converting to markdown first. This avoids lossy conversion and keeps structure.

```
Word  →  mammoth  →  HTML  →  parseHtmlToLessons(html)
                                    |
                                    • Use DOM/cheerio to walk structure
                                    • Track current lesson by last ## Lesson
                                    • Detect blocks by semantic context:
                                      - <table> after "whiteboard"/"diagram" → whiteboardDiagram
                                      - <table> otherwise → tableContent
                                    • Support multiple label variants
```

**Benefits:**

- No intermediate markdown; fewer failure points
- Can inspect preceding text to classify tables (diagram vs data)
- Better handling of nested/irregular structures

### Option B: Improve markdown pipeline

Keep HTML → markdown → parse, but tighten conversion and parsing:

1. **Diagnostic script** – dump mammoth HTML for a sample docx to inspect real structure
2. **Broader label matching** – `Whiteboard`, `Diagram`, `Whiteboard diagram`, `Table`
3. **Context-aware table classification** – small table / single cell after “diagram” → whiteboard
4. **Preserve docx in place** – don’t move to `done/` on first parse; use a “processed” flag instead

### Option C: Hybrid – two-phase

1. Phase 1: Parse HTML directly for tables and whiteboards (cheerio or regex blocks)
2. Phase 2: Keep markdown pipeline for the rest (description, quiz, key points)

---

## 4. Recommended Implementation Plan

### Phase 1: Diagnostics (no code changes to parser)

1. Create `scripts/dump-docx-html.js`:
   - Accept a docx path (e.g. from `content-inbox/done/`)
   - Run mammoth, write raw HTML to `content-inbox/output/debug-{name}.html`
   - Optionally run `htmlToMarkdown` and write `debug-{name}.md`
2. Run on a real docx (e.g. Java Full Stack) and inspect:
   - How tables appear (tags, nesting)
   - Where “Whiteboard” / “Table” labels appear
   - Whether diagrams are tables, `<pre>`, or something else

### Phase 2: HTML-first parser

1. Add `parseHtmlToCurriculum(html, sourceFile)` using `cheerio`:
   - Find all `h1`, `h2` (days/lessons)
   - Split content into lesson blocks by `h2`
   - For each block:
     - Find `<table>` elements
     - Check preceding siblings for text containing “whiteboard”, “diagram”
     - If match → whiteboardDiagram; else → tableContent
     - Extract `<strong>Label:</strong>` and map to lesson fields
2. In `parse-inbox`, branch: if `.docx`, use `parseHtmlToCurriculum(mammothHtml)` instead of `parseMarkdown(htmlToMarkdown(...))`
3. Deprecate or keep `htmlToMarkdown` + `parseMarkdown` for `.md` files

### Phase 3: PowerPoint support (pptx)

1. Add `scripts/pptx-to-html.js` (or `parsePptx()` in parser):
   - Use `node-pptx-parser` or `pptx-content-extractor` to extract slides
   - For each slide: extract text, tables (`<a:tbl>` → HTML `<table>`)
   - Build HTML string: `<h2>Slide N: {title}</h2><p>...</p><table>...</table>`
   - Convention: 1 slide = 1 lesson, or configurable (e.g. first slide = day title)
2. In `parse-inbox`, add branch: if `.pptx`, call `pptxToHtml()` then `parseHtmlToCurriculum(html)`
3. Create `scripts/dump-pptx-html.js` for diagnostics (like dump-docx-html)

### Phase 4: Legacy .ppt (optional)

- `.ppt` (binary) requires LibreOffice (`soffice --headless`), Pandoc, or cloud API
- Defer until pptx is working; document as future enhancement

### Phase 5: Robustness

1. Add label aliases for whiteboard: `Whiteboard`, `Diagram`, `Whiteboard diagram`, `Visual`
2. Add heuristics: 1–2 row tables or tables with many merged cells → prefer whiteboard
3. Update `create-word-template.js` to include explicit **Whiteboard diagram:** and **Table:** sections
4. Add a “re-parse” mode: copy from `done/` back to inbox, or add `--reparse` flag to process `done/` as well

---

## 7. File Changes Summary

| File | Change |
|------|--------|
| `scripts/dump-docx-html.js` | New – diagnostic dump of mammoth HTML |
| `scripts/dump-pptx-html.js` | New – diagnostic dump of pptx extraction (Phase 3) |
| `scripts/pptx-to-html.js` | New – convert pptx slides to HTML for unified parser |
| `scripts/parse-html.js` | New – HTML-first parser (or extend `parser.js`) |
| `parser.js` | Add `parseHtmlToCurriculum`, optionally keep existing for `.md` |
| `parse-inbox.js` | Add `.pptx` support; use HTML parser for docx/pptx; optionally `--reparse` |
| `create-word-template.js` | Add Whiteboard and Table sections |
| `PARSING_REDESIGN.md` | This document |

---

## 8. Quick Wins (can do now)

1. **Run diagnostics** – add and run `dump-docx-html` on one docx
2. **Broader labels** – in `parseMarkdown`, expand `low.includes('whiteboard')` to also match `diagram`, `whiteboard`
3. **Re-parse workflow** – document or script: copy docx from `done/` to inbox, then `parse-inbox`
4. **Template** – add **Whiteboard diagram:** and **Table:** to `create-word-template.js` so new content follows the expected pattern

---

## 9. Success Criteria

- [ ] Tables from Word appear in the Tables section of lessons
- [ ] Whiteboard diagrams from Word appear in the Whiteboard section
- [ ] Multiple tables per lesson are supported
- [ ] Re-parsing existing docx is straightforward (copy back or `--reparse`)
- [ ] New content via template includes Whiteboard and Table sections by default
- [ ] **pptx:** PowerPoint (.pptx) files parse and produce lessons with tables/diagrams
- [ ] **ppt:** Legacy .ppt support documented (implementation optional)
