# Day 4: DevOps - Git & Branching Strategies

## Lesson: Git Workflows and Branching

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Master Git workflows: Git Flow, GitHub Flow, trunk-based development, and merge strategies.

---

**Key points:**
- Compare Git Flow vs GitHub Flow vs trunk-based
- Use feature branches and pull requests
- Resolve merge conflicts
- Use rebase vs merge appropriately
- Protect branches and require reviews

---

**Summary:**  
Choose a branching strategy that fits team size. Feature branches + PRs are common. Trunk-based for fast release.

---

**Pitfalls to avoid:**
- Force-pushing to shared branches
- Long-lived feature branches—merge often
- Skipping meaningful PR descriptions

---

**Code example:**
```bash
git checkout -b feature/auth
# make changes
git add . && git commit -m "Add login flow"
git push origin feature/auth
# open PR, get review, merge
```

---

**Exercise:**  
Set up a repo with branch protection. Create a feature branch, make changes, open a PR, and merge after review.

---

**Resources (optional):**
- https://git-scm.com/doc
- https://github.com/flow
