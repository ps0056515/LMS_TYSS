/**
 * TypeScript cheat sheets.
 */
export default [
  {
    id: 'typescript-basics',
    title: 'TypeScript Basics',
    topic: 'TypeScript',
    content: `# TypeScript Basics

## Primitives
\`\`\`ts
let x: number = 42;
let s: string = "hi";
let b: boolean = true;
let n: null = null;
let u: undefined = undefined;
\`\`\`

## Arrays & Tuples
\`\`\`ts
let arr: number[] = [1, 2, 3];
let arr2: Array<number> = [1, 2, 3];
let tuple: [string, number] = ["a", 1];
\`\`\`

## Objects & Interfaces
\`\`\`ts
interface User {
  id: number;
  name: string;
  email?: string;  // optional
  readonly createdAt: Date;
}

type Point = { x: number; y: number };
\`\`\`

## Union & Intersection
\`\`\`ts
type Id = string | number;
type Named = { name: string };
type Aged = { age: number };
type Person = Named & Aged;
\`\`\`

## Functions
\`\`\`ts
function add(a: number, b: number): number {
  return a + b;
}
const fn: (a: number) => number = (a) => a + 1;
\`\`\`
`
  },
  {
    id: 'typescript-advanced',
    title: 'TypeScript Advanced',
    topic: 'TypeScript',
    content: `# TypeScript Advanced

## Generics
\`\`\`ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

interface Box<T> {
  value: T;
}
\`\`\`

## Utility Types
\`\`\`ts
Partial<T>     // all optional
Required<T>    // all required
Pick<T, K>     // subset of keys
Omit<T, K>     // exclude keys
Record<K, V>   // map type
\`\`\`

## Narrowing
\`\`\`ts
if (typeof x === "string") { }
if ("id" in obj) { }
if (animal instanceof Dog) { }
// Discriminated union
type Result = { kind: "ok"; data: T } | { kind: "err"; msg: string };
if (r.kind === "ok") { r.data }
\`\`\`

## Declaration Files
\`\`\`ts
declare module "lib" {
  export function fn(): void;
}
\`\`\`
`
  }
];
