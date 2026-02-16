# SkillForge - AI-Powered Training Platform

A full-stack AI-powered coding training platform with video avatars, real-time code execution, and intelligent tutoring using Claude API and D-ID video generation.

## Technology Stack

### Backend
- Node.js 18+
- Express.js
- Anthropic Claude API SDK
- Axios, Better-SQLite3, CORS, dotenv

### Frontend
- React 18
- React Router DOM v6
- Axios
- Web Speech API

### APIs & Services
- Anthropic Claude API (AI chat)
- D-ID API (AI video avatars)

## Project Structure

```
training-platform/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── chat.js
│   │   ├── video.js
│   │   ├── codeExecution.js
│   │   └── lessons.js
│   ├── services/
│   │   ├── cacheService.js
│   │   └── analyticsService.js
│   └── data/
│       └── curriculum.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── data/
│   │   └── App.js
│   └── public/
└── README.md
```

## Setup Instructions

### 1. Backend Setup

```bash
cd training-platform/backend
npm install
cp .env.example .env
# Edit .env and add your API keys
npm run dev
```

### 2. Frontend Setup

```bash
cd training-platform/frontend
npm install
npm start
```

### 3. Environment Variables

Create `backend/.env` with:

```
PORT=5000
ANTHROPIC_API_KEY=sk-ant-...
DID_API_KEY=your_did_api_key_here
CODE_EXECUTION_TIMEOUT=10000
MAX_OUTPUT_LENGTH=5000
```

For CRA, optionally add `frontend/.env`:

```
REACT_APP_API_URL=http://localhost:5000/api
```

### Admin Dashboard

The CEO/admin dashboard provides analytics and deployment eligibility.

1. **Grant admin access:** In `backend/.env`, set `ADMIN_EMAIL=ceo@yourcompany.com` (must match an existing user).
2. **Restart the backend** so the migration runs and grants admin.
3. **Access:** Log in as that user → Admin link appears in the header → go to `/admin`.

**Features:** Overview KPIs, deployment-eligible learners (≥80% completion, avg quiz ≥70%), placement assessment distribution, learner list with drill-down, CSV export.

## API Endpoints

### Chat
- `POST /api/chat` - Main AI chat
- `POST /api/chat/lesson-intro` - Generate lesson introduction
- `POST /api/chat/explain-code` - Code explanation
- `POST /api/chat/debug-help` - Debug assistance

### Video
- `POST /api/video/generate` - Generate AI avatar video
- `GET /api/video/status/:talkId` - Check video status
- `POST /api/video/lesson-video` - Generate lesson video

### Code Execution
- `POST /api/execute/java` - Execute Java
- `POST /api/execute/sql` - Execute SQL (in-memory SQLite)
- `POST /api/execute/javascript` - Execute JavaScript

### Lessons
- `GET /api/lessons` - Full curriculum
- `GET /api/lessons/:day/:lesson` - Specific lesson

### Admin (requires admin role)
- `GET /api/admin/eligible` - Deployment-eligible learners
- `GET /api/admin/analytics` - KPIs and placement distribution
- `GET /api/admin/learners` - All learners
- `GET /api/admin/learners/:id` - Single learner detail

## Code Execution Requirements

- **Java**: Requires JDK installed and available in PATH
- **JavaScript**: Runs in Node.js VM sandbox
- **SQL**: Uses in-memory SQLite with sample products table

## Content Inbox & Parsed Curriculum

Trainers drop Word (.docx) or Markdown (.md) files into `content-inbox/`. The curriculum API merges v1 curriculum with parsed content.

- **Parse now:** `cd backend && npm run parse-inbox`
- **Parse on schedule:** `npm run parse-inbox:schedule` (runs every 60 min; pass interval: `node scripts/run-parse-inbox-scheduled.js 30`)
- **Test Word parse:** `node backend/scripts/test-docx-parse.js [path/to/file.docx]`

**Skill paths:** Edit `backend/data/skillPathMapping.json` to map technologies (e.g. Java, Docker) to skill paths (e.g. "Java Full Stack Developer").

## Testing Checklist

- [ ] Backend server starts (`npm run dev` in backend)
- [ ] Frontend loads (`npm start` in frontend)
- [ ] Health check: http://localhost:5000/health
- [ ] Curriculum loads from API (v1 + parsed inbox)
- [ ] Navigation between lessons works
- [ ] AI chat responds (requires ANTHROPIC_API_KEY)
- [ ] Generate Video works (requires DID_API_KEY)
- [ ] Code editor runs Java/SQL/JavaScript
- [ ] Speech synthesis works (browser-dependent)
- [ ] Progress tracking persists during session
