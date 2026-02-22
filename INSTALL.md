# SkillForge - Fresh Install on New Laptop

Step-by-step guide to install and run the platform from scratch.

## Prerequisites

1. **Node.js 18+** — [Download](https://nodejs.org/) (LTS recommended)
2. **Git** — [Download](https://git-scm.com/)
3. **JDK** (optional) — For in-browser Java code execution. [OpenJDK](https://adoptium.net/) or Oracle JDK.

## 1. Get the Code

```bash
# If you have the repo on Git:
git clone <your-repo-url> training-platformv0.1
cd training-platformv0.1

# Or copy the project folder to your laptop via USB/cloud.
```

## 2. Backend Setup

```bash
cd backend
npm install
```

### Environment Variables

Create `backend/.env` (copy from example):

```bash
# Windows (PowerShell)
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

Edit `backend/.env` and set:

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Default 5000 |
| `ANTHROPIC_API_KEY` | For AI | Get from [console.anthropic.com](https://console.anthropic.com/) — needed for chat, Help Bot, interviews |
| `JWT_SECRET` | Production | Strong secret for auth; dev has a default |
| `ADMIN_EMAIL` | Optional | Email to grant admin (e.g. `you@example.com`) |
| `DID_API_KEY` | Optional | For AI video avatars |
| `CODE_EXECUTION_TIMEOUT` | No | Default 5000 ms |
| `MAX_OUTPUT_LENGTH` | No | Default 5000 chars |

Minimum for local dev:

```
PORT=5000
ANTHROPIC_API_KEY=sk-ant-api03-...
ADMIN_EMAIL=your@email.com
```

### Start Backend

```bash
npm start
```

You should see: `🤖 SkillForge Backend running on http://localhost:5000`

## 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

Frontend runs at **http://localhost:3000** and proxies API requests to the backend.

### Optional: Frontend .env

Only needed if backend is on a different host/port:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## 4. First Run

1. Open **http://localhost:3000**
2. Click **Get Started** or **Register**
3. Create an account
4. If you set `ADMIN_EMAIL`, that user gets admin access after first login (backend may need restart)

## 5. Production Build (Single Server)

```bash
# Build frontend
cd frontend
npm run build

# Backend serves the build from backend/../frontend/build
cd ../backend
npm start
```

Visit **http://localhost:5000** — backend serves both API and frontend.

## 6. Database

- Uses **SQLite** (`backend/data/training.db`)
- Migrations run automatically on backend startup
- No manual DB setup required

## 7. Content & Curriculum

- Curriculum comes from `backend/data/*` and `content-inbox/output/parsed-curriculum.json`
- To parse new content: `cd backend && npm run parse-inbox`
- Skill paths: edit `backend/data/skillPathMapping.json`

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `EADDRINUSE` (port in use) | Kill process on port 5000, then restart backend |
| Help Bot says "couldn't get response" | Set `ANTHROPIC_API_KEY` in `backend/.env`; restart backend |
| API 404/CORS | Ensure backend runs on 5000; frontend proxy points to 5000 |
| Java execution fails | Install JDK and ensure `java` is in PATH |

## Quick Reference

| Command | Where | Purpose |
|---------|-------|---------|
| `npm start` | backend | Start API server |
| `npm start` | frontend | Start dev server |
| `npm run build` | frontend | Production build |
| `npm run parse-inbox` | backend | Parse content-inbox to curriculum |
