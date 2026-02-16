# Complete Near-Term & Medium-Term Implementation Plan

**All technologies · Whiteboard-first format · Full detail**

## ✅ Implementation Status (Completed)

| Item | Status |
|------|--------|
| Parser: **Whiteboard diagram** support | ✅ Done – `**Whiteboard diagram:**` + code block in .md |
| Template & Trainer guide | ✅ Done – sample-lesson.md, _TRAINER_GUIDE.md |
| Java: whiteboard (3-1, 3-2, 4-1, 4-2, 5-1, 5-2) | ✅ Done |
| Java: Days 11–12 (JPA, Full Stack Project) | ✅ Done |
| Python, Frontend, DevOps, Cloud, AI, UX: foundational days 20–28 | ✅ Done |
| Parsed content: whiteboard on 8 key lessons | ✅ Done – add-whiteboard-to-parsed.js |
| Video scripts reference | ✅ Done – content-inbox/VIDEO_SCRIPTS.md |

---

## Format Used

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| **Near-term** | 1–2 weeks | Content polish, video scripts, admin verification |
| **Medium-term** | 2–4 weeks | Curriculum extension, whiteboard diagrams, exercises |

---

# 1. Java Full Stack

## Near-Term (1–2 weeks)

### 1.1 Content Polish
| Lesson ID | Lesson Title | Action |
|-----------|---------------|--------|
| 3-1 | Classes and Objects | Add whiteboard diagram: Class as blueprint, Object as instance with fields in memory boxes |
| 3-2 | Inheritance & Polymorphism | Add whiteboard diagram: Inheritance hierarchy (Person → Employee) |
| 4-1 | Arrays and ArrayList | Add whiteboard diagram: Array vs ArrayList memory layout (fixed vs dynamic) |
| 4-2 | Exception Handling | Add whiteboard diagram: try → catch → finally flow, stack unwinding |
| 5-1 | SQL Basics | Add whiteboard diagram: SELECT flow (FROM → WHERE → SELECT), table relationships |

**Whiteboard diagram example for 3-1 (Classes & Objects):**
```
CLASS vs OBJECT (Blueprint vs Instance)
─────────────────────────────────────────────
  class Person {           Person p = new Person("Alice", 30);
    String name;    →      ┌─────────────────┐
    int age;               │ name: "Alice"   │
    Person(n,a){...}       │ age: 30         │
  }                        └─────────────────┘
   (blueprint)                   (instance)
```

### 1.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| 1-2 Variables | Draw stack vs heap. "Primitive: value in variable. Reference: pointer to heap." | 3 min |
| 2-1 Loops | Draw for-loop flow on whiteboard. "Init → Condition → Body → Update → repeat." | 4 min |
| 5-2 JDBC | Draw Java → Driver → DB. "Connection, Statement, ResultSet. Always close." | 4 min |

**Sample script (Variables):**
```
[INTRO – 20 sec]
"Today we'll see how Java stores variables. Primitives live on the stack; references point to the heap."

[MAIN – 2 min]
"Here's int x = 5. One box, value 5."
"Here's String s = "hello". The variable holds an address. The object lives on the heap."

[OUTRO – 15 sec]
"Remember: primitives = value in variable. References = address to heap object. Next: control flow."
```

### 1.3 Admin Dashboard Verification
- [ ] Confirm ADMIN_EMAIL in backend/.env matches CEO account
- [ ] Restart backend, log out/in, verify Admin link visible
- [ ] Export CSV of eligible learners, verify columns

---

## Medium-Term (2–4 weeks)

### 1.4 Curriculum Extension
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| 11 | Spring Data JPA | JPA Entities (11-1), Repositories & Queries (11-2) | Entity ↔ Table mapping, Repository pattern |
| 12 | Full Stack Project | Project Setup (12-1), REST CRUD + Frontend (12-2) | End-to-end flow: Browser → API → DB |

**Day 11-1 whiteboard:**
```
JPA ENTITY ↔ TABLE
─────────────────────────────────────────────
  @Entity                CREATE TABLE products (
  class Product {    →      id INT PRIMARY KEY,
    Long id;                  name VARCHAR(100),
    String name;              price DECIMAL
    BigDecimal price;       );
  }
```

**Day 12 whiteboard:**
```
FULL STACK FLOW
─────────────────────────────────────────────
  Browser → React → REST API → Service → JPA → MySQL
```

### 1.5 Additional Whiteboard Diagrams
- Day 7-1 Inheritance: Add constructor chain (super() flow)
- Day 8-1 PreparedStatement: Add ? placeholder binding diagram
- Day 10-2 DI: Add Spring container bean wiring diagram

### 1.6 Resolve Day 6 Overlap
- Rename Day 6 to "HashMap & Collections Deep Dive" or merge 6-1 with 4-1 content
- Ensure Day 6-1 adds new angle (e.g., HashMap internals, iteration patterns) vs 4-1

---

# 2. Python Full Stack

## Near-Term (1–2 weeks)

### 2.1 Content Polish (parsed content exists: Django, Flask, FastAPI, etc.)
| Source File | Lesson | Action |
|-------------|--------|--------|
| Python-Full-Stack/Django.md | Django basics | Add whiteboard diagram: MTV (Model-Template-View) flow |
| Python-Full-Stack/Flask.md | Flask routing | Add whiteboard diagram: Request → Route → View → Response |
| Python-Full-Stack/FastAPI.md | FastAPI setup | Add whiteboard diagram: Path → Endpoint → Pydantic → JSON |

**Whiteboard example (Django MTV):**
```
DJANGO MTV
─────────────────────────────────────────────
  Request → URL Router → View (logic)
                          │
                    ┌─────┴─────┐
                    ▼           ▼
              Model (DB)    Template (HTML)
```

### 2.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| Python basics (variables, types) | Draw list vs dict in memory. "List: indexed. Dict: key→value." | 3 min |
| Flask/FastAPI first endpoint | Draw Request → Route → return. "One decorator = one URL." | 4 min |
| SQLAlchemy ORM | Draw Python class ↔ DB table. "Session.add, commit, query." | 4 min |

### 2.3 Admin Verification
- Same as Java: ADMIN_EMAIL, Admin link, CSV export

---

## Medium-Term (2–4 weeks)

### 2.4 Curriculum Extension (add to content-inbox or curriculum.js)
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| Py-1 | Python Fundamentals | Variables (Py-1-1), Functions & Lists (Py-1-2) | Memory model, list indexing |
| Py-2 | Django/Flask Basics | First app (Py-2-1), Routes & Templates (Py-2-2) | Request/response flow |
| Py-3 | FastAPI & Async | FastAPI setup (Py-3-1), Async endpoints (Py-3-2) | Async event loop |
| Py-4 | SQLAlchemy & Testing | ORM models (Py-4-1), pytest basics (Py-4-2) | Session lifecycle |

**Python variables whiteboard:**
```
PYTHON REFERENCE MODEL
─────────────────────────────────────────────
  a = [1, 2, 3]     b = a
  ┌──────┐         ┌──────┐
  │  a   │────┐    │  b   │────┐
  └──────┘    │    └──────┘    │
              └──────► [1,2,3]  ◄────┘
                       (same list)
```

### 2.5 Add Whiteboard to Parsed Lessons
- Parse supports custom sections; add **Whiteboard:** block to template
- Or: extend parser to read `**Whiteboard diagram:**` and map to `whiteboardDiagram`

---

# 3. Frontend Technologies

## Near-Term (1–2 weeks)

### 3.1 Content Polish (parsed: HTML, CSS, JS, React, Vue, Angular, TypeScript, Next.js)
| Source File | Lesson | Action |
|-------------|--------|--------|
| Frontend-Technologies/HTML.md | HTML structure | Add whiteboard: DOM tree (html → body → div → p) |
| Frontend-Technologies/CSS.md | Cascade & specificity | Add whiteboard: Specificity calc (0,0,1,0 vs 0,1,0,0) |
| Frontend-Technologies/JavaScript.md | Variables & events | Add whiteboard: Event loop, call stack |
| Frontend-Technologies/React.md | Components & state | Add whiteboard: Component tree, props down / events up |

**DOM tree whiteboard:**
```
DOM TREE
─────────────────────────────────────────────
  <html>
    └─ <body>
         └─ <div id="app">
              └─ <h1>Title</h1>
              └─ <p>Text</p>
```

**React props/state whiteboard:**
```
REACT: PROPS DOWN, EVENTS UP
─────────────────────────────────────────────
  Parent (state)          Child
  ┌─────────────┐       ┌─────────────┐
  │ count: 5    │──────►│ props.count │
  │ setCount    │       └──────┬──────┘
  └──────▲──────┘              │
         │ onClick()           │
         └─────────────────────┘
```

### 3.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| HTML structure | Draw DOM tree. "Parent-child. Block vs inline." | 3 min |
| JavaScript events | Draw event loop. "Click → callback → stack." | 4 min |
| React components | Draw tree, props flow. "State lives in parent." | 4 min |

### 3.3 Admin Verification
- Same as above

---

## Medium-Term (2–4 weeks)

### 3.4 Curriculum Extension
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| FE-1 | HTML & CSS | HTML structure (FE-1-1), CSS basics (FE-1-2) | DOM, box model |
| FE-2 | JavaScript | Variables (FE-2-1), Functions & Events (FE-2-2) | Call stack, event loop |
| FE-3 | React | Components (FE-3-1), Hooks (FE-3-2) | Component tree, useState |
| FE-4 | TypeScript & Next.js | TypeScript types (FE-4-1), Next.js routing (FE-4-2) | Type flow, file-based routes |

**CSS box model whiteboard:**
```
BOX MODEL
─────────────────────────────────────────────
  ┌─────────────────────────────┐
  │         margin             │
  │  ┌───────────────────────┐ │
  │  │       border           │ │
  │  │  ┌─────────────────┐  │ │
  │  │  │     padding     │  │ │
  │  │  │  ┌───────────┐  │  │ │
  │  │  │  │  content   │  │  │ │
  │  │  │  └───────────┘  │  │ │
  │  │  └─────────────────┘  │ │
  │  └───────────────────────┘ │
  └─────────────────────────────┘
```

### 3.5 Parser Update for Whiteboard
- Add to sample-lesson.md: `**Whiteboard diagram:**` followed by ASCII block
- Parser: if `**Whiteboard diagram:**` found, capture next code block or lines until blank line → `whiteboardDiagram`

---

# 4. DevOps

## Near-Term (1–2 weeks)

### 4.1 Content Polish (parsed: Docker, Kubernetes, CI/CD, Terraform, Git, etc.)
| Source File | Lesson | Action |
|-------------|--------|--------|
| DevOps/Docker.md | Containers | Add whiteboard: Container vs VM (host OS → container runtime) |
| DevOps/Kubernetes.md | Pods & Deployments | Add whiteboard: Cluster → Node → Pod → Container |
| DevOps/CI-CD-Basics.md | Pipeline | Add whiteboard: Commit → Build → Test → Deploy |
| DevOps/Infrastructure-as-Code-Terraform.md | Terraform | Add whiteboard: .tf → plan → apply → cloud resources |

**Docker whiteboard:**
```
CONTAINER vs VM
─────────────────────────────────────────────
  VM:                    Container:
  ┌────────────────┐    ┌────────────────┐
  │ App A │ App B   │    │ App A │ App B  │
  ├───────┴────────┤    ├───────┴────────┤
  │  Guest OS      │    │  (shared kernel)│
  ├───────────────┤    ├────────────────┤
  │  Hypervisor    │    │  Docker Engine  │
  ├───────────────┤    ├────────────────┤
  │  Host OS       │    │  Host OS       │
  └───────────────┘    └────────────────┘
```

**Kubernetes whiteboard:**
```
KUBERNETES HIERARCHY
─────────────────────────────────────────────
  Cluster
    └─ Node 1          └─ Node 2
         └─ Pod A           └─ Pod C
              └─ Container       └─ Container
         └─ Pod B
              └─ Container
```

### 4.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| Docker basics | Draw image → container. "Dockerfile → image → run." | 4 min |
| Kubernetes Pods | Draw cluster hierarchy. "Pod = smallest unit. Deployment manages replicas." | 4 min |
| CI/CD pipeline | Draw commit → build → test → deploy. "Pipeline as code." | 4 min |

### 4.3 Admin Verification
- Same as above

---

## Medium-Term (2–4 weeks)

### 4.4 Curriculum Extension
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| DO-1 | Docker | Images & Dockerfile (DO-1-1), Containers & Volumes (DO-1-2) | Image layers, container lifecycle |
| DO-2 | Kubernetes | Pods (DO-2-1), Deployments & Services (DO-2-2) | kubectl flow, service discovery |
| DO-3 | CI/CD & IaC | GitHub Actions (DO-3-1), Terraform basics (DO-3-2) | Pipeline stages, state file |

---

# 5. Cloud

## Near-Term (1–2 weeks)

### 5.1 Content Polish (parsed: AWS, Azure, GCP, Serverless, etc.)
| Source File | Lesson | Action |
|-------------|--------|--------|
| Cloud/AWS.md | AWS overview | Add whiteboard: AWS global infra (regions, AZs) |
| Cloud/AWS-Serverless.md | Lambda | Add whiteboard: API Gateway → Lambda → DynamoDB |
| Cloud/Azure.md | Azure services | Add whiteboard: Resource groups, compute tiers |
| Cloud/GCP.md | GCP services | Add whiteboard: GCP hierarchy (org → project → resource) |

**AWS Serverless whiteboard:**
```
API GATEWAY → LAMBDA → DYNAMODB
─────────────────────────────────────────────
  HTTP Request
      │
      ▼
  ┌──────────────┐
  │ API Gateway  │  (routing, auth)
  └──────┬───────┘
         │
         ▼
  ┌──────────────┐
  │   Lambda     │  (function runs)
  └──────┬───────┘
         │
         ▼
  ┌──────────────┐
  │  DynamoDB    │  (NoSQL store)
  └──────────────┘
```

### 5.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| AWS regions & services | Draw global map, regions, key services (EC2, S3, Lambda) | 4 min |
| Lambda + API Gateway | Draw request flow. "Serverless = no servers to manage." | 4 min |
| Cloud cost basics | Draw cost pillars: compute, storage, data transfer | 3 min |

### 5.3 Admin Verification
- Same as above

---

## Medium-Term (2–4 weeks)

### 5.4 Curriculum Extension
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| CL-1 | Cloud Fundamentals | Regions & services (CL-1-1), IAM basics (CL-1-2) | Shared responsibility model |
| CL-2 | AWS | EC2 & S3 (CL-2-1), Lambda (CL-2-2) | Serverless vs traditional |
| CL-3 | Multi-Cloud | Azure core (CL-3-1), GCP core (CL-3-2) | Compare: compute, storage, networking |

---

# 6. AI - Data

## Near-Term (1–2 weeks)

### 6.1 Content Polish (parsed: Gen AI, RAG, Prompts, Agents, etc.)
| Source File | Lesson | Action |
|-------------|--------|--------|
| AI-Data/Gen-AI.md | LLM overview | Add whiteboard: Input tokens → model → output tokens |
| AI-Data/RAG-Fundamentals.md | RAG | Add whiteboard: Query → retrieve → augment → generate |
| AI-Data/Prompt-Engineering.md | Prompts | Add whiteboard: System + user + assistant message flow |
| AI-Data/Agentic-AI.md | Agents | Add whiteboard: ReAct loop (Reason → Act → Observe) |

**RAG whiteboard:**
```
RAG PIPELINE
─────────────────────────────────────────────
  User Query
      │
      ▼
  ┌─────────────┐
  │ Embed Query │
  └──────┬──────┘
         │
         ▼
  ┌─────────────┐     ┌─────────────┐
  │  Vector DB  │────►│  Top-K Docs  │
  └─────────────┘     └──────┬──────┘
                             │
                             ▼
  ┌─────────────┐     ┌─────────────┐
  │   LLM       │◄────│ Prompt +    │
  │ (generate)  │     │ Context     │
  └──────┬──────┘     └─────────────┘
         │
         ▼
      Answer
```

**ReAct loop whiteboard:**
```
REACT AGENT LOOP
─────────────────────────────────────────────
  Thought: "I need to search"
      │
      ▼
  Action: search("weather NYC")
      │
      ▼
  Observation: "72°F, sunny"
      │
      ▼
  Thought: "I can answer"
      │
      ▼
  Final Answer: "72°F, sunny"
```

### 6.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| Gen AI basics | Draw input → model → output. "Tokens, context window, temperature." | 4 min |
| RAG flow | Draw retrieve → augment → generate. "Add your data to LLM." | 4 min |
| Prompt structure | Draw system/user/assistant. "Few-shot examples." | 3 min |

### 6.3 Admin Verification
- Same as above

---

## Medium-Term (2–4 weeks)

### 6.4 Curriculum Extension
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| AI-1 | Gen AI Intro | LLMs (AI-1-1), API usage (AI-1-2) | Token flow, rate limits |
| AI-2 | RAG | Chunking (AI-2-1), Embeddings & retrieval (AI-2-2) | Vector similarity |
| AI-3 | Agents | Tool design (AI-3-1), ReAct loop (AI-3-2) | Agent orchestration |

---

# 7. UX Design

## Near-Term (1–2 weeks)

### 7.1 Content Polish (parsed: UX fundamentals, wireframing, design systems, a11y, research)
| Source File | Lesson | Action |
|-------------|--------|--------|
| UX-Design/UX-Fundamentals.md | UX basics | Add whiteboard: User → goal → friction → solution |
| UX-Design/Wireframing-Figma.md | Wireframes | Add whiteboard: Low-fi → mid-fi → high-fi progression |
| UX-Design/Design-Systems.md | Design tokens | Add whiteboard: Token → component → page hierarchy |
| UX-Design/Accessibility-A11y.md | A11y | Add whiteboard: Keyboard nav, screen reader flow |

**Design system whiteboard:**
```
DESIGN SYSTEM HIERARCHY
─────────────────────────────────────────────
  Tokens (color, spacing, typography)
      │
      ▼
  Components (Button, Input, Card)
      │
      ▼
  Patterns (Form, Navigation)
      │
      ▼
  Pages
```

### 7.2 Video Content (2–3 anchor lessons)
| Lesson | Video Script Focus | Duration |
|--------|-------------------|----------|
| UX fundamentals | Draw user journey. "Goal, friction, solution." | 3 min |
| Wireframing | Draw fidelity scale. "Low-fi = structure. High-fi = polish." | 3 min |
| Accessibility | Draw keyboard/screen reader paths. "Semantic HTML, ARIA." | 4 min |

### 7.3 Admin Verification
- Same as above

---

## Medium-Term (2–4 weeks)

### 7.4 Curriculum Extension
| Day | Title | Lessons | Whiteboard Focus |
|-----|-------|---------|------------------|
| UX-1 | UX Fundamentals | User-centered design (UX-1-1), Usability (UX-1-2) | Heuristics |
| UX-2 | Wireframing & Prototyping | Sketching (UX-2-1), Figma basics (UX-2-2) | Fidelity levels |
| UX-3 | Design Systems & A11y | Tokens & components (UX-3-1), WCAG basics (UX-3-2) | A11y checklist |

---

# Cross-Cutting: Parser & Template Updates

## Near-Term
- Add `**Whiteboard diagram:**` to sample-lesson.md and _TRAINER_GUIDE.md
- Parser: read Whiteboard block → `whiteboardDiagram` in lesson JSON

## Medium-Term
- Add `**Video:**` reminder to template (already supported)
- Add quiz pool guidance: 8–15 questions for random draw

---

# Summary Checklist

## Near-Term (per technology)
- [ ] 3–5 whiteboard diagrams added to key lessons
- [ ] 2–3 video scripts written (can be D-ID later)
- [ ] Admin dashboard: ADMIN_EMAIL set, link visible, CSV tested

## Medium-Term (per technology)
- [ ] 2–4 new curriculum days with whiteboard-first lessons
- [ ] Parser supports Whiteboard diagram
- [ ] Dark mode applied across app (shared task)

---

**Path:** `C:\Projects\training-platformv0.1\CONTENT_IMPLEMENTATION_PLAN.md`
