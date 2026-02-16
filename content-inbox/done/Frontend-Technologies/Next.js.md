# Day 4: Frontend Technologies - Next.js

## Lesson: Next.js for React Applications

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Build production React apps with Next.js: file-based routing, SSR, SSG, API routes, and deployment.

---

**Key points:**
- Use file-based routing (pages or app directory)
- Implement Server Components and Client Components
- Fetch data on the server (getServerSideProps, fetch in RSC)
- Add API routes in pages/api
- Deploy to Vercel or any Node host

---

**Summary:**  
Next.js adds routing, SSR, and build optimization to React. Great for SEO and performance.

---

**Pitfalls to avoid:**
- Using client-only features in Server Components
- Not handling loading and error states
- Overusing getServerSideProps when static generation fits

---

**Code example:**
```jsx
// app/products/page.js
export default async function Products() {
  const res = await fetch('https://api.example.com/products');
  const products = await res.json();
  return <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

---

**Exercise:**  
Create a Next.js app with a dynamic route (e.g., /products/[id]) that fetches data on the server.

---

**Resources (optional):**
- https://nextjs.org/
- https://nextjs.org/docs
