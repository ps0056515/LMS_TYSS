#!/usr/bin/env node
/**
 * Add whiteboardDiagram to key lessons in parsed-curriculum.json
 */
const fs = require('fs');
const path = require('path');
const jsonPath = path.join(__dirname, '..', '..', 'content-inbox', 'output', 'parsed-curriculum.json');

const WHITEBOARDS = {
  'Generative AI Overview': `LLM FLOW
─────────────────────────────────────────────
  Input tokens → Model (transformer) → Output tokens
  Context window, temperature, stop sequences`,
  'Retrieval Augmented Generation': `RAG PIPELINE
─────────────────────────────────────────────
  Query → Embed → Vector DB → Top-K
      → Prompt + context → LLM → Answer`,
  'Integrating AI into Applications': `AI API FLOW
─────────────────────────────────────────────
  App → REST/SSE → AI API
  Retry, backoff, fallback, timeout`,
  'Containerization with Docker': `CONTAINER vs VM
─────────────────────────────────────────────
  VM: App + Guest OS each
  Container: Apps share host kernel`,
  'Kubernetes Orchestration': `K8s HIERARCHY
─────────────────────────────────────────────
  Cluster → Node → Pod → Container
  Deployment → replicas`,
  'AWS Core Services': `AWS REGIONS
─────────────────────────────────────────────
  Region → AZs (datacenters)
  EC2, S3, Lambda, RDS`,
  'React Fundamentals': `REACT TREE
─────────────────────────────────────────────
  Props down, events up
  Component → children`,
  'FastAPI for Modern APIs': `FASTAPI FLOW
─────────────────────────────────────────────
  Request → Path → Pydantic → JSON`,
  'User Experience Principles': `DESIGN SYSTEM
─────────────────────────────────────────────
  Tokens → Components → Patterns → Pages`,
  'HTML Fundamentals': `DOM TREE
─────────────────────────────────────────────
  html → body → div → elements
  Parent-child-sibling`,
};

let json = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
let added = 0;
json.forEach((day) => {
  (day.lessons || []).forEach((les) => {
    if (les.whiteboardDiagram) return;
    const diagram = WHITEBOARDS[les.title];
    if (diagram) {
      les.whiteboardDiagram = diagram;
      added++;
    }
  });
});
fs.writeFileSync(jsonPath, JSON.stringify(json, null, 2), 'utf8');
console.log('Added whiteboard to', added, 'lessons');
