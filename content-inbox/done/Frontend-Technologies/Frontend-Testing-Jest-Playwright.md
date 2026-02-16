# Day 10: Frontend Technologies - Frontend Testing (Jest / Playwright)

## Lesson: Testing React Applications

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Test components with Jest and React Testing Library; run E2E tests with Playwright.

---

**Key points:**
- Write unit tests with Jest (describe, it, expect)
- Test React components with React Testing Library
- Query by role, label, and test ID
- Run E2E tests with Playwright (browser automation)
- Mock APIs and timers

---

**Summary:**  
Jest + RTL for component tests. Playwright for full user flows. Test behavior, not implementation.

---

**Pitfalls to avoid:**
- Testing implementation details (internal state)
- Brittle selectors—prefer role and label
- Skipping E2E for critical paths

---

**Code example:**
```javascript
// Jest + RTL
render(<LoginForm />);
expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
await userEvent.type(screen.getByLabelText(/email/i), 'test@test.com');
await userEvent.click(screen.getByRole('button', { name: /submit/i }));
expect(screen.getByText(/success/i)).toBeVisible();
```

---

**Exercise:**  
Write tests for a form component. Add a Playwright test that fills the form and asserts success.

---

**Resources (optional):**
- https://jestjs.io/
- https://playwright.dev/
