# Simplilearn-Style Portal: Product Design

## 1. Vision & Goals

Transform SkillForge into a **Simplilearn-like learning portal** where students:

1. **Login** to a unified hub
2. **Explore** available courses / learning tracks
3. **Select** a course based on their goals
4. **Enter a dedicated platform** — a full-screen, fixed-path learning experience tailored to that course

The key idea: **Exploration first, immersion second.** Students browse and choose; once they select, they enter a focused, track-specific environment.

---

## 2. User Flows

### 2.1 High-Level Flow

```
Login → Explore Hub → Select Course/Track → Dedicated Learning Platform (fixed path)
                     ↑                          │
                     └── Change course ─────────┘
```

### 2.2 Flow Detail

| Step | Screen | Action |
|------|--------|--------|
| 1 | **Landing / Login** | Student signs in (email/password or OAuth) |
| 2 | **Explore Hub** | See all courses, skill paths, progress summaries |
| 3 | **Course Detail** (optional) | Preview syllabus, prerequisites, duration |
| 4 | **Enter Platform** | Click "Start" / "Continue" → full learning interface |
| 5 | **Learning Platform** | Fixed path: video + reading + code + quiz per lesson |
| 6 | **Switch Course** | Header/menu option to return to hub and pick another |

---

## 3. Information Architecture

### 3.1 Hub (Exploration Layer)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  SkillForge                                    [Notes] [Profile] [Logout] │
├─────────────────────────────────────────────────────────────────────────┤
│  LEARNING TRACKS                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Self Learning                                                    │   │
│  │  12% Completed  [▶ Continue]                                      │   │
│  │  Frontend Technologies · 207 days · Beginner → Advanced          │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Java Full Stack                                                  │   │
│  │  0% Completed  [▶ Start]                                         │   │
│  │  90 days · Intermediate                                            │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Python for Beginners                                             │   │
│  │  0% Completed  [▶ Start]                                         │   │
│  │  60 days · Beginner                                                │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  MY PROGRESS                                                             │
│  • 3 courses in progress                                                 │
│  • 47 lessons completed across all tracks                                │
│  • 🔥 5 day streak                                                       │
└─────────────────────────────────────────────────────────────────────────┘
```

**Hub Features:**
- List of **Learning Tracks** (skill paths / courses)
- Each card: name, progress %, duration, level, CTA (Start / Continue)
- Optional: filters (level, duration, technology)
- Optional: Assessment-based recommendations ("Recommended for you")

### 3.2 Dedicated Learning Platform (Post-Selection)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Python for Beginners · Self learning watched: 12%        [Notes] [Change Course] │
├──────────┬─────────────────────────────────────────────┬─────────────────────┤
│          │                                             │  SELF LEARNING       │
│ LEARNING │   VIDEO PLAYER                                │  VIDEOS              │
│ TRACK    │   ┌─────────────────────────────────────┐   │  ─────────────────── │
│          │   │                                     │   │  Lesson 0 Intro      │
│ Self     │   │   [Video content]                   │   │  Lesson 1 Python     │
│ learning │   │                                     │   │    1.1 Intro to Python ▶
│ 12%      │   │                                     │   │    1.2 Installation   │
│ ✓        │   └─────────────────────────────────────┘   │  Lesson 2 Basics     │
│          │   00:18 / 46:34                              │    2.1 Variables     │
│ Other    │                                             │    2.2 Functions     │
│ tracks   │   [Reading content below video]              │  ...                 │
│ (collapsed)                                             │                     │
└──────────┴─────────────────────────────────────────────┴─────────────────────┘
```

**Platform Layout (Simplilearn-like):**

| Column | Width | Content |
|--------|-------|---------|
| **Left** | Narrow (~200px) | Learning Track label, current track progress, collapsed nav to other tracks |
| **Center** | ~60% | Video player (when available) + lesson content (reading, tables, code, quizzes) |
| **Right** | ~280px | Curriculum list: lessons, sub-lessons, durations, progress indicators |

---

## 4. Screen-by-Screen Design

### 4.1 Hub Screen (Explore Courses)

**Purpose:** Let students browse and choose a learning track.

**Elements:**
- Hero: "Choose your learning path"
- Course/track cards with:
  - Title
  - Progress (if started)
  - Duration (days / weeks)
  - Level (Beginner / Intermediate / Advanced)
  - Prerequisites (if any)
  - CTA: "Start" or "Continue"
- Optional: search, filters
- Footer: streak, total lessons completed

### 4.2 Learning Platform Screen (Fixed Path)

**Purpose:** Immersive, sequential learning within one track.

**Top bar:**
- Course title + track progress (e.g. "Self learning watched: 12%")
- Notes icon
- "Change Course" / "Back to Hub" link

**Left sidebar:**
- Current track name + circular progress
- Expandable list of other tracks (to switch)
- Collapsed by default when in learning mode

**Center (main content):**
- Video-first when available (Design I)
- Scenario banner when present (Design D)
- Document content (headings, paragraphs, tables, diagrams, code)
- "Got it?" checkpoints (Design A)
- Examples, Exercise, Quiz, Resources tabs

**Right sidebar:**
- "Self learning videos" / "Curriculum"
- Expandable lesson list (Lesson 0, Lesson 1, 1.1, 1.2, …)
- Duration per lesson
- Progress bars (partial completion)
- Current lesson highlighted with play icon
- Click to scroll/navigate

**Footer / In-content:**
- Previous / Next lesson
- Mark as Complete

---

## 5. Data Model Implications

### 5.1 Courses / Learning Tracks

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | e.g. `frontend-tech`, `java-fullstack` |
| `name` | string | Display name |
| `description` | string | Short blurb for hub card |
| `days` | number | Total days/modules |
| `level` | string | Beginner / Intermediate / Advanced |
| `prerequisites` | string[] | Optional |
| `curriculum` | Day[] | Same structure as today (days with lessons) |

*Current `skillPathMapping` + curriculum merge already supports this.*

### 5.2 Student Progress (per track)

| Key | Value |
|-----|-------|
| `{userId}-{trackId}-progress` | `{ "1-0": { completed, quizScore }, ... }` |
| `{userId}-{trackId}-streak` | `{ streak }` |
| `{userId}-{trackId}-lastPosition` | `{ day, lesson }` |

### 5.3 "Whole New Platform" — Routing

To make the dedicated platform feel like a **separate app**:

- **Route:** `/learn/:trackId` or `/course/:trackId`
- **Behavior:** When navigated, load only that track’s curriculum; hide hub; show full platform layout
- **State:** `selectedTrack`, `currentDay`, `currentLesson` scoped to that track
- **Return:** "Change Course" → `/` or `/hub` → show exploration hub again

---

## 6. Feature Checklist

| Feature | Hub | Platform |
|---------|-----|----------|
| Login / Auth | ✓ | ✓ (inherited) |
| List courses / tracks | ✓ | — |
| Show progress per track | ✓ | — |
| Start / Continue CTA | ✓ | — |
| Video-first lesson | — | ✓ |
| Scenario banner | — | ✓ |
| Sticky TOC (curriculum) | — | ✓ |
| Scroll progress bar | — | ✓ |
| Reading time estimate | — | ✓ |
| "Got it?" checkpoints | — | ✓ |
| Notes | ✓ (global) | ✓ (per lesson) |
| Code editor | — | ✓ |
| Quiz / Assessment | — | ✓ |
| Change course | — | ✓ |

---

## 7. Implementation Phases

### Phase 1: Hub + Routing
- Add `/` or `/hub` as exploration screen
- Add `/learn/:trackId` for dedicated platform
- Redirect logged-in users: first visit → hub; direct link → platform

### Phase 2: Hub UI
- Course cards from `skillPaths`
- Progress per track from existing progress API
- Start / Continue buttons → navigate to `/learn/:trackId`

### Phase 3: Platform Layout
- Three-column layout (narrow left, wide center, curriculum right)
- Right sidebar: curriculum list from current track
- "Change Course" in header → back to hub

### Phase 4: Polish
- Responsive behavior (collapse sidebars on mobile)
- Track-specific theming (optional)
- Onboarding tooltip for first-time users

---

## 8. Wireframe Summary

```
HUB:
[Login] → [Course cards with progress] → [Select] → Platform

PLATFORM:
[Header: Course + progress + Notes + Change Course]
[Left: Track] [Center: Video + Content] [Right: Curriculum list]
[Footer: Prev | Mark Complete | Next]
```

---

## 9. Success Metrics

- **Exploration:** % of users who view 2+ course cards before selecting
- **Completion:** % of users who finish a track (or reach 80%+)
- **Switching:** % of users who change course at least once (indicates exploration is used)
- **Engagement:** Average time per session, checkpoint completion rate

---

## 10. Open Questions

1. **Assessment at hub?** Show assessment modal on first login, then recommend tracks?
2. **Certificates?** Track completion → unlock certificate (Simplilearn-style)?
3. **Multi-track in parallel?** Allow "Continue" on multiple tracks from hub?
4. **Mobile:** Full three-column layout or accordion/collapse?

---

## 11. Innovation Addendum — Full Roadmap

### 11.1 Adaptive Learning

| Feature | Description |
|---------|-------------|
| **Confidence rating** | After each lesson: "How confident are you?" (1–5). Low → suggest review. |
| **Skip / deep-dive** | Pre-lesson quiz to skip known material or route to advanced content. |
| **Personalized pacing** | System infers speed from completion times; suggests "Today: 3 lessons" or "Slow down." |

### 11.2 Skill Tree View

- Visual tree (game-style): nodes = modules, edges = prerequisites.
- States: locked → unlocked → mastered.
- Branches: Core path vs Electives.
- Clear path to target role (e.g. "Full-Stack Developer").

### 11.3 Job-Ready Pathways

- Role-based tracks: "Frontend Developer," "Backend Engineer," "Data Analyst."
- Each path: curriculum + portfolio projects + capstone + interview prep.
- Badges: "Job-ready: React Developer."
- Optional: link to real job postings.

### 11.4 Blended Modes

| Mode | Focus |
|------|-------|
| **Learn** | Default: reading + video. |
| **Code** | Heavy on exercises and projects. |
| **Review** | Spaced repetition, flashcards, quick quizzes. |
| **Listen** | Audio / podcast mode for commuters. |

Student selects mode per session or day.

### 11.5 Social & Accountability

- **Accountability partner** — Match with someone on same track.
- **Study sprints** — "Focus for 25 min" with others.
- **Discussion threads** — Per-lesson Q&A.
- **Leaderboards** — Optional per-track / per-cohort.

### 11.6 Learning in Flow of Work

- **VS Code extension** — "Explain this code," contextual tips.
- **Slack / Teams bot** — Daily nudges, "What's next?," quick quizzes.
- **Chrome extension** — Tips on docs / Stack Overflow.

### 11.7 Time-Boxed Challenges

- Weekly coding challenges ("Build X in 2 hours").
- Weekend hackathons.
- Sprint mode: complete 5 lessons in 7 days.
- Hall of Fame for challenge winners.

### 11.8 Portfolio-First Paths

- Start from project: "Build a to-do app" → lessons unlock as needed.
- Project-led vs course-led learning.
- Public portfolio page per student.

### 11.9 Mentor / Expert Layer

- Office hours / live Q&A.
- Async mentor feedback on projects.
- Paid 1:1 sessions (optional).

### 11.10 Employer / L&D Dashboard

- Assign tracks to teams, view skills gaps.
- Team analytics, certification paths.
- Enterprise SSO, pricing.

### 11.11 Today's Learning (Quick Win)

Personalized hub dashboard:

- "Continue where you left off" (any track).
- "Recommended next" (from last activity).
- "Quick win" — one 5‑min lesson.
- Streak, daily goal, optional Pomodoro timer.

---

## 12. Implementation Roadmap (All Innovations)

| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Hub + Routing (/hub, /learn/:trackId) | In progress |
| 2 | Today's Learning dashboard | Pending |
| 3 | Skill tree view | Pending |
| 4 | Blended modes (Learn/Code/Review/Listen) | Pending |
| 5 | Confidence rating + adaptive | Pending |
| 6 | Job-ready pathways + badges | Pending |
| 7 | Social (sprints, discussions, leaderboards) | Pending |
| 8 | Integrations (VS Code, Slack, Chrome) | Pending |
| 9 | Employer dashboard | Pending |

---

*Document version: 1.1 — Innovation addendum and full roadmap.*
