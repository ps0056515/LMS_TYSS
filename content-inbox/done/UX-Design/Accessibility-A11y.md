# Day 1: UX Design - Accessibility (a11y)

## Lesson: WCAG, Screen Readers, and Inclusive Design

**Duration:** 45 min
**Difficulty:** beginner

---

**Description:**
Accessible design ensures everyone can use your product—including people with disabilities. Learn WCAG guidelines, semantic HTML, ARIA when needed, keyboard navigation, and testing with screen readers.

---

**Key points:**
- WCAG has three levels: A (minimum), AA (target), AAA (enhanced)
- Use semantic HTML: header, nav, main, article, button (not div)
- ARIA: use when HTML is insufficient; prefer native elements
- Keyboard: all interactive elements must be reachable and operable
- Color: don't rely on color alone; ensure sufficient contrast

---

**Summary:**
Accessibility benefits everyone. Semantic HTML + keyboard support cover most needs. ARIA fills gaps. Test with VoiceOver (Mac) or NVDA (Windows). Start early in design.

---

**Pitfalls to avoid:**
- Using div onClick instead of button—breaks keyboard and screen readers
- Low contrast text (WCAG AA: 4.5:1 for normal text)
- Missing alt text on images
- Trapping focus in modals without escape

---

**Code example:**
```html
<!-- Good: semantic, keyboard, screen reader friendly -->
<button type="button" aria-expanded="false" aria-controls="menu" id="menu-btn">
  Menu
</button>
<ul id="menu" role="menu" aria-labelledby="menu-btn" hidden>
  <li role="none"><a href="/home" role="menuitem">Home</a></li>
  <li role="none"><a href="/about" role="menuitem">About</a></li>
</ul>

<!-- Images -->
<img src="chart.png" alt="Bar chart showing Q3 revenue up 15% year over year" />
```

---

**Exercise:**
Build a simple accordion. Use button + aria-expanded. Ensure keyboard: Tab to focus, Enter/Space to toggle. Add focus styles. Test with a screen reader.

---

**Quiz:**
- Q: What does a11y mean? | Accessibility (a + 11 letters + y)* | Algorithm | API
- Q: WCAG AA contrast ratio for normal text? | 4.5:1* | 3:1 | 7:1
- Q: Prefer what over ARIA? | Native HTML elements* | Custom divs | Inline styles
- Q: Why use button over div for clicks? | Keyboard, focus, screen reader support* | Styling | Performance
- Q: alt text on images helps whom? | Screen reader users and SEO* | Bots only | No one
- Q: Focus trap in modal means what? | Tab stays within modal until closed* | No focus | Lost focus
- Q: aria-expanded indicates what? | Whether control is expanded or collapsed* | Size | Color
- Q: Keyboard users need what? | Visible focus indicators* | Mouse | Touch only

---

**Resources:**
- https://www.w3.org/WAI/WCAG21/quickref/
- https://webaim.org/
- https://www.a11yproject.com/
