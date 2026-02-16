# Day 9: Frontend Technologies - State Management (Redux / Zustand)

## Lesson: Global State Management

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Manage global state with Redux or Zustand. When to use each, patterns, and integration with React.

---

**Key points:**
- Understand when global state is needed vs local
- Use Redux Toolkit (createSlice, configureStore)
- Use Zustand for simpler global state
- Integrate with React (useSelector, useDispatch / useStore)
- Handle async with thunks or RTK Query

---

**Summary:**  
Redux: robust, ecosystem, middleware. Zustand: minimal, easy setup. Choose based on complexity.

---

**Pitfalls to avoid:**
- Putting everything in global state—keep local when possible
- Not normalizing nested data in Redux
- Overcomplicating with Redux when Zustand fits

---

**Code example:**
```javascript
// Zustand
import create from 'zustand'
const useCart = create((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
}))
```

---

**Exercise:**  
Build a cart store with Zustand (add, remove, clear). Connect it to a React component and persist to localStorage.

---

**Resources (optional):**
- https://redux.js.org/
- https://github.com/pmndrs/zustand
