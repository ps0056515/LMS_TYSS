# Content Enrichment Guide

**Purpose:** Make lesson content substantive—not just bullet points and one-liners. Learners need context, scenarios, and explanations.

---

## Rich Content Pattern (Applied to async/await, RAG, Docker, React, FastAPI)

Every lesson should include:

| Section | Minimum | Example |
|---------|---------|---------|
| **Scenario** | 2–4 sentences | "You're building a dashboard that aggregates data from 4 microservices. Fetching sequentially takes 2+ seconds. Async Python is the answer." |
| **Description** | 2–3 paragraphs | Explain the concept, when/why to use it, key ideas. |
| **Key points** | 4–6 bullets, 1–2 sentences each | "Use async def and await for non-blocking I/O. Any function that awaits must be async; call it with await from another async function." |
| **Summary** | 2 short paragraphs | Recap + when to use vs alternatives. |
| **Pitfalls** | 3–4 with brief explanations | "Using await in sync code—await must be inside async def. You cannot await from a normal function." |
| **Industry context** | 2–3 sentences | "FastAPI is async-native; Django added async views in 3.1. Production services use async for high-throughput APIs." |
| **Progressive levels** | 3 levels | Level 1: Core concept. Level 2: Real-world application. Level 3: Edge cases. |

---

## How to Enrich Content

### Option 1: AI Script (Bulk Enrichment)

Run from `backend/`:

```bash
# Preview sparse lessons
npm run enrich-content -- --dry-run

# Enrich all sparse lessons (requires ANTHROPIC_API_KEY)
npm run enrich-content

# Enrich only first 10
npm run enrich-content -- --limit 10

# Enrich only a specific technology
npm run enrich-content -- --technology "Python-Full-Stack"
```

The script updates `content-inbox/output/parsed-curriculum.json` directly.

### Option 2: Manual (Source Markdown)

1. Edit the `.md` file in `content-inbox/done/<Technology>/`
2. Add Scenario, expand Description/Summary/Key points/Pitfalls, Industry context, Progressive levels
3. Run a one-time script or manually patch `parsed-curriculum.json` to sync (parse-inbox skips done/ so re-parse won't run)

### Option 3: Manual (Direct JSON Patch)

Edit `content-inbox/output/parsed-curriculum.json` and update the lesson's `description`, `scenario`, `summary`, `keyPoints`, `pitfalls`, `industryContext`, `progressiveLevels`.

---

## Lessons Already Enriched

- **async/await and Concurrency** (Python)
- **Retrieval Augmented Generation** (AI)
- **Containerization with Docker** (DevOps)
- **React Fundamentals** (Frontend)
- **FastAPI for Modern APIs** (Python)

---

## Check Content Quality

After enriching, verify:

1. `description` has 2+ paragraphs (split by `\n\n`)
2. `scenario` is present and concrete
3. `keyPoints` items are 40+ chars with explanation
4. `pitfalls` items have brief explanations
5. `industryContext` and `progressiveLevels` are present
