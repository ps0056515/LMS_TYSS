# Day 1: Frontend Technologies - React

## Lesson: React Fundamentals

**Duration:** 45 min  
**Difficulty:** beginner

---

**Scenario:**  
You're building a dashboard that shows live data from several APIs. The UI must update when data changes, and you need reusable pieces (charts, tables, cards) across different views. React's component model and declarative updates fit this: describe the UI for a given state, React handles the DOM updates when state changes.

---

**Description:**  
React is a JavaScript library for building UIs. You write components—functions that return JSX—and React renders them to the DOM. When state changes (via useState or props), React re-renders only what's needed. This declarative approach simplifies reasoning: you describe the UI for each state instead of manually mutating the DOM.

Props flow down from parent to child. State is local to a component unless you "lift" it to a common parent. useEffect runs after render—use it for side effects like fetches, subscriptions, or manual DOM updates. The dependency array controls when the effect runs.

---

**Key points:**
- Create functional components with JSX. Components are functions that return elements. Use PascalCase for component names.
- Pass data with props, manage state with useState. Props are read-only; state triggers re-renders when updated.
- Handle side effects with useEffect (fetch, subscriptions, timers). Include all dependencies in the array to avoid stale closures.
- Compose components and lift state when needed. Shared state goes in the nearest common ancestor; pass down as props.

---

**Summary:**  
React is declarative: describe the UI for a state, React updates the DOM. Components are reusable; state drives re-renders. Props flow down; lift state up when siblings need to share it.

---

**Industry context:**  
React powers Facebook, Instagram, Netflix, Airbnb, and countless SaaS apps. Meta maintains it. Next.js and Remix add routing and SSR on top. React Native uses the same model for mobile.

---

**Pitfalls to avoid:**
- Mutating state directly—always use setState with new values. Never modify state in place (e.g., push to array); create a copy.
- Missing dependencies in useEffect—causes stale closures. Add every value from the effect body to the dependency array, or use a linter.
- Overlifting state—if many components need the same data, consider Context or a state library (Zustand, Redux).

---

**Progressive levels:**
- Level 1: Build a Counter and a form with controlled inputs.
- Level 2: Fetch data in useEffect, show loading and error states.
- Level 3: Compose a product list, filters, and cart with lifted state.

---

**Code example:**
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
```

---

**Exercise:**  
Build a product list component that fetches data from an API and displays it. Add a loading state.

---

**Resources (optional):**
- https://react.dev/
- https://react.dev/learn
