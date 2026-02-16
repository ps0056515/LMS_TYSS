# Day 1: Frontend Technologies - TypeScript for React

## Lesson: Types, Generics, and Strict Mode

**Duration:** 50 min
**Difficulty:** intermediate

---

**Description:**
TypeScript adds static typing to React. Use proper types for props, state, and events. Master generics for reusable components. Enable strict mode and handle null/undefined safely. Type API responses and forms.

---

**Key points:**
- Type props with interfaces or types; use React.FC sparingly
- Generic components: `<List<T>` for reusable typed lists
- Event handlers: React.ChangeEvent<HTMLInputElement>, etc.
- Strict null checks: use optional chaining and type guards
- Type API responses; avoid any

---

**Summary:**
TypeScript catches bugs at compile time. Props and state should be typed. Generics make components flexible and type-safe. Strict mode catches more errors. any defeats the purpose.

---

**Pitfalls to avoid:**
- Using any—loses type safety
- Not typing children or event handlers
- Overusing type assertions (as)—fix the types instead
- Ignoring strict mode errors

---

**Code example:**
```tsx
interface User {
  id: number;
  name: string;
  email?: string;
}

interface UserListProps {
  users: User[];
  onSelect: (user: User) => void;
}

function UserList({ users, onSelect }: UserListProps) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id} onClick={() => onSelect(user)}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

function GenericList<T extends { id: number }>({ items, render }: {
  items: T[];
  render: (item: T) => React.ReactNode;
}) {
  return <ul>{items.map(item => <li key={item.id}>{render(item)}</li>)}</ul>;
}
```

---

**Exercise:**
Create a typed Form component with name and email fields. Type the submit handler and form state. Build a generic DataTable<T> that accepts items and columns. Use strict mode.

---

**Quiz:**
- Q: React.FC is now often avoided because? | Implicit children and other issues* | Deprecated | Slower
- Q: Generic <T> in component allows what? | Type-safe reusable component* | Any type | Runtime check
- Q: ChangeEvent<HTMLInputElement> types what? | Input change event* | Click | Submit
- Q: Optional chaining (?.) handles what? | Null/undefined safely* | Async | Arrays
- Q: any does what to type checking? | Bypasses it* | Enables it | Slows it
- Q: Type assertion (as) should be used when? | Sparingly, when you know more than compiler* | Always | Never
- Q: Strict mode enables what? | Stricter null checks, noImplicitAny* | Faster build | Fewer features
- Q: Type API response to avoid what? | Runtime errors from unexpected shape* | Slow fetch | CORS

---

**Resources:**
- https://www.typescriptlang.org/docs/
- https://react-typescript-cheatsheet.netlify.app/
- https://www.typescriptlang.org/tsconfig#strict
