# Day 1: Frontend Technologies - React

## Lesson: React Fundamentals

**Duration:** 45 min  
**Difficulty:** beginner

---

**Description:**  
Build UIs with React: components, JSX, props, state (useState), and effects (useEffect).

---

**Key points:**
- Create functional components with JSX
- Pass data with props, manage state with useState
- Handle side effects with useEffect (fetch, subscriptions)
- Compose components and lift state when needed

---

**Summary:**  
React is declarative: describe the UI, React updates the DOM. Components are reusable, state drives re-renders.

---

**Pitfalls to avoid:**
- Mutating state directly—use setState with new values
- Missing dependencies in useEffect—causes stale closures
- Overlifting state—consider context or state libraries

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
