/**
 * Deep Dive into Modern Web Development
 * Curriculum from Full Stack Open (https://fullstackopen.com)
 * React, Node.js, MongoDB, GraphQL, TypeScript
 * Licensed under CC BY-NC-SA - University of Helsinki / Matti Luukkainen et al.
 */
const FSO_BASE = 'https://fullstackopen.com/en';

const fullstackOpenCurriculum = [
  {
    day: 200,
    week: 40,
    title: 'Part 0: Fundamentals of Web Apps',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Introduction to web development concepts: HTTP, DOM, traditional vs SPA architecture, and how browsers communicate with servers. Essential foundation before React.',
    lessons: [
      {
        id: '200-1',
        title: 'General Info',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re ready to build modern web apps—React on the front, Node on the back. Before diving into code, you need to understand the course structure, what you\'ll build, and where to get help.',
        description: 'Course overview, prerequisites, credits, and how to get help',
        descriptionLong: 'Overview of the Full Stack Open course: structure, prerequisites (good programming skills, basic web/database knowledge, Git), credits (5-14), submission system, and Discord support.',
        keyPoints: ['Course structure (Parts 0-13)', 'Prerequisites and expectations', 'Credit system and certificates', 'How to ask for help in Discord'],
        summary: 'The course teaches React, Node.js, MongoDB, GraphQL and TypeScript. One part ≈ one week. Use Mastery Learning—complete exercises before advancing.',
        resources: [{ title: 'General Info', url: `${FSO_BASE}/part0/general_info` }],
        exercise: 'Read Part 0 and set up Chrome/VS Code/Node.js per instructions',
        quiz: [
          { q: 'How many parts does the course have?', options: ['10', '12', '14', '16'], correct: 2 },
          { q: 'Recommended browser for the course?', options: ['Firefox', 'Chrome', 'Safari', 'Edge'], correct: 1 }
        ]
      },
      {
        id: '200-2',
        title: 'Fundamentals of Web Apps',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'A user clicks a link. What happens? HTTP requests, server responses, DOM updates. You need to understand the basics before React—how browsers and servers talk, and why SPAs are different.',
        description: 'HTTP, DOM, traditional vs SPA, AJAX',
        descriptionLong: 'Explore an example app to understand: HTTP GET/POST, how the browser fetches HTML/CSS/JS, the Document Object Model (DOM), traditional web apps vs Single-Page Apps (SPA), and AJAX.',
        keyPoints: ['HTTP GET and POST requests', 'DOM and manipulating the page', 'Traditional vs SPA architecture', 'AJAX and JSON data fetching'],
        summary: 'Web apps use HTTP for client-server communication. SPAs fetch data via JavaScript and update the DOM without full page reloads.',
        resources: [{ title: 'Fundamentals of Web Apps', url: `${FSO_BASE}/part0/fundamentals_of_web_apps` }],
        exercise: 'Open the example app, use the Network tab, and trace a request',
        quiz: [
          { q: 'HTTP status 200 means?', options: ['Error', 'Redirect', 'Success', 'Not found'], correct: 2 },
          { q: 'SPA stands for?', options: ['Single Page Application', 'Static Page App', 'Simple Page App', 'Server Page App'], correct: 0 }
        ]
      }
    ]
  },
  {
    day: 201,
    week: 40,
    title: 'Part 1: Introduction to React',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Get started with React using Vite. Learn components, JSX, props, and the basics of building a UI.',
    lessons: [
      {
        id: '201-1',
        title: 'Introduction to React',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re building a dashboard that updates when data changes. Instead of manually touching the DOM, you describe the UI and let React handle updates. Your first React app with Vite gets you started.',
        description: 'First React app with Vite, components, JSX',
        descriptionLong: 'Create a React app with Vite. Understand React components, JSX syntax, embedding JavaScript in JSX, and rendering dynamic content.',
        keyPoints: ['Create React app with npm create vite', 'Components as JavaScript functions', 'JSX syntax and curly braces', 'Keep console open while developing'],
        codeExample: `const App = () => {
  const now = new Date()
  return (
    <div>
      <p>Hello world, it is {now.toString()}</p>
    </div>
  )
}`,
        resources: [{ title: 'Introduction to React', url: `${FSO_BASE}/part1/introduction_to_react` }],
        exercise: 'Create a Vite React app and render your name dynamically',
        quiz: [
          { q: 'JSX compiles to?', options: ['HTML', 'React.createElement calls', 'CSS', 'JSON'], correct: 1 },
          { q: 'Component names must start with?', options: ['Lowercase', 'Capital letter', 'Underscore', 'Number'], correct: 1 }
        ]
      },
      {
        id: '201-2',
        title: 'JavaScript',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'React code is JavaScript. You need to map over arrays, filter data, use arrow functions and destructuring. This lesson is a quick refresher on the JS features you\'ll use every day in React.',
        description: 'JS refresher: variables, arrays, functions',
        descriptionLong: 'JavaScript essentials for React: variables (const, let), arrays, arrow functions, destructuring, and object literals.',
        keyPoints: ['const vs let', 'Array methods: map, filter, find', 'Arrow functions', 'Destructuring'],
        resources: [{ title: 'JavaScript', url: `${FSO_BASE}/part1/java_script` }],
        exercise: 'Practice array map and filter on a list of objects',
        quiz: [
          { q: 'map returns?', options: ['A single value', 'A new array', 'Original array', 'Undefined'], correct: 1 },
          { q: 'Arrow function: x => x*2 is equivalent to?', options: ['function(x){return x*2}', 'x: x*2', 'lambda x: x*2', 'def x: x*2'], correct: 0 }
        ]
      },
      {
        id: '201-3',
        title: 'Component State, Event Handlers',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your counter needs to update when the user clicks. Your form needs to track input. useState holds values that change; event handlers respond to user actions. This is how React makes UI interactive.',
        description: 'useState, event handlers, conditional rendering',
        descriptionLong: 'Use useState for component state. Handle clicks and form input with event handlers. Conditionally render content.',
        keyPoints: ['useState hook for state', 'Event handlers (onClick, onChange)', 'Controlled components', 'Conditional rendering'],
        codeExample: `const [count, setCount] = useState(0)
return <button onClick={() => setCount(count + 1)}>Clicked {count}</button>`,
        resources: [{ title: 'Component state, event handlers', url: `${FSO_BASE}/part1/component_state_event_handlers` }],
        exercise: 'Build a counter and a button that toggles text visibility',
        quiz: [
          { q: 'useState returns?', options: ['Just the value', 'Value and setter', 'Setter only', 'A component'], correct: 1 },
          { q: 'Event handler receives?', options: ['Nothing', 'Event object', 'Component props', 'State'], correct: 1 }
        ]
      },
      {
        id: '201-4',
        title: 'A More Complex State, Debugging React Apps',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Complex state, debugging with console.log',
        descriptionLong: 'Managing multiple pieces of state. Debugging React apps with console.log and React DevTools. Common pitfalls.',
        keyPoints: ['Avoid mutating state directly', 'Use console.log for debugging', 'React DevTools', "Don't render objects directly"],
        resources: [{ title: 'A more complex state, debugging', url: `${FSO_BASE}/part1/a_more_complex_state_debugging_react_apps` }],
        exercise: 'Add form validation and debug a broken component',
        quiz: [
          { q: 'To update state you must?', options: ['Mutate the variable', 'Call the setter function', 'Use this.setState', 'Reassign directly'], correct: 1 },
          { q: 'Objects as React children cause?', options: ['Nothing', 'Warning', 'Error', 'Re-render'], correct: 2 }
        ]
      }
    ]
  },
  {
    day: 202,
    week: 40,
    title: 'Part 2: Communicating with Server',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Render collections, handle forms, fetch data from server, alter data via REST API. Add styles to React app.',
    lessons: [
      {
        id: '202-1',
        title: 'Rendering a Collection, Modules',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'map, key prop, refactoring components into modules',
        descriptionLong: 'Render lists with map. Use key prop for list items. Split components into separate files (ES6 modules).',
        keyPoints: ['notes.map(note => <li key={note.id}>...)', 'Key must be unique', 'Separate components into files', 'Import/export modules'],
        resources: [{ title: 'Rendering a collection, modules', url: `${FSO_BASE}/part2/rendering_a_collection_modules` }],
        exercise: 'Refactor a list into a Note component in its own file',
        quiz: [
          { q: 'Key attribute purpose?', options: ['Styling', 'React to track items', 'CSS class', 'Accessibility'], correct: 1 },
          { q: 'Array index as key is?', options: ['Recommended', 'Anti-pattern', 'Required', 'Optional'], correct: 1 }
        ]
      },
      {
        id: '202-2',
        title: 'Forms',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Controlled components, form submission',
        descriptionLong: 'Form inputs as controlled components. Handle form submission. Prevent default behavior with e.preventDefault().',
        keyPoints: ['Controlled inputs (value + onChange)', 'Form onSubmit handler', 'e.preventDefault()', 'Collecting form data'],
        resources: [{ title: 'Forms', url: `${FSO_BASE}/part2/forms` }],
        exercise: 'Build a form that adds items to a list',
        quiz: [
          { q: 'Controlled input needs?', options: ['Just value', 'value and onChange', 'Just onChange', 'name only'], correct: 1 },
          { q: 'e.preventDefault() prevents?', options: ['Re-render', 'Default form submit', 'Event bubbling', 'State update'], correct: 1 }
        ]
      },
      {
        id: '202-3',
        title: 'Getting Data from Server',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'useEffect, fetch/axios, REST API',
        descriptionLong: 'Fetch data from server with useEffect and fetch/axios. Display loading and error states. REST API basics.',
        keyPoints: ['useEffect for side effects', 'fetch or axios for HTTP', 'Empty deps array = run once', 'Loading and error states'],
        codeExample: `useEffect(() => {
  fetch(url).then(res => res.json()).then(setData)
}, [])`,
        resources: [{ title: 'Getting data from server', url: `${FSO_BASE}/part2/getting_data_from_server` }],
        exercise: 'Fetch notes from JSON API and display with loading state',
        quiz: [
          { q: 'useEffect empty deps [] runs?', options: ['Every render', 'Once on mount', 'Never', 'On unmount'], correct: 1 },
          { q: 'fetch returns?', options: ['JSON', 'Promise', 'Data directly', 'Callback'], correct: 1 }
        ]
      },
      {
        id: '202-4',
        title: 'Altering Data in Server',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'POST, PUT, DELETE, REST conventions',
        descriptionLong: 'Send POST/PUT/DELETE requests to alter server data. RESTful API design. Updating UI after mutations.',
        keyPoints: ['POST for create', 'PUT for update', 'DELETE for remove', 'Update local state after success'],
        resources: [{ title: 'Altering data in server', url: `${FSO_BASE}/part2/altering_data_in_server` }],
        exercise: 'Implement add, edit, delete for notes app',
        quiz: [
          { q: 'REST POST typically creates?', options: ['Read', 'Update', 'New resource', 'Delete'], correct: 2 },
          { q: 'Content-Type for JSON?', options: ['text/plain', 'application/json', 'text/json', 'html'], correct: 1 }
        ]
      },
      {
        id: '202-5',
        title: 'Adding Styles to React App',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'CSS in React, inline styles, classes',
        descriptionLong: 'Add CSS to React: external stylesheets, inline styles, CSS modules. Organize styles for components.',
        keyPoints: ['Import CSS files', 'className for classes', 'Inline style = object', 'CSS Modules for scoping'],
        resources: [{ title: 'Adding styles to React app', url: `${FSO_BASE}/part2/adding_styles_to_react_app` }],
        exercise: 'Style the notes app with CSS',
        quiz: [
          { q: 'Inline style in React is?', options: ['String', 'Object', 'Array', 'Function'], correct: 1 },
          { q: 'HTML class in React is?', options: ['class', 'className', 'classNames', 'cssClass'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 203,
    week: 41,
    title: 'Part 3: Programming a Server with Node.js and Express',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Build a REST API with Node.js and Express. Routes, middleware, deploying to Fly.io or Render.',
    lessons: [
      {
        id: '203-1',
        title: 'Node.js and Express',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Express server, routes, middleware',
        descriptionLong: 'Create an Express server. Define routes for GET/POST/PUT/DELETE. Use middleware. Serve JSON.',
        keyPoints: ['Express app.get, app.post', 'req.params, req.body', 'Middleware (e.g. express.json())', 'REST resource naming'],
        resources: [{ title: 'Part 3 - Node.js and Express', url: `${FSO_BASE}/part3` }],
        exercise: 'Build a notes backend with CRUD endpoints',
        quiz: [
          { q: 'express.json() parses?', options: ['URL params', 'Request body as JSON', 'Headers only', 'Query string'], correct: 1 },
          { q: 'REST /api/notes/:id gets id via?', options: ['req.body', 'req.params.id', 'req.query', 'req.headers'], correct: 1 }
        ]
      },
      {
        id: '203-2',
        title: 'Deploying App to Internet',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Deploy to Fly.io, Render, or similar',
        descriptionLong: 'Deploy Node/Express app to Fly.io or Render. Environment variables. Production vs development.',
        keyPoints: ['Fly.io or Render for deployment', 'Environment variables', 'Procfile / start script', 'CORS for frontend'],
        resources: [{ title: 'Part 3 - Deploying', url: `${FSO_BASE}/part3` }],
        exercise: 'Deploy your notes API to the internet',
        quiz: [
          { q: 'CORS allows?', options: ['Same-origin only', 'Cross-origin requests', 'No requests', 'Only GET'], correct: 1 },
          { q: 'env vars store?', options: ['Code', 'Secrets and config', 'HTML', 'Database'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 204,
    week: 41,
    title: 'Part 4: Testing Express Servers, User Administration',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Unit and integration testing. User authentication. Testing React apps.',
    lessons: [
      {
        id: '204-1',
        title: 'Structure of Backend Application',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Project structure, separation of concerns',
        descriptionLong: 'Organize backend: controllers, models, routers. Separation of concerns. Config and utilities.',
        keyPoints: ['MVC-like structure', 'Routes, controllers, models', 'Config module', 'Error handling'],
        resources: [{ title: 'Part 4 - Backend structure', url: `${FSO_BASE}/part4` }],
        exercise: 'Refactor backend into clear layers',
        quiz: []
      },
      {
        id: '204-2',
        title: 'Testing the Backend',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Unit tests, integration tests, supertest',
        descriptionLong: 'Test Express API with Vitest/Jest and supertest. Unit vs integration tests. Test database setup.',
        keyPoints: ['supertest for API tests', 'Separate test DB', 'Before/after hooks', 'Coverage'],
        resources: [{ title: 'Part 4 - Testing backend', url: `${FSO_BASE}/part4` }],
        exercise: 'Write integration tests for notes API',
        quiz: []
      },
      {
        id: '204-3',
        title: 'User Administration',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Users, authentication, JWT or sessions',
        descriptionLong: 'User model and registration. Password hashing (bcrypt). Token-based auth (JWT) or sessions.',
        keyPoints: ['User model and registration', 'Password hashing', 'JWT or session auth', 'Protected routes'],
        resources: [{ title: 'Part 4 - User administration', url: `${FSO_BASE}/part4` }],
        exercise: 'Implement user registration and login',
        quiz: []
      },
      {
        id: '204-4',
        title: 'Testing React Apps',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'React Testing Library, user-event',
        descriptionLong: 'Test React components with React Testing Library. render, screen, userEvent. Mocking and accessibility.',
        keyPoints: ['React Testing Library', 'render, screen, queries', 'userEvent for interactions', 'Avoid testing implementation'],
        resources: [{ title: 'Part 4 - Testing React', url: `${FSO_BASE}/part4` }],
        exercise: 'Write tests for a form and list component',
        quiz: []
      }
    ]
  },
  {
    day: 205,
    week: 41,
    title: 'Part 5: Testing React Apps',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Continue testing: custom hooks, integration tests, E2E with Cypress/Playwright.',
    lessons: [
      {
        id: '205-1',
        title: 'Login in Frontend',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Login form, token storage, protected routes',
        descriptionLong: 'Implement login form. Store token (localStorage). Send Authorization header. Conditional rendering for logged-in user.',
        keyPoints: ['Login form component', 'Store token in localStorage', 'Authorization header', 'Logout'],
        resources: [{ title: 'Part 5 - Login', url: `${FSO_BASE}/part5` }],
        exercise: 'Add login flow to notes frontend',
        quiz: []
      },
      {
        id: '205-2',
        title: 'props.children and Proptypes',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Composition, prop types',
        descriptionLong: 'Use props.children for composition. PropTypes or TypeScript for type checking.',
        keyPoints: ['props.children', 'Component composition', 'PropTypes or TypeScript'],
        resources: [{ title: 'Part 5 - Props', url: `${FSO_BASE}/part5` }],
        exercise: 'Build a Togglable component with children',
        quiz: []
      },
      {
        id: '205-3',
        title: 'Testing React Apps (Extended)',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Integration tests, E2E with Playwright',
        descriptionLong: 'Integration tests for full flows. E2E testing with Playwright or Cypress.',
        keyPoints: ['Integration tests', 'Playwright/Cypress for E2E', 'Testing async flows', 'Mocking backend'],
        resources: [{ title: 'Part 5 - Testing extended', url: `${FSO_BASE}/part5` }],
        exercise: 'Add E2E test for login and create note',
        quiz: []
      }
    ]
  },
  {
    day: 206,
    week: 42,
    title: 'Part 6: Advanced State Management',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Redux, Redux Toolkit, useReducer. Global state management.',
    lessons: [
      {
        id: '206-1',
        title: 'Flux-architecture and Redux',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Redux store, actions, reducers',
        descriptionLong: 'Flux architecture. Redux: store, actions, reducers. Unidirectional data flow.',
        keyPoints: ['Store, actions, reducers', 'dispatch and subscribe', 'Pure reducers', 'Immutability'],
        resources: [{ title: 'Part 6 - Redux', url: `${FSO_BASE}/part6` }],
        exercise: 'Implement Redux for notes filter and anecdotes',
        quiz: [
          { q: 'Redux state is?', options: ['Mutable', 'Immutable', 'Optional', 'Async'], correct: 1 },
          { q: 'Reducer receives?', options: ['State and action', 'State only', 'Action only', 'Nothing'], correct: 0 }
        ]
      },
      {
        id: '206-2',
        title: 'Redux Toolkit, Query',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'createSlice, RTK Query',
        descriptionLong: 'Redux Toolkit: createSlice, configureStore. RTK Query for server state. Less boilerplate.',
        keyPoints: ['createSlice for reducer + actions', 'RTK Query for API', 'configureStore', 'DevTools'],
        resources: [{ title: 'Part 6 - Redux Toolkit', url: `${FSO_BASE}/part6` }],
        exercise: 'Refactor to Redux Toolkit and RTK Query',
        quiz: []
      }
    ]
  },
  {
    day: 207,
    week: 42,
    title: 'Part 7: React Router, Custom Hooks, Styling',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'React Router for navigation. Custom hooks. Styling with CSS and webpack.',
    lessons: [
      {
        id: '207-1',
        title: 'React Router',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Routes, Link, useNavigate, params',
        descriptionLong: 'Set up React Router. Define routes. Link and useNavigate. Dynamic routes with params.',
        keyPoints: ['BrowserRouter, Routes, Route', 'Link and NavLink', 'useParams, useNavigate', 'Nested routes'],
        resources: [{ title: 'Part 7 - React Router', url: `${FSO_BASE}/part7` }],
        exercise: 'Add navigation and user/note detail pages',
        quiz: [
          { q: 'useParams returns?', options: ['Navigation function', 'URL params', 'Route config', 'Query string'], correct: 1 },
          { q: 'Link prevents?', options: ['Re-render', 'Full page reload', 'State loss', 'API calls'], correct: 1 }
        ]
      },
      {
        id: '207-2',
        title: 'Custom Hooks',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Extract logic into custom hooks',
        descriptionLong: 'Create custom hooks to reuse stateful logic. useField, useResource, etc.',
        keyPoints: ['Hooks are functions', 'Use other hooks inside', 'Name with use prefix', 'Reuse logic'],
        resources: [{ title: 'Part 7 - Custom hooks', url: `${FSO_BASE}/part7` }],
        exercise: 'Extract form logic into useField hook',
        quiz: []
      },
      {
        id: '207-3',
        title: 'Styling with CSS and Webpack',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Webpack config, CSS loaders',
        descriptionLong: 'Webpack configuration. CSS loaders. Build process.',
        keyPoints: ['Webpack basics', 'Loaders for CSS', 'Build and dev scripts', 'Vite vs Webpack'],
        resources: [{ title: 'Part 7 - Styling', url: `${FSO_BASE}/part7` }],
        exercise: 'Configure build and add CSS modules',
        quiz: []
      }
    ]
  },
  {
    day: 208,
    week: 43,
    title: 'Part 8: GraphQL',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'GraphQL as alternative to REST. Apollo Server and Client. Queries, mutations, subscriptions.',
    lessons: [
      {
        id: '208-1',
        title: 'GraphQL-server',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Apollo Server, schema, resolvers',
        descriptionLong: 'Build GraphQL server with Apollo Server. Define schema. Implement resolvers. GraphQL Playground.',
        keyPoints: ['Schema: types, queries, mutations', 'Resolvers', 'Apollo Server', 'N+1 and DataLoader'],
        resources: [{ title: 'Part 8 - GraphQL server', url: `${FSO_BASE}/part8` }],
        exercise: 'Create GraphQL API for library/books',
        quiz: [
          { q: 'GraphQL uses?', options: ['Multiple endpoints', 'Single endpoint', 'SOAP', 'gRPC'], correct: 1 },
          { q: 'Client specifies?', options: ['All response fields', 'Nothing', 'Only mutations', 'Headers'], correct: 0 }
        ]
      },
      {
        id: '208-2',
        title: 'React and GraphQL',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Apollo Client, useQuery, useMutation',
        descriptionLong: 'Use Apollo Client in React. useQuery and useMutation. Cache management.',
        keyPoints: ['Apollo Client', 'useQuery, useMutation', 'Cache', 'Optimistic UI'],
        resources: [{ title: 'Part 8 - React and GraphQL', url: `${FSO_BASE}/part8` }],
        exercise: 'Replace REST with GraphQL in frontend',
        quiz: []
      }
    ]
  },
  {
    day: 209,
    week: 43,
    title: 'Part 9: TypeScript',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'TypeScript for type-safe React and Node. Interfaces, generics, strict mode.',
    lessons: [
      {
        id: '209-1',
        title: 'TypeScript Basics',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Types, interfaces, unions',
        descriptionLong: 'TypeScript fundamentals: types, interfaces, unions, type narrowing. tsconfig.',
        keyPoints: ['Types and interfaces', 'Union types', 'Type narrowing', 'tsconfig.json'],
        resources: [{ title: 'Part 9 - TypeScript', url: `${FSO_BASE}/part9` }],
        exercise: 'Add types to a React component',
        quiz: [
          { q: 'interface defines?', options: ['Runtime value', 'Shape of object', 'Function', 'Class'], correct: 1 },
          { q: 'Union type A|B means?', options: ['Both', 'Either', 'Neither', 'Array'], correct: 1 }
        ]
      },
      {
        id: '209-2',
        title: 'React with TypeScript',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Typed props, useState, handlers',
        descriptionLong: 'Type React components. FC, props interfaces. Typed useState and event handlers.',
        keyPoints: ['Props interface', 'React.FC', 'Typed hooks', 'Generic components'],
        resources: [{ title: 'Part 9 - React TypeScript', url: `${FSO_BASE}/part9` }],
        exercise: 'Convert notes app to TypeScript',
        quiz: []
      }
    ]
  },
  {
    day: 210,
    week: 44,
    title: 'Part 10: React Native',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Build mobile apps with React Native. Expo. Native components and styling.',
    lessons: [
      {
        id: '210-1',
        title: 'Introduction to React Native',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Expo, View, Text, StyleSheet',
        descriptionLong: 'React Native fundamentals. Expo. Core components: View, Text, TextInput, etc. StyleSheet API.',
        keyPoints: ['Expo for development', 'View, Text, core components', 'StyleSheet', 'No CSS, RN styles'],
        resources: [{ title: 'Part 10 - React Native', url: `${FSO_BASE}/part10/introduction_to_react_native` }],
        exercise: 'Create first React Native app with Expo',
        quiz: [
          { q: 'React Native renders?', options: ['Web DOM', 'Native components', 'Canvas', 'SVG'], correct: 1 },
          { q: 'Expo provides?', options: ['Backend', 'Dev tooling + SDK', 'Database', 'Auth'], correct: 1 }
        ]
      },
      {
        id: '210-2',
        title: 'React Native Forms and Networking',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Forms, fetch, list views',
        descriptionLong: 'Forms in React Native. Fetch data. FlatList, ScrollView. Navigation.',
        keyPoints: ['Forms and inputs', 'fetch in RN', 'FlatList for lists', 'React Navigation'],
        resources: [{ title: 'Part 10 - Forms and networking', url: `${FSO_BASE}/part10` }],
        exercise: 'Build a notes list and form in React Native',
        quiz: []
      }
    ]
  },
  {
    day: 211,
    week: 44,
    title: 'Part 11: CI/CD',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Continuous Integration and Delivery. GitHub Actions, Docker, deployment pipelines.',
    lessons: [
      {
        id: '211-1',
        title: 'Introduction to CI/CD',
        duration: '40 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'GitHub Actions, workflows',
        descriptionLong: 'CI/CD concepts. GitHub Actions. Workflows for test, build, deploy.',
        keyPoints: ['CI: run tests on push', 'CD: deploy on merge', 'GitHub Actions', 'Workflow YAML'],
        resources: [{ title: 'Part 11 - CI/CD', url: `${FSO_BASE}/part11` }],
        exercise: 'Add GitHub Action to run tests on push',
        quiz: [
          { q: 'CI stands for?', options: ['Code Integration', 'Continuous Integration', 'Central Index', 'Cloud Instance'], correct: 1 },
          { q: 'GitHub Actions run?', options: ['Locally only', 'On GitHub servers', 'In browser', 'On demand'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 212,
    week: 44,
    title: 'Part 12: Containers',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'Docker containers. Dockerfile, docker-compose. Containerize and deploy.',
    lessons: [
      {
        id: '212-1',
        title: 'Introduction to Containers',
        duration: '45 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Docker, Dockerfile, images',
        descriptionLong: 'Docker basics. Dockerfile. Build images. Run containers. Volumes and ports.',
        keyPoints: ['Docker images and containers', 'Dockerfile', 'docker build, docker run', 'docker-compose'],
        resources: [{ title: 'Part 12 - Containers', url: `${FSO_BASE}/part12` }],
        exercise: 'Containerize the notes API with Docker',
        quiz: [
          { q: 'Docker container is?', options: ['VM', 'Lightweight isolated process', 'Cloud service', 'OS'], correct: 1 },
          { q: 'Dockerfile defines?', options: ['Deploy config', 'Image build steps', 'Network', 'Secrets'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 213,
    week: 45,
    title: 'Part 13: Using Relational Databases',
    skillPath: 'Deep Dive into Modern Web Development',
    technology: 'Full Stack Open',
    moduleOverview: 'SQL databases with Node. Migrations. Sequelize or raw SQL.',
    lessons: [
      {
        id: '213-1',
        title: 'Using Relational Databases',
        duration: '50 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'PostgreSQL, migrations, ORM',
        descriptionLong: 'Connect Node to PostgreSQL. Use migrations. Sequelize or raw SQL. Relations, joins.',
        keyPoints: ['PostgreSQL with Node', 'Migrations', 'Sequelize or raw SQL', 'Relations and joins'],
        resources: [{ title: 'Part 13 - Relational databases', url: `${FSO_BASE}/part13` }],
        exercise: 'Add PostgreSQL to notes backend with migrations',
        quiz: [
          { q: 'Migration manages?', options: ['Code', 'Schema changes', 'Deploy', 'Tests'], correct: 1 },
          { q: 'ORM stands for?', options: ['Object Relation Model', 'Object-Relational Mapping', 'Open Resource Manager', 'Optimized Relational Model'], correct: 1 }
        ]
      }
    ]
  }
];

module.exports = { fullstackOpenCurriculum };
