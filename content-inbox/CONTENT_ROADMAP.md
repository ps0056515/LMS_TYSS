# World-Class Content Roadmap

This document outlines the comprehensive curriculum across all technologies.

## Content Standards

Every module includes:
- **Clear learning objectives** aligned with Bloom's taxonomy
- **Real-world code examples** with expected output
- **8-15 quiz questions** for randomized assessment (70% pass threshold)
- **Practical exercises** with hints and solution approach
- **Common pitfalls** from industry experience
- **Curated resources** (official docs, tutorials, references)
- **Progressive difficulty** (beginner → intermediate → advanced)

---

## Java Full Stack
| Module | Topics | Level |
|--------|--------|-------|
| Spring Boot Security | JWT, OAuth2, CORS, CSRF | Intermediate |
| Microservices Patterns | Service discovery, API gateway, resilience | Advanced |
| Spring Data JPA Mastery | Relations, queries, auditing | Intermediate |

## Python Full Stack
| Module | Topics | Level |
|--------|--------|-------|
| FastAPI Production | Auth, validation, testing | Intermediate |
| SQLAlchemy ORM | Models, migrations, async | Intermediate |
| Python Testing & Quality | pytest, mocking, coverage | Intermediate |

## Frontend Technologies
| Module | Topics | Level |
|--------|--------|-------|
| React Hooks & Performance | useMemo, useCallback, profiling | Intermediate |
| TypeScript for React | Types, generics, strict mode | Intermediate |
| Next.js App Router | Server components, streaming | Advanced |

## DevOps
| Module | Topics | Level |
|--------|--------|-------|
| Kubernetes Production | Deployments, HPA, secrets | Advanced |
| Terraform Modules | Reusable IaC | Intermediate |
| GitOps with Argo CD | Declarative deployments | Advanced |

## Cloud
| Module | Topics | Level |
|--------|--------|-------|
| AWS Serverless | Lambda, API Gateway, DynamoDB | Intermediate |
| Azure DevOps | Pipelines, artifacts | Intermediate |
| GCP Cloud Run | Serverless containers | Intermediate |

## AI & Data
| Module | Topics | Level |
|--------|--------|-------|
| RAG Production | Chunking, embeddings, retrieval | Advanced |
| Prompt Engineering | Few-shot, chain-of-thought | Intermediate |
| ML Pipeline with MLflow | Experiment tracking | Advanced |

## UX Design
| Module | Topics | Level |
|--------|--------|-------|
| Design Systems | Tokens, components | Intermediate |
| Accessibility (a11y) | WCAG, screen readers | Beginner |
| User Research Methods | Interviews, usability | Intermediate |

---

**How to add:** Drop `.md` files in `content-inbox/<Technology>/` and run `npm run parse-inbox` from the backend.
