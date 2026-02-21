module.exports = [
  {
    id: 'iq1',
    question: 'Explain the difference between == and equals() in Java.',
    difficulty: 'beginner',
    topic: 'Java Basics',
    answer: '== compares object references (memory addresses), while equals() compares logical content. For primitives, == compares values. For objects, equals() must be overridden to compare meaningfully; by default it behaves like ==.',
    explanation: 'Use == when checking reference equality; override equals() (and hashCode()) for value equality. Strings should use equals(), not ==.'
  },
  {
    id: 'iq2',
    question: 'What is the difference between ArrayList and LinkedList?',
    difficulty: 'intermediate',
    topic: 'Collections',
    answer: 'ArrayList is backed by a dynamic array; LinkedList is a doubly linked list. ArrayList offers O(1) random access, O(1) amortized add-at-end, but O(n) insert/remove in the middle. LinkedList has O(n) random access but O(1) insert/remove at head/tail.',
    explanation: 'Use ArrayList for most cases. Prefer LinkedList for frequent add/remove at the ends or when using as a queue/deque.'
  },
  {
    id: 'iq3',
    question: 'Explain REST principles. What makes an API RESTful?',
    difficulty: 'intermediate',
    topic: 'REST',
    answer: 'REST uses resources (URIs), HTTP methods (GET, POST, PUT, DELETE), stateless communication, and typically JSON/XML. RESTful means: resource-based URLs, proper HTTP verbs, stateless, and often HATEOAS (links in responses).',
    explanation: 'GET for read, POST for create, PUT/PATCH for update, DELETE for remove. Use proper status codes (200, 201, 404, etc.).'
  },
  {
    id: 'iq4',
    question: 'What is dependency injection? How does Spring implement it?',
    difficulty: 'intermediate',
    topic: 'Spring',
    answer: 'Dependency injection (DI) means objects receive their dependencies from outside rather than creating them. Spring uses IoC container: you define beans (e.g. @Component, @Service), and Spring injects them via @Autowired constructors, fields, or setters.',
    explanation: 'Benefits: loose coupling, testability (mock dependencies), centralized configuration. Constructor injection is preferred over field injection.'
  },
  {
    id: 'iq5',
    question: 'Explain ACID properties in databases.',
    difficulty: 'intermediate',
    topic: 'Database',
    answer: 'ACID: Atomicity (all-or-nothing), Consistency (valid state before and after), Isolation (concurrent transactions don’t interfere), Durability (committed data survives crashes).',
    explanation: 'Transactions that commit either fully apply or fully roll back. Isolation levels (READ UNCOMMITTED to SERIALIZABLE) control visibility of uncommitted changes.'
  },
  {
    id: 'iq6',
    question: 'What is the N+1 query problem? How do you fix it?',
    difficulty: 'advanced',
    topic: 'JPA',
    answer: 'N+1: one query loads parent entities, then N extra queries (one per parent) to load children. Fixes: eager fetch (FetchType.EAGER), @EntityGraph, JOIN FETCH in JPQL, or batch fetch.',
    explanation: 'Example: loading 100 authors triggers 1 + 100 queries for books. Use JOIN FETCH or EntityGraph to load in a single (or few) query.'
  },
  {
    id: 'iq7',
    question: 'Describe the difference between GET and POST.',
    difficulty: 'beginner',
    topic: 'HTTP',
    answer: 'GET is idempotent and safe; used for reads. Parameters in URL. POST is for creating/submitting data; body can be large. Not idempotent—repeating may create duplicates.',
    explanation: 'GET can be cached; POST should not be. Use POST for forms that change state, file uploads, or sensitive data.'
  },
  {
    id: 'iq8',
    question: 'What is a circuit breaker pattern?',
    difficulty: 'advanced',
    topic: 'Microservices',
    answer: 'Circuit breaker prevents cascading failures when a service is down. States: closed (normal), open (fail fast), half-open (test recovery). After failures exceed threshold, it opens and stops calling the failing service.',
    explanation: 'Libraries like Resilience4j or Hystrix implement this. Prevents threads from waiting on timeouts when a downstream service is unreachable.'
  }
];
