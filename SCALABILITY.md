# SkillForge Scalability Guide

**Target:** 500+ concurrent students across multiple centers in India.

This document assesses the current architecture and outlines a phased path to production-grade scale.

---

## Current Architecture Assessment

### ✅ What Works Well Today

| Component | Status | Notes |
|-----------|--------|-------|
| **JWT Auth** | ✅ Scalable | Stateless; no server-side session store. Works across multiple backend instances. |
| **Curriculum API** | ✅ Scalable | In-memory merge from files + DB; read-heavy, no DB for lesson content. |
| **Frontend** | ✅ Scalable | Static React SPA; can be CDN-hosted for low latency across India. |
| **AI (Anthropic)** | ✅ External | API calls are async; bottleneck is Anthropic's rate limits, not your server. |
| **Health Check** | ✅ Present | `/health` for load balancer probes. |

### ⚠️ Bottlenecks for 500 Concurrent Users

| Component | Risk | Reason |
|-----------|------|--------|
| **SQLite** | 🔴 High | Single-writer, file-based. 500 concurrent writes (progress, auth, practice) will cause lock contention and slow responses. |
| **In-Memory Cache** | 🟡 Medium | `cacheService` uses `Map()`; lost on restart; doesn't share across multiple Node instances. |
| **Code Execution** | 🔴 High | Spawns `javac`/`java`/`python` per request. CPU-heavy, blocks event loop; 50+ concurrent executions will degrade all requests. |
| **Single Process** | 🟡 Medium | One Node process; no clustering; single point of failure. |
| **No Rate Limiting** | 🟡 Medium | Auth and AI endpoints vulnerable to abuse; one center could exhaust resources. |
| **bcrypt (SALT_ROUNDS=10)** | 🟢 OK | Acceptable; higher rounds = slower login under load. |

---

## Phased Migration Path

### Phase 1: Quick Wins (1–2 days)

**Goal:** Support ~100–200 concurrent users with minimal changes.

1. **Enable Node clustering** ✅ Implemented
   - Run `npm run start:cluster` to spawn workers (one per CPU core minus one).
   - Distributes load; SQLite can still be a bottleneck but improves throughput.

2. **Add rate limiting** ✅ Implemented
   - Install `express-rate-limit`.
   - Apply to `/api/auth/*` (e.g. 10 req/min per IP) and `/api/chat/*` (e.g. 30 req/min per user).

3. **SQLite WAL mode** ✅ Implemented
   - Enabled in `backend/db/database.js`.
   - Improves concurrent read performance; slight improvement for writes.

4. **Code execution queue**
   - Limit concurrent code runs (e.g. max 10 at a time); queue the rest.
   - Prevents CPU saturation from Labs.

### Phase 2: Database Migration (1–2 weeks)

**Goal:** Remove SQLite as the primary bottleneck.

1. **Migrate to PostgreSQL (or MySQL)**
   - Use `pg` or `mysql2` with connection pooling.
   - Single PostgreSQL instance can handle 500 concurrent users with proper pooling (e.g. `pg-pool` with 20–50 connections).

2. **Schema parity**
   - Migrate: `users`, `progress`, `achievements`, practice attempts, feedback, etc.
   - Use a migration tool (e.g. `node-pg-migrate`, Knex.js) for reproducibility.

3. **Connection string**
   - Use `DATABASE_URL` env var for easy swap (local SQLite for dev, PostgreSQL for prod).

### Phase 3: Caching & Resiliency (1 week)

**Goal:** Support 500+ users with good performance.

1. **Redis for cache**
   - Replace in-memory `cacheService` with Redis.
   - Use `ioredis` or `redis` npm package.
   - Share cache across all Node instances; survive restarts.

2. **Code execution offload**
   - Option A: Dedicated worker pool (separate service) for Java/Python execution.
   - Option B: Use a code execution API (e.g. Piston, Judge0) instead of local `exec()`.

3. **Connection pooling**
   - Ensure DB pool size is tuned (e.g. `max: 20` per instance; 4 instances → 80 total connections to Postgres).

### Phase 4: Production Deployment (India)

**Goal:** Low latency for users in multiple Indian centers.

1. **Region**
   - Deploy backend + DB in a single region (e.g. `ap-south-1` Mumbai for AWS, or equivalent for Azure/GCP).
   - Keeps DB and app close; 500 users from across India is fine for one region.

2. **Frontend**
   - Serve static build via CDN (CloudFront, Cloudflare, etc.) with edge locations in India.
   - Reduces latency for JS/CSS/assets.

3. **Load balancer**
   - Put 2–4 Node instances behind a load balancer.
   - Health checks on `/health`.

4. **Env hardening**
   - `JWT_SECRET`: Strong random value, never default.
   - `NODE_ENV=production`
   - `ANTHROPIC_API_KEY`: Set; consider per-user or tiered limits.

---

## Summary: Is It Scalable?

| Scale | Current Setup | After Phase 1 | After Phase 2 | After Phase 3 |
|-------|---------------|---------------|---------------|---------------|
| ~50 users | ✅ Likely OK | ✅ | ✅ | ✅ |
| ~100 users | ⚠️ Marginal | ✅ | ✅ | ✅ |
| ~200 users | ❌ Risky | ⚠️ | ✅ | ✅ |
| **500 users** | ❌ Not ready | ❌ | ⚠️ | ✅ |

**Recommendation:** Plan for **Phase 2 (PostgreSQL)** before scaling to 500 concurrent users. Phase 1 buys time; Phase 2 is the real enabler. Phase 3 adds headroom and resilience.

---

## Checklist Before Going Live

- [ ] Migrate from SQLite to PostgreSQL
- [ ] Add rate limiting on auth and AI endpoints
- [ ] Enable Node clustering or run multiple instances
- [ ] Use Redis (or similar) for shared cache
- [ ] Queue or offload code execution
- [ ] Deploy backend in India region (e.g. ap-south-1)
- [ ] CDN for frontend static assets
- [ ] Set strong `JWT_SECRET` and secure env vars
- [ ] Monitor: response times, DB connections, error rates
