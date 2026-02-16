# Day 5: Frontend Technologies - HTML

## Lesson: HTML Fundamentals

**Duration:** 40 min  
**Difficulty:** beginner

---

**Description:**  
Master semantic HTML: structure, accessibility, forms, and modern elements.

---

**Key points:**
- Use semantic elements (header, main, article, section, nav, footer)
- Build accessible forms with labels and ARIA
- Understand document structure and heading hierarchy
- Use data attributes and meta tags appropriately

---

**Summary:**  
Semantic HTML improves accessibility and SEO. Structure content correctly before styling.

---

**Pitfalls to avoid:**
- Div soup—use semantic elements instead
- Missing alt text on images
- Using headings for visual style instead of document outline

---

**Code example:**
```html
<main>
  <article>
    <h1>Product Title</h1>
    <p>Description</p>
    <form>
      <label for="qty">Quantity</label>
      <input id="qty" type="number" name="quantity" required />
      <button type="submit">Add to Cart</button>
    </form>
  </article>
</main>
```

---

**Exercise:**  
Create a product detail page with semantic HTML. Include a form and ensure it is keyboard-accessible.

---

**Resources (optional):**
- https://developer.mozilla.org/en-US/docs/Web/HTML
- https://www.w3.org/WAI/WCAG21/quickref/
