# Day 6: Frontend Technologies - CSS

## Lesson: CSS Layout and Styling

**Duration:** 45 min  
**Difficulty:** beginner

---

**Description:**  
Master CSS: Flexbox, Grid, variables, responsive design, and modern selectors.

---

**Key points:**
- Use Flexbox for 1D layouts (row/column)
- Use Grid for 2D layouts
- Create responsive designs with media queries
- Use CSS variables (custom properties) for theming
- Apply modern selectors (:has, :is, container queries)

---

**Summary:**  
Flexbox and Grid handle most layouts. Variables enable theming. Mobile-first responsive design.

---

**Pitfalls to avoid:**
- Overusing !important
- Mixing px and rem inconsistently
- Not testing across viewport sizes

---

**Code example:**
```css
:root {
  --primary: #2563eb;
  --spacing: 1rem;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--spacing);
}
@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}
```

---

**Exercise:**  
Create a responsive card grid that shows 3 columns on desktop and 1 on mobile. Use CSS variables for colors.

---

**Resources (optional):**
- https://developer.mozilla.org/en-US/docs/Web/CSS
- https://css-tricks.com/snippets/css/complete-guide-grid/
