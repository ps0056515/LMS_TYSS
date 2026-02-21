/**
 * Guided projects for the training platform.
 * Each project has: id, title, desc, skillPath, difficulty, tier, requirements, starterHints
 * tier: 1 = Guided (step-by-step), 2 = Semi-Guided (requirements + hints), 3 = Open-Ended
 */
const PROJECTS = [
  // === Java Fundamentals (Tier 1: Guided) ===
  {
    id: 'p1',
    title: 'Hello World + Your Name',
    desc: 'Create a Java program that prints your name',
    skillPath: 'Java Full Stack',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Uses public static void main(String[] args)', 'Prints your name to console'],
    starterHints: ['Use System.out.println("YourName")', 'Class name must match filename']
  },
  {
    id: 'p2',
    title: 'Variable Explorer',
    desc: 'Demonstrate variables and data types: int, double, String, boolean',
    skillPath: 'Java Full Stack',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Declare at least 3 variables of different types', 'Print their values'],
    starterHints: ['int age = 25;', 'String name = "Alex";', 'double price = 19.99;']
  },
  {
    id: 'p3',
    title: 'Simple Calculator',
    desc: 'Build a calculator using if/else or switch for +, -, *, /',
    skillPath: 'Java Full Stack',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Takes two numbers and an operator', 'Returns correct result for +, -, *, /'],
    starterHints: ['Use Scanner or hardcode operands', 'switch (op) { case "+": return a + b; }']
  },
  {
    id: 'p4',
    title: 'Array Sum & Average',
    desc: 'Use arrays and loops to compute sum and average',
    skillPath: 'Java Full Stack',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Create an int array of at least 5 elements', 'Compute and print sum and average'],
    starterHints: ['int[] nums = {10, 20, 30, 40, 50};', 'for (int n : nums) sum += n;']
  },
  {
    id: 'p5',
    title: 'Class & Object Basics',
    desc: 'Create a class with fields and methods',
    skillPath: 'Java Full Stack',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Class with 2+ private fields', 'Constructor and getter/setter or display method'],
    starterHints: ['private String name; private int age;', 'public void display() { ... }']
  },
  {
    id: 'p6',
    title: 'Student Grade Manager',
    desc: 'Use ArrayList to store and process student grades',
    skillPath: 'Java Full Stack',
    difficulty: 'intermediate',
    tier: 2,
    requirements: ['ArrayList of grades', 'Methods: add, getAverage, getMax, getMin'],
    starterHints: ['ArrayList<Double> grades = new ArrayList<>();', 'Use loops to compute stats']
  },
  // === Java OOP & Exceptions ===
  {
    id: 'p7',
    title: 'Bank Account with Exceptions',
    desc: 'Implement withdraw/deposit with custom InsufficientFundsException',
    skillPath: 'Java Full Stack',
    difficulty: 'intermediate',
    tier: 2,
    requirements: ['Custom exception for insufficient funds', 'withdraw throws when balance < amount'],
    starterHints: ['class InsufficientFundsException extends Exception', 'if (amount > balance) throw new InsufficientFundsException(...)']
  },
  {
    id: 'p8',
    title: 'Inheritance: Shape Hierarchy',
    desc: 'Create Shape, Circle, Rectangle with area() override',
    skillPath: 'Java Full Stack',
    difficulty: 'intermediate',
    tier: 2,
    requirements: ['Shape base class', 'Circle and Rectangle extend Shape', 'Override area()'],
    starterHints: ['abstract class Shape { abstract double area(); }', 'class Circle extends Shape { ... }']
  },
  // === Spring Boot ===
  {
    id: 'p9',
    title: 'REST API: Product CRUD',
    desc: 'Spring Boot REST API with Product entity, repository, service, controller',
    skillPath: 'Java Full Stack',
    difficulty: 'intermediate',
    tier: 3,
    requirements: ['Product entity with id, name, price', 'Full CRUD: GET, POST, PUT, DELETE', 'Use JPA or in-memory list'],
    starterHints: ['@RestController @RequestMapping("/api/products")', '@GetMapping, @PostMapping, @PutMapping("/{id}"), @DeleteMapping("/{id}")']
  },
  {
    id: 'p10',
    title: 'Validation: Create User DTO',
    desc: 'POST endpoint with @Valid and Bean Validation on User DTO',
    skillPath: 'Java Full Stack',
    difficulty: 'intermediate',
    tier: 3,
    requirements: ['DTO with @NotBlank name, @Email email, @Size(min=8) password', '@Valid @RequestBody', 'Return 400 on invalid input'],
    starterHints: ['@NotBlank, @Email, @Size annotations', 'spring-boot-starter-validation dependency']
  },
  // === Python ===
  {
    id: 'p11',
    title: 'List & Dict Explorer',
    desc: 'Python: create lists and dicts, demonstrate mutations and iteration',
    skillPath: 'Python Full Stack',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Create list and dict', 'Add/remove items', 'Iterate and print key-value pairs'],
    starterHints: ['fruits = ["apple", "banana"]', 'person = {"name": "Alex", "age": 25}']
  },
  {
    id: 'p12',
    title: 'FastAPI Hello Endpoint',
    desc: 'Create a FastAPI app with GET /hello and path param /users/{id}',
    skillPath: 'Python Full Stack',
    difficulty: 'intermediate',
    tier: 2,
    requirements: ['GET /hello returns {"message": "Hello"}', 'GET /users/{user_id} returns {"user_id": user_id}'],
    starterHints: ['from fastapi import FastAPI', '@app.get("/hello")', '@app.get("/users/{user_id}")']
  },
  // === Frontend ===
  {
    id: 'p13',
    title: 'DOM: Dynamic List',
    desc: 'Add/remove list items via JavaScript DOM manipulation',
    skillPath: 'Frontend Technologies',
    difficulty: 'beginner',
    tier: 1,
    requirements: ['Input + Add button', 'Display items in ul/ol', 'Remove button per item'],
    starterHints: ['document.createElement("li")', 'element.addEventListener("click", ...)', 'appendChild, removeChild']
  },
  {
    id: 'p14',
    title: 'React: Counter Component',
    desc: 'Create a counter with useState, increment/decrement buttons',
    skillPath: 'Frontend Technologies',
    difficulty: 'intermediate',
    tier: 2,
    requirements: ['useState for count', 'Buttons: +1 and -1', 'Display current count'],
    starterHints: ['const [count, setCount] = useState(0)', 'onClick={() => setCount(c => c + 1)}']
  },
  {
    id: 'p15',
    title: 'REST Client: Fetch Products',
    desc: 'Fetch data from /api/products and render list (React or vanilla JS)',
    skillPath: 'Frontend Technologies',
    difficulty: 'intermediate',
    tier: 2,
    requirements: ['fetch("/api/products") or mock URL', 'Handle loading and error states', 'Display product names in a list'],
    starterHints: ['fetch(url).then(r => r.json()).then(data => ...)', 'useState for products, loading, error']
  }
];

const VALID_STATUSES = ['draft', 'submitted'];
const CODE_MAX_LENGTH = 50_000;

function getProjectById(id) {
  return PROJECTS.find((p) => p.id === id);
}

function isValidProjectId(id) {
  return !!getProjectById(id);
}

function isValidStatus(status) {
  return VALID_STATUSES.includes(status);
}

module.exports = {
  PROJECTS,
  CODE_MAX_LENGTH,
  getProjectById,
  isValidProjectId,
  isValidStatus
};
