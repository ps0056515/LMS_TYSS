/**
 * React cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'react-basics',
    title: 'React Basics',
    topic: 'React',
    content: `# React Basics

## Component
\`\`\`jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}
\`\`\`

## JSX
\`\`\`jsx
<div className="box">
  {condition && <span>ok</span>}
  {items.map(item => <li key={item.id}>{item.name}</li>)}
</div>
\`\`\`

## useState
\`\`\`jsx
const [count, setCount] = useState(0);
setCount(c => c + 1);
\`\`\`

## useEffect
\`\`\`jsx
useEffect(() => {
  fetchData();
  return () => cleanup();
}, [dep]);
\`\`\`

## Conditional Rendering
\`\`\`jsx
{loading && <Spinner />}
{error ? <Error /> : <Content />}
\`\`\`
`
  },
  {
    id: 'react-hooks',
    title: 'React Hooks (Complete)',
    topic: 'React',
    content: `# React Hooks

## useState
\`\`\`jsx
const [state, setState] = useState(initial);
setState(prev => prev + 1);
\`\`\`

## useEffect
\`\`\`jsx
useEffect(() => effect, [deps]);
useLayoutEffect(() => sync);  // before paint
\`\`\`

## useRef
\`\`\`jsx
const ref = useRef(null);
ref.current.focus();
const prev = useRef();
prev.current = value;
\`\`\`

## useMemo
\`\`\`jsx
const result = useMemo(() => expensive(a, b), [a, b]);
\`\`\`

## useCallback
\`\`\`jsx
const fn = useCallback(() => doSomething(a), [a]);
\`\`\`

## useReducer
\`\`\`jsx
const [state, dispatch] = useReducer(reducer, initial);
dispatch({ type: 'INC' });
\`\`\`

## useContext
\`\`\`jsx
const value = useContext(MyContext);
\`\`\`

## Custom Hooks
\`\`\`jsx
function useCounter(initial) {
  const [count, setCount] = useState(initial);
  const inc = () => setCount(c => c + 1);
  return [count, inc];
}
\`\`\`
`
  },
  {
    id: 'react-props-state',
    title: 'Props, State & Lifting State',
    topic: 'React',
    content: `# Props, State & Lifting State

## Props
\`\`\`jsx
<Child name="Alice" count={5} />
function Child({ name, count = 0 }) {}
\`\`\`

## Children
\`\`\`jsx
<Layout>{children}</Layout>
\`\`\`

## Lifting State
- Move state to common ancestor
- Pass state + setter as props
- Or use Context / state library

## Controlled vs Uncontrolled
- **Controlled**: value + onChange from parent
- **Uncontrolled**: ref to DOM, read on submit
`
  },
  {
    id: 'react-context',
    title: 'React Context',
    topic: 'React',
    content: `# React Context

## Create
\`\`\`jsx
const ThemeContext = createContext("light");
\`\`\`

## Provider
\`\`\`jsx
<ThemeContext.Provider value={theme}>
  <App />
</ThemeContext.Provider>
\`\`\`

## Consume
\`\`\`jsx
const theme = useContext(ThemeContext);
\`\`\`

## Pattern: Context + Reducer
\`\`\`jsx
const [state, dispatch] = useReducer(reducer, initial);
<Context.Provider value={{ state, dispatch }}>
\`\`\`

## Avoid Over-Rendering
- Split contexts
- Memoize value object
`
  },
  {
    id: 'react-router',
    title: 'React Router (v6)',
    topic: 'React',
    content: `# React Router v6

## Setup
\`\`\`jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/users/:id" element={<User />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
\`\`\`

## Hooks
\`\`\`jsx
const { id } = useParams();
const [searchParams] = useSearchParams();
const navigate = useNavigate();
navigate("/home");
\`\`\`

## Links
\`\`\`jsx
<Link to="/users">Users</Link>
<NavLink to="/" className={({ isActive }) => ...}>
\`\`\`

## Nested Routes
\`\`\`jsx
<Route path="users" element={<Users />}>
  <Route path=":id" element={<UserDetail />} />
  <Route index element={<UserList />} />
</Route>
<Outlet />
\`\`\`
`
  },
  {
    id: 'react-forms',
    title: 'Forms & Validation',
    topic: 'React',
    content: `# Forms & Validation

## Controlled Input
\`\`\`jsx
const [value, setValue] = useState("");
<input value={value} onChange={e => setValue(e.target.value)} />
\`\`\`

## Form Submit
\`\`\`jsx
<form onSubmit={e => {
  e.preventDefault();
  handleSubmit();
}}>
\`\`\`

## react-hook-form
\`\`\`jsx
const { register, handleSubmit, formState: { errors } } = useForm();
<input {...register("name", { required: true })} />
\`\`\`

## zod + react-hook-form
\`\`\`jsx
const schema = z.object({ name: z.string().min(1) });
const form = useForm({ resolver: zodResolver(schema) });
\`\`\`
`
  },
  {
    id: 'react-performance',
    title: 'React Performance',
    topic: 'React',
    content: `# React Performance

## React.memo
\`\`\`jsx
export default memo(ExpensiveChild);
\`\`\`

## useMemo / useCallback
\`\`\`jsx
const list = useMemo(() => items.filter(...), [items]);
const handler = useCallback(() => {}, [deps]);
\`\`\`

## Code Splitting
\`\`\`jsx
const Lazy = lazy(() => import("./Heavy"));
<Suspense fallback={<Spinner />}><Lazy /></Suspense>
\`\`\`

## Key
- Unique, stable keys for lists
- Index as key only if list is static
`
  }
];
