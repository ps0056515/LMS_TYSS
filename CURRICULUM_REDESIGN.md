# Curriculum Redesign — Finding the Right Lesson (Highest Priority)

*Based on patterns from Physics Wallah, Khan Academy, Unacademy, Vedantu, and DIKSHA*

---

## Current Flow vs. Target Flow

| Current | Target (PW / Khan Academy style) |
|--------|----------------------------------|
| Hub → Pick category → Expand → Pick track → Learn → Sidebar (Module 1, 2…) | Goal first → Subject/Track → **Chapter/Topic** → Lesson |
| No search | **Global search** (lessons, topics, keywords) |
| "Module 1: Day 1" (generic) | **Chapter/Topic names** (e.g. "REST APIs", "Spring Core") |
| Deep in track before seeing lessons | **Syllabus preview** before entering track |
| Continue = first incomplete | **Today's class** / **Resume** / **Jump to chapter** |

---

## Patterns from Physics Wallah, Khan Academy, Unacademy

### 1. Physics Wallah (PW)
- **Batch / Goal first**: JEE, NEET, Class 10, etc. → Content filters to that syllabus
- **Today's Classes**: Prominent card for "what's scheduled today" — reduces decision fatigue
- **Subject → Chapter → Lecture**: NCERT-aligned (Physics Ch.1, Ch.2…) — students know where they are
- **Library**: Browse by subject, chapter, topic
- **Lecture Planner / Weekly Schedule**: Calendar view for trainers and students
- **My Batches**: Quick access to enrolled content
- **13,700+ videos** organized by chapter — findability via clear hierarchy

### 2. Khan Academy
- **Explore menu**: Domain (Math) → Course → Unit → Lesson
- **Search bar**: Find courses, units, lessons by keyword
- **My Courses** (pin up to 9): Customizable quick access
- **Resume Learning**: Automatic "continue where you left off"
- **Unit titles**: Descriptive ("Trigonometry") not generic ("Module 3")

### 3. Unacademy / Vedantu
- **Exam goal first**: JEE, NEET, UPSC → syllabus-based content
- **Topic-wise** organization within subject
- **Search + browse** within app

### 4. DIKSHA (Govt India)
- **Course → Unit → Sub-units → Content**
- **Keywords** for discovery
- **Lesson plans** as navigable structure

---

## Changes Required for Curriculum Redesign

### P0 — Finding the Right Lesson (Highest Priority)

#### 1. Global Search for Lessons
**Problem**: Users cannot search "REST API", "Spring", "JDBC" to find the lesson.  
**Solution**:
- Add a **global search bar** (Hub + Learn platform header)
- Search across: lesson titles, module/day titles, topic keywords, skill path names
- Results: direct links to lesson (`/app/learn/:track?day=X&lesson=Y`)
- Backend: `GET /api/lessons/search?q=rest` returning matching lessons with track, day, lesson index

#### 2. Syllabus / Chapter Taxonomy
**Problem**: "Day 1", "Module 2" are not meaningful. Students think in topics (REST, Spring, OOP).  
**Solution**:
- Add **chapter/topic** level: `{ chapter: "REST APIs", topics: ["REST basics", "Spring REST", "…"] }`
- Option A: Map each day to a chapter name (Day 5 → "REST APIs")
- Option B: Add `chapter` and `topic` fields to lessons; group curriculum by chapter in UI
- Display: "Chapter 3: REST APIs → Lesson 2: Spring REST Controller" (breadcrumb-style)

#### 3. Syllabus Preview Before Entering Track
**Problem**: User must open the track to see what's inside. No way to "peek" at the full curriculum.  
**Solution**:
- On Hub track card: **"View Syllabus"** link (expand or modal)
- Show: Chapter 1, Chapter 2… with lesson counts; total hours
- Click chapter → expand lessons; click lesson → go directly to `/app/learn/:track?day=X&lesson=Y`
- Same as PW's "Library" or Khan's unit overview — browse before committing

#### 4. Jump to Lesson from Hub
**Problem**: "Continue" goes to track home; no way to jump to a specific lesson from Hub.  
**Solution**:
- In "Today's Learning" / "Continue": show lesson title + **direct link** (not just track)
- When expanding a track: show first 3–5 lessons with direct links
- "Resume" = last visited lesson (store in localStorage or backend), not just "first incomplete"

#### 5. Breadcrumbs and Context
**Problem**: When viewing a lesson, user loses sense of where they are in the curriculum.  
**Solution**:
- Breadcrumb: `Java Full Stack > Chapter 3: REST APIs > Lesson: Spring REST Controller`
- Always visible in header or above content
- Click any segment to navigate up (e.g. back to chapter list)

#### 6. Today's Class / Schedule (Trainer + Student)
**Problem**: Trainers need "what am I teaching today?" Students need "what's my class today?"  
**Solution**:
- Add optional **schedule** metadata: `{ scheduledDate: "2026-02-17", batch: "Batch A" }`
- "Today's Class" section: filter lessons by `scheduledDate === today`
- Trainers: Admin → "My schedule" or "Today's lessons" → quick access to edit
- Students: Hub → "Today's class" card when schedule exists

---

### P1 — Navigation UX

#### 7. CourseNavigator Improvements
- Replace "Module 1 of 12" with **chapter/topic name** when available
- Collapsible chapters; expand current chapter by default
- **"On this page"** mini-TOC for long lessons (like cheat sheets navigator)
- Search within track (filter sidebar by keyword)

#### 8. Role / Goal First (Already Started)
- "Start by role" chips are good — ensure they **restructure** the view (show only those tracks) and add **role-specific "recommended first"** lesson when starting

#### 9. Pin / Favourite Tracks
- Allow pinning up to 5–9 tracks (Khan's "My Courses")
- Show pinned tracks at top of Hub
- Reduces scrolling for returning users

#### 10. Unit/Chapter-Level Progress
- Show progress per chapter, not just overall
- "Chapter 3: 2/5 lessons done" — helps user pick "finish this chapter"

---

### P2 — Data Model and API

#### 11. Curriculum Schema Additions
```
day: {
  day: 5,
  title: "REST APIs",
  chapter: "REST APIs",        // NEW: for grouping
  chapterOrder: 3,            // NEW: for ordering
  lessons: [...]
}

lesson: {
  ...
  topic: "Spring REST Controller",  // NEW: for search
  keywords: ["rest", "spring", "controller"]  // NEW: optional search boost
}
```

#### 12. Search API
```
GET /api/lessons/search?q=rest+api
→ { lessons: [{ track, day, lessonIndex, title, snippet }] }
```

#### 13. Syllabus API
```
GET /api/lessons/syllabus?skillPath=Java+Full+Stack
→ { chapters: [{ chapter, lessons: [{ day, lessonIndex, title }] }] }
```
- Used for "View Syllabus" on Hub and syllabus preview modal

---

### P3 — Trainer-Facing (Daily Content Edits)

#### 14. Schedule-First Admin View
- Admin → "Schedule" or "Today's lessons"
- Filter by date, batch, track
- One-click to ContentReview for that lesson
- Use `contentOwners.json` to show "My lessons" first

#### 15. Calendar / Lecture Planner
- Optional: Weekly calendar view of scheduled lessons
- Export for trainers (PDF, print)

---

## Implementation Order (Recommended)

| Phase | Deliverables |
|-------|--------------|
| **Phase 1** | Global search API + UI, syllabus preview on track cards, direct lesson links from Hub |
| **Phase 2** | Chapter/topic taxonomy in curriculum, breadcrumbs, CourseNavigator chapter names |
| **Phase 3** | Today's class / schedule, Admin schedule view |
| **Phase 4** | Pin tracks, chapter-level progress, search within track |

---

## Summary: Top 5 Changes for "Finding the Right Lesson"

1. **Global search** — Search "REST", "Spring" → get lesson links.
2. **Syllabus preview** — See full chapter/lesson list before opening track; click to jump.
3. **Chapter names** — Replace "Module 1" with "REST APIs", "Spring Core", etc.
4. **Direct lesson links** — From Hub, "Continue" and track expansion go to specific lesson, not track home.
5. **Breadcrumbs** — Track → Chapter → Lesson always visible.

These align with Physics Wallah's "batch → subject → chapter → lecture" and Khan Academy's "search + explore + resume" patterns.
