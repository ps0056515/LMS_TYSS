/**
 * JavaScript cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'javascript-basics',
    title: 'JavaScript Basics',
    topic: 'JavaScript',
    content: `# JavaScript Basics

## Variables
\`\`\`js
const x = 1;      // block-scoped, immutable binding
let y = 2;       // block-scoped, reassignable
var z = 3;       // avoid — function-scoped, hoisted
\`\`\`

## Types
\`\`\`js
typeof 42        // "number"
typeof "a"       // "string"
typeof true      // "boolean"
typeof {}        // "object"
typeof []        // "object"
Array.isArray([]) // true
\`\`\`

## Arrays
\`\`\`js
arr.push(1); arr.pop(); arr.shift(); arr.unshift(0);
arr.map(x => x * 2);
arr.filter(x => x > 0);
arr.reduce((a, b) => a + b, 0);
arr.find(x => x > 5);
arr.includes(3);
arr.slice(0, 2);
arr.splice(1, 0, 'x');
arr.sort((a, b) => a - b);
\`\`\`

## Objects
\`\`\`js
obj.key; obj["key"];
Object.keys(obj); Object.values(obj); Object.entries(obj);
{ ...obj }; Object.assign({}, obj);
\`\`\`

## Destructuring
\`\`\`js
const [a, b] = arr;
const { name, age } = obj;
const { name: n } = obj;
const { a = 1 } = obj;
\`\`\`

## Control Flow
\`\`\`js
if/else
for (let i of arr) {}
for (let i in obj) {}
switch (x) { case 1: break; default: }
\`\`\`
`
  },
  {
    id: 'javascript-async',
    title: 'JavaScript Async & Promises',
    topic: 'JavaScript',
    content: `# Async & Promises

## Promises
\`\`\`js
const p = new Promise((resolve, reject) => {
  if (ok) resolve(42);
  else reject(new Error("fail"));
});

p.then(v => console.log(v))
 .catch(e => console.error(e))
 .finally(() => cleanup());
\`\`\`

## async/await
\`\`\`js
async function fetchData() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (e) {
    throw e;
  }
}
\`\`\`

## Promise All/Settled
\`\`\`js
Promise.all([p1, p2, p3])
Promise.allSettled([p1, p2])
Promise.race([p1, p2])
Promise.any([p1, p2])
\`\`\`

## fetch
\`\`\`js
fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data)
}).then(r => r.json());
\`\`\`
`
  },
  {
    id: 'javascript-es6',
    title: 'ES6+ Features',
    topic: 'JavaScript',
    content: `# ES6+ Features

## Arrow Functions
\`\`\`js
const fn = (a, b) => a + b;
const fn2 = () => ({ a: 1 });
const fn3 = x => ({ result: x });
\`\`\`

## Template Literals
\`\`\`js
\`Hello \${name}\`
\`Multi
line\`
\`\`\`

## Spread & Rest
\`\`\`js
[...arr1, ...arr2]
{ ...obj1, ...obj2 }
function fn(...args) {}
\`\`\`

## Classes
\`\`\`js
class Person {
  constructor(name) { this.name = name; }
  greet() { return \`Hi \${this.name}\`; }
  static info() {}
}
class Employee extends Person {
  constructor(name, salary) {
    super(name);
    this.salary = salary;
  }
}
\`\`\`

## Modules
\`\`\`js
export { a, b };
export default fn;
import { a } from "./m";
import fn from "./m";
import * as M from "./m";
\`\`\`

## Optional Chaining & Nullish Coalescing
\`\`\`js
obj?.prop?.nested
arr?.[0]
fn?.()
x ?? defaultVal   // null or undefined only
\`\`\`
`
  },
  {
    id: 'javascript-dom',
    title: 'DOM & Events',
    topic: 'JavaScript',
    content: `# DOM & Events

## Selectors
\`\`\`js
document.getElementById("id")
document.querySelector(".class")
document.querySelectorAll("p")
el.closest(".parent")
el.parentElement
el.children
\`\`\`

## Manipulation
\`\`\`js
el.textContent = "text"
el.innerHTML = "<span>..."
el.setAttribute("data-x", "val")
el.classList.add("active")
el.classList.toggle("active")
el.appendChild(child)
el.removeChild(child)
\`\`\`

## Events
\`\`\`js
el.addEventListener("click", handler);
el.removeEventListener("click", handler);
event.preventDefault();
event.stopPropagation();
event.target
event.currentTarget
\`\`\`

## Event Delegation
\`\`\`js
parent.addEventListener("click", (e) => {
  if (e.target.matches("button")) { ... }
});
\`\`\`
`
  },
  {
    id: 'javascript-closures',
    title: 'Closures, Scope & this',
    topic: 'JavaScript',
    content: `# Closures, Scope & this

## Closure
\`\`\`js
function makeCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}
const counter = makeCounter();
counter(); // 1
\`\`\`

## this Binding
\`\`\`js
obj.method()        // this = obj
fn.call(ctx, a, b)
fn.apply(ctx, [a, b])
fn.bind(ctx)(a, b)
\`\`\`

## Arrow vs Regular
- Arrow: no own \`this\`, inherits from enclosing scope
- Regular: \`this\` from call site

## Scope
- var: function scope
- let/const: block scope
- Lexical scope for closures
`
  }
];
