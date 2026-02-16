# Day 1: DevOps - CI/CD Basics

## Lesson: Continuous Integration and Deployment

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Automate build, test, and deploy with CI/CD. Use GitHub Actions, GitLab CI, or Jenkins.

---

**Key points:**
- Define a CI pipeline (build, test, lint)
- Trigger on push/PR, run jobs in parallel
- Use secrets for credentials
- Deploy to staging or production on success
- Understand pipeline caching and artifacts

---

**Summary:**  
CI runs on every commit; CD deploys automatically. Faster feedback, fewer manual errors.

---

**Pitfalls to avoid:**
- Storing secrets in plain text
- Skipping failure notifications
- Overly long pipelines without parallelization

---

**Code example:**
```yaml
# GitHub Actions
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci && npm test
```

---

**Exercise:**  
Create a GitHub Actions workflow that runs tests on every PR. Add a deploy step that runs only on main.

---

**Resources (optional):**
- https://docs.github.com/en/actions
- https://www.jenkins.io/doc/
