# Video Scripts (Whiteboard-Style)

Use these scripts for D-ID or similar video generation. **Style:** Draw diagram on whiteboard, narrate step-by-step. ~3-4 min each.

---

## Java Full Stack

### 1. Variables (Lesson 1-2)
**INTRO (20 sec):** "Today we'll see how Java stores variables. Primitives live on the stack; references point to the heap."

**MAIN (2 min):** "Here's int x = 5. One box, value 5." [Draw stack box] "Here's String s = 'hello'. The variable holds an address. The object lives on the heap." [Draw heap, pointer]

**OUTRO (15 sec):** "Remember: primitives = value in variable. References = address to heap object. Next: control flow."

### 2. For Loop (Lesson 2-1)
**INTRO:** "Let's trace a for-loop. Init, condition, body, update—then repeat."

**MAIN:** [Draw flow] "Step 1: i = 0. Step 2: i < 3? Yes. Step 3: run body. Step 4: i++. Back to step 2."

**OUTRO:** "Same pattern every time. Condition false? Exit."

### 3. JDBC (Lesson 5-2)
**INTRO:** "Java talks to the database through JDBC. Your app, driver, database."

**MAIN:** [Draw layers] "Connection, Statement, ResultSet. Always close. Try-with-resources."

**OUTRO:** "Never concatenate user input into SQL. Use PreparedStatement."

---

## Python Full Stack

### 1. Reference Model (Day 20)
**INTRO:** "Python variables are references. a = b means both point to the same object."

**MAIN:** [Draw a, b → same list] "Append to b? a changes. Same list."

**OUTRO:** "Mutable defaults are dangerous. Use None."

### 2. FastAPI (Day 21)
**INTRO:** "FastAPI: path, type hints, automatic docs."

**MAIN:** [Draw request → path → response] "One decorator, one URL. Pydantic validates."

**OUTRO:** "Async for I/O-bound endpoints."

---

## Frontend

### 1. DOM Tree (Day 22)
**INTRO:** "HTML creates a tree. Parent, child, sibling."

**MAIN:** [Draw html → body → div → h1, p]

**OUTRO:** "The DOM is the in-memory representation."

### 2. React Props (Day 23)
**INTRO:** "Props down, events up. State lives in the parent."

**MAIN:** [Draw parent with state, arrow to child with props, callback arrow back]

**OUTRO:** "Don't mutate state. setState with new value."

---

## DevOps

### 1. Docker (Day 24)
**INTRO:** "Containers share the host kernel. VMs don't."

**MAIN:** [Draw container vs VM stack]

**OUTRO:** "Dockerfile → image → container."

### 2. Kubernetes (Day 25)
**INTRO:** "Cluster, node, pod, container. Pod is smallest unit."

**MAIN:** [Draw hierarchy]

**OUTRO:** "Deployment manages replicas. Service exposes."

---

## Cloud

### 1. AWS (Day 26)
**INTRO:** "Regions are geographic. AZs within regions for HA."

**MAIN:** [Draw region with AZs] "EC2, S3, Lambda."

**OUTRO:** "Shared responsibility model."

---

## AI - Data

### 1. RAG (Day 27)
**INTRO:** "RAG: retrieve, augment, generate."

**MAIN:** [Draw query → embed → vector DB → top-K → prompt → LLM → answer]

**OUTRO:** "Chunk size matters."

---

## UX Design

### 1. Design System (Day 28)
**INTRO:** "Tokens, components, patterns, pages."

**MAIN:** [Draw hierarchy]

**OUTRO:** "A11y is not optional."
