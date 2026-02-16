# Day 7: Frontend Technologies - JavaScript

## Lesson: Modern JavaScript

**Duration:** 50 min  
**Difficulty:** beginner

---

**Description:**  
Master JavaScript: ES6+ features, async/await, DOM manipulation, and common patterns.

---

**Key points:**
- Use let/const, arrow functions, destructuring, spread
- Handle async with Promises and async/await
- Manipulate the DOM (querySelector, addEventListener)
- Work with arrays (map, filter, reduce)
- Understand closure and this binding

---

**Summary:**  
JavaScript powers interactivity. Modern syntax and async/await simplify code. Know the event loop basics.

---

**Pitfalls to avoid:**
- Using var—prefer const/let
- Ignoring Promise rejections—use try/catch with async
- Modifying arrays during iteration

---

**Code example:**
```javascript
const fetchProducts = async () => {
  const res = await fetch('/api/products');
  const data = await res.json();
  return data.map(p => ({ ...p, price: p.price * 1.1 }));
};
document.querySelector('#load').addEventListener('click', async () => {
  const products = await fetchProducts();
  console.log(products);
});
```

---

**Exercise:**  
Build a simple todo list: add items, mark complete, filter. Use async/await for any API calls.

---

**Resources (optional):**
- https://developer.mozilla.org/en-US/docs/Web/JavaScript
- https://javascript.info/
