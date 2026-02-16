# Day 8: Frontend Technologies - TypeScript

## Lesson: TypeScript for Safer Code

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Add static typing to JavaScript with TypeScript: interfaces, types, generics, and strict mode.

---

**Key points:**
- Define interfaces and type aliases
- Use union types, optional properties, and generics
- Enable strict mode for maximum safety
- Integrate TypeScript with React (FC, props interfaces)
- Use utility types (Partial, Pick, Omit)

---

**Summary:**  
TypeScript catches errors at compile time. Better IDE support and refactoring confidence.

---

**Pitfalls to avoid:**
- Using any—defeats type safety
- Overusing type assertions (as)
- Ignoring strict null checks

---

**Code example:**
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
}
const getProduct = async (id: number): Promise<Product | null> => {
  const res = await fetch(`/api/products/${id}`);
  return res.ok ? res.json() : null;
};
```

---

**Exercise:**  
Convert a JavaScript module to TypeScript. Add interfaces for all data structures and function parameters.

---

**Resources (optional):**
- https://www.typescriptlang.org/
- https://www.typescriptlang.org/docs/handbook/
