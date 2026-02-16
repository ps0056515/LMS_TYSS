# Day 1: Frontend Technologies - React Hooks & Performance

## Lesson: useMemo, useCallback, and Profiling

**Duration:** 50 min
**Difficulty:** intermediate

---

**Description:**
React re-renders can hurt performance. Master useMemo for expensive computations, useCallback for stable function references, React.memo for component memoization, and the Profiler API to find bottlenecks.

---

**Key points:**
- useMemo: cache computed values; rerun only when deps change
- useCallback: memoize callbacks to prevent child re-renders
- React.memo: shallow compare props; skip re-render if props unchanged
- Use React DevTools Profiler to measure render time

---

**Summary:**
Premature optimization is bad—profile first. useMemo/useCallback add overhead; use only when needed. React.memo works best when parent re-renders often with stable props. Keys matter for list performance.

---

**Pitfalls to avoid:**
- Wrapping everything in useMemo/useCallback—overhead can outweigh benefit
- Wrong dependency arrays—stale closures or infinite loops
- Memoizing components that always receive new object/function props
- Ignoring the cost of creating objects in render (e.g. inline style)

---

**Code example:**
```jsx
function ProductList({ products, onSelect }) {
  const sorted = useMemo(
    () => [...products].sort((a, b) => a.price - b.price),
    [products]
  );
  const handleSelect = useCallback((id) => {
    onSelect(id);
  }, [onSelect]);
  return (
    <ul>
      {sorted.map(p => (
        <ProductItem key={p.id} product={p} onSelect={handleSelect} />
      ))}
    </ul>
  );
}
const ProductItem = React.memo(({ product, onSelect }) => (
  <li onClick={() => onSelect(product.id)}>{product.name}</li>
));
```

---

**Exercise:**
Build a filterable product list with 1000 items. Add useMemo for filtered list. Memoize the filter callback with useCallback. Wrap list items in React.memo. Use Profiler to compare render time with and without memoization.

---

**Quiz:**
- Q: useMemo returns what? | Cached value that recomputes when deps change* | A ref | A state
- Q: useCallback returns what? | Stable function reference* | Cached value | Memoized component
- Q: React.memo compares what? | Props with shallow equality* | State | Children
- Q: When to use useMemo? | Expensive computation with stable deps* | Always | Never
- Q: Stale closure often caused by what? | Missing or wrong dependency array* | useRef | Keys
- Q: Profiler measures what? | Commit phase render time* | Network | Bundle size
- Q: inline style={{ }} creates new object when? | Every render* | Never | On mount
- Q: useCallback(fn, []) means what? | fn never changes* | fn runs once | Error

---

**Resources:**
- https://react.dev/reference/react/useMemo
- https://react.dev/reference/react/useCallback
- https://react.dev/blog/2018/09/10/introducing-the-react-profiler
