/**
 * 6-week Java Full Stack bootcamp curriculum
 * Enhanced with: prerequisites, summary, pitfalls, resources, hints, starter code, solutions, module overviews
 */
const courseCurriculum = [
  {
    day: 1,
    week: 1,
    title: 'Java Fundamentals & Setup',
    skillPath: 'Java Full Stack',
    moduleOverview: 'This module gets you ready for Java development. You\'ll install the JDK and IntelliJ IDEA, learn variables and data types, and write your first programs. By day end, you\'ll be comfortable with the basics of Java syntax and project structure.',
    lessons: [
      {
        id: '1-1',
        title: 'Setting Up Your Development Environment',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re starting your journey as a Java developer. Before writing any code, you need a working environment: the JDK to compile and run Java, and an IDE to write and debug efficiently.',
        description: 'Install JDK 17 and IntelliJ IDEA',
        descriptionLong: 'Before writing Java code, you need two things: the Java Development Kit (JDK), which includes the compiler and runtime, and an IDE (Integrated Development Environment) to write and run code efficiently. This lesson walks you through installing JDK 17 and IntelliJ IDEA Community Edition, then creating and running your first Java project.',
        prerequisites: [],
        keyPoints: [
          'Install and verify JDK 17 on your system',
          'Configure IntelliJ IDEA for Java development',
          'Create, compile, and run your first Java project',
          'Navigate project structure and run configuration'
        ],
        codeExample: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
        codeExamples: [
          { title: 'Verify JDK installation', code: `// Run in terminal: java -version
// Expected: java version "17.x.x"

public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}` },
          { title: 'Minimal runnable Java class', code: `// Save as HelloWorld.java
// In IntelliJ: Right-click -> Run 'HelloWorld'

public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}` },
          { title: 'Project structure and main entry point', code: `// src/main/java/com/example/HelloWorld.java
// main() is the program entry point - JVM calls it when you run the class

public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("SkillForge - Let's learn Java!");
    }
}` }
        ],
        summary: 'You now have a working Java environment: JDK 17 for compiling and running Java, and IntelliJ IDEA for editing and debugging. You can create a new project, write a main() method, and run it. This foundation supports all subsequent lessons.',
        progressiveLevels: [
          'Level 1: Install and verify JDK, run HelloWorld',
          'Level 2: Create project in IntelliJ, understand structure',
          'Level 3: Run from terminal with javac/java commands'
        ],
        recallPrompt: 'Before moving on, can you recall: What is the role of the JDK vs the IDE?',
        reviewCheckpoint: 'Self-check: Can you create a new Java project and run it without looking at the steps?',
        relatedLessons: ['1-2'],
        pitfalls: [
          'Using an older JDK (e.g., 8 or 11) may cause compatibility issues—stick to JDK 17.',
          'Class name must match the filename (HelloWorld.java → public class HelloWorld).',
          'Forgetting to save before running can cause stale output.'
        ],
        resources: [
          { title: 'Oracle JDK 17 Download', url: 'https://www.oracle.com/java/technologies/downloads/' },
          { title: 'IntelliJ IDEA Community Edition', url: 'https://www.jetbrains.com/idea/download/' },
          { title: 'Java Naming Conventions', url: 'https://www.oracle.com/java/technologies/javase/codeconventions-namingconventions.html' }
        ],
        exercise: 'Create a HelloWorld program that prints your name',
        quiz: [
          { q: 'What does JDK stand for?', options: ['Java Development Kit', 'Java Debug Kit', 'Java Data Key'], correct: 0 },
          { q: 'Which method does the JVM call when you run a Java program?', options: ['main()', 'start()', 'run()'], correct: 0 },
          { q: 'What must the Java class name match?', options: ['The filename', 'The package name', 'The project name'], correct: 0 },
          { q: 'Which JDK version is recommended for this course?', options: ['JDK 17', 'JDK 8', 'JDK 11'], correct: 0 },
          { q: 'What is IntelliJ IDEA?', options: ['An IDE for Java development', 'A compiler', 'A runtime environment'], correct: 0 },
          { q: 'Where does execution begin in a Java program?', options: ['The main() method', 'The first line of code', 'The constructor'], correct: 0 },
          { q: 'What does System.out.println do?', options: ['Prints to the console', 'Reads from keyboard', 'Writes to a file'], correct: 0 },
          { q: 'What is the correct signature for main?', options: ['public static void main(String[] args)', 'public void main()', 'static main(String[] args)'], correct: 0 }
        ],
        exerciseDetail: {
          text: 'Create a HelloWorld program that prints your name',
          difficulty: 'beginner',
          hints: [
            'Start with: public class HelloWorld { ... }',
            'Add: public static void main(String[] args) { ... }',
            'Use: System.out.println("Your Name");'
          ],
          starterCode: `public class HelloWorld {
    public static void main(String[] args) {
        // TODO: Replace with your name
        System.out.println("");
    }
}`,
          solutionCode: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Your Name");
    }
}`,
          testCases: [{ input: '', expectedOutput: 'Your Name' }]
        }
      },
      {
        id: '1-2',
        title: 'Variables and Data Types',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You have your IDE set up. Now you need to understand how Java stores data—primitives live on the stack, references point to objects on the heap. This distinction matters for performance and correctness.',
        description: 'Learn primitive types and variables',
        descriptionLong: 'Variables hold data that your program uses. Java has primitive types (int, double, boolean, etc.) and reference types like String. You\'ll learn how to declare variables, assign values, follow naming conventions, convert between types, and use variables in expressions.',
        prerequisites: ['1-1'],
        keyPoints: [
          'Declare variables using primitive types (int, double, boolean) and String',
          'Apply proper naming conventions and type-safe assignments',
          'Perform type conversion (implicit and explicit casting)',
          'Combine variables in expressions and output'
        ],
        codeExample: `public class Variables {
    public static void main(String[] args) {
        int age = 25;
        double price = 19.99;
        String name = "Alex";
        System.out.println(name + " is " + age + " years old");
    }
}`,
        codeExamples: [
          { title: 'Declare primitive types and String', code: `public class Variables {
    public static void main(String[] args) {
        int age = 25;
        double price = 19.99;
        boolean inStock = true;
        String name = "Alex";
        System.out.println(name + " is " + age + " years old");
    }
}` },
          { title: 'Naming conventions and type-safe assignment', code: `public class NamingDemo {
    public static void main(String[] args) {
        int itemCount = 10;      // camelCase for variables
        double unitPrice = 9.99;  // descriptive names
        String productName = "Widget";
        // int x = "wrong";  // Compile error - type mismatch
    }
}` },
          { title: 'Type conversion (casting)', code: `public class TypeConversion {
    public static void main(String[] args) {
        int a = 5;
        double b = a;           // implicit: int -> double (widening)
        System.out.println(b);  // 5.0
        
        double x = 9.78;
        int y = (int) x;        // explicit: double -> int (narrowing)
        System.out.println(y);  // 9
    }
}`,
            expectedOutput: '5.0\n9',
            badExample: `double x = 9.78;
int y = x;  // ERROR: possible lossy conversion - need (int) x` },
          { title: 'Expressions and output', code: `public class Expressions {
    public static void main(String[] args) {
        int qty = 3;
        double price = 12.50;
        double total = qty * price;
        System.out.println("Total: $" + total);  // Total: $37.5
    }
}` }
        ],
        summary: 'You can now declare variables of different types, use proper naming, cast when needed, and combine variables in expressions. These skills are used in every Java program.',
        progressiveLevels: [
          'Level 1: Declare int, double, String and use in expressions',
          'Level 2: Understand primitive vs reference, casting',
          'Level 3: Common gotchas: int division, String comparison with equals()'
        ],
        recallPrompt: 'Do you remember from the previous lesson: What does main(String[] args) mean?',
        reviewCheckpoint: 'Can you explain the difference between a primitive and a reference type in one sentence?',
        relatedLessons: ['1-1', '2-1'],
        pitfalls: [
          'int division truncates: 5/2 = 2, not 2.5. Use double: 5.0/2 = 2.5.',
          'Uninitialized local variables cause compile errors—always assign before use.',
          'String is a reference type; use equals() for comparison, not ==.'
        ],
        resources: [
          { title: 'Java Primitive Types', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html' },
          { title: 'Type Conversion', url: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html' }
        ],
        whiteboardDiagram: `PRIMITIVE vs REFERENCE (Memory Model)
─────────────────────────────────────────────

  int x = 5;                    String s = "hello";
  ┌─────────────┐               ┌─────────────┐
  │ Stack       │               │ Stack       │
  │  x: 5       │               │  s: ───┐     │
  │  (value)    │               └───────│─────┘
  └─────────────┘                       │
                                        ▼
                                 ┌─────────────┐
                                 │ Heap        │
                                 │ "hello"     │
                                 └─────────────┘

  Primitive: value stored directly in variable.
  Reference: variable holds address (pointer) to heap object.`,
        quiz: [
          { q: 'Where is a primitive value stored?', options: ['Directly in the variable', 'On the heap', 'In a pointer', 'In a reference'], correct: 0 },
          { q: 'String is a ___ type in Java?', options: ['Reference', 'Primitive', 'Both', 'Neither'], correct: 0 },
          { q: 'a = b for reference types means?', options: ['Both point to same object', 'Copy is made', 'Error', 'b is cleared'], correct: 0 },
          { q: 'To compare String contents use?', options: ['equals()', '==', 'compare()', 'match()'], correct: 0 },
          { q: 'int division 5/2 gives?', options: ['2', '2.5', '3', '2.0'], correct: 0 }
        ],
        exercise: 'Create variables for a product (name, price, quantity) and print a summary',
        exerciseDetail: {
          text: 'Create variables for a product (name, price, quantity) and print a summary',
          difficulty: 'beginner',
          hints: [
            'Use String for name, double for price, int for quantity.',
            'Calculate total as price * quantity.',
            'Use + to concatenate strings: "Total: $" + total'
          ],
          starterCode: `public class ProductSummary {
    public static void main(String[] args) {
        String name = "";   // TODO: product name
        double price = 0;  // TODO: price
        int quantity = 0;  // TODO: quantity
        // TODO: calculate total and print summary
    }
}`,
          solutionCode: `public class ProductSummary {
    public static void main(String[] args) {
        String name = "Widget";
        double price = 9.99;
        int quantity = 3;
        double total = price * quantity;
        System.out.println("Product: " + name);
        System.out.println("Price: $" + price + ", Qty: " + quantity);
        System.out.println("Total: $" + total);
    }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 2,
    week: 1,
    title: 'Control Flow & Methods',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Learn to control how your program executes with conditionals (if-else, switch) and loops (for, while). Then organize code into reusable methods with parameters and return values. These are core building blocks for all programs.',
    lessons: [
      {
        id: '2-1',
        title: 'Conditionals and Loops',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Programs need to make decisions and repeat actions. Imagine validating user input or printing a table—you\'ll use if/else for branches and for/while for loops.',
        description: 'if/else, switch, for, while',
        descriptionLong: 'Programs often need to branch (make decisions) and repeat actions. Java provides if-else and switch for conditionals, and for/while for loops. You\'ll also use break and continue to control loop flow. These constructs appear in virtually every application.',
        prerequisites: ['1-1', '1-2'],
        keyPoints: [
          'Write conditional logic using if-else and switch statements',
          'Implement for and while loops to iterate over data',
          'Use break and continue to control loop flow',
          'Combine conditionals and loops to solve problems'
        ],
        codeExample: `public class Loops {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i % 2 == 0) continue;
            System.out.println("Odd: " + i);
        }
    }
}`,
        codeExamples: [
          { title: 'if-else and switch', code: `public class Conditionals {
    public static void main(String[] args) {
        int score = 85;
        if (score >= 90) System.out.println("A");
        else if (score >= 80) System.out.println("B");
        else System.out.println("C");
        
        String day = "MONDAY";
        switch (day) {
            case "MONDAY": System.out.println("Start of week"); break;
            case "FRIDAY": System.out.println("Almost weekend"); break;
            default: System.out.println("Midweek");
        }
    }
}` },
          { title: 'for and while loops', code: `public class Loops {
    public static void main(String[] args) {
        // for loop - known iterations
        for (int i = 0; i < 5; i++) {
            System.out.println("Count: " + i);
        }
        
        // while loop - unknown iterations
        int n = 0;
        while (n < 3) {
            System.out.println("n = " + n);
            n++;
        }
    }
}` },
          { title: 'break and continue', code: `public class BreakContinue {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 5) continue;  // skip 5
            if (i == 8) break;     // stop at 8
            System.out.println(i); // 1,2,3,4,6,7
        }
    }
}` },
          { title: 'Combining conditionals and loops', code: `public class Combined {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) continue;  // print only odds
            System.out.println("Odd: " + i);
        }
    }
}` }
        ],
        summary: 'You can branch with if-else and switch, iterate with for and while, and use break/continue. Combining these lets you solve complex logic problems.',
        progressiveLevels: [
          'Level 1: if-else, basic for loop',
          'Level 2: switch, while, break/continue',
          'Level 3: Nested conditionals and loops'
        ],
        recallPrompt: 'From Variables: What happens with int division 5/2?',
        reviewCheckpoint: 'Can you draw the for-loop flow: init → condition → body → update?',
        relatedLessons: ['1-2', '2-2'],
        pitfalls: [
          'In for loops, loop variable scope: for (int i=0;...) means i exists only inside the loop.',
          'Switch without break falls through to the next case—add break unless intentional.',
          'Infinite loops: ensure while condition eventually becomes false.'
        ],
        resources: [
          { title: 'Control Flow Statements', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html' }
        ],
        whiteboardDiagram: `FOR LOOP FLOW (Whiteboard)
─────────────────────────────────────────────

  for (int i = 0; i < 3; i++) { ... }

      ┌─────────────────┐
      │ 1. INIT: i = 0   │
      └────────┬─────────┘
               ▼
      ┌─────────────────┐     false
      │ 2. CONDITION     │──────────► exit loop
      │    i < 3 ?       │
      └────────┬─────────┘
               │ true
               ▼
      ┌─────────────────┐
      │ 3. BODY: run code│
      └────────┬─────────┘
               ▼
      ┌─────────────────┐
      │ 4. UPDATE: i++   │
      └────────┬─────────┘
               │
               └──► back to step 2`,
        quiz: [
          { q: 'for loop: init runs how many times?', options: ['Once', 'Every iteration', 'Never', 'Twice'], correct: 0 },
          { q: 'continue skips to?', options: ['Next iteration', 'End of loop', 'Start of program', 'Break'], correct: 0 },
          { q: 'break does what?', options: ['Exits the loop', 'Skips one iteration', 'Pauses', 'Restarts'], correct: 0 },
          { q: 'for (int i=0; i<3; i++) runs body how many times?', options: ['3', '2', '4', '0'], correct: 0 },
          { q: 'while condition is checked when?', options: ['Before each iteration', 'After only', 'Once', 'Never'], correct: 0 }
        ],
        exercise: 'Write a program that prints numbers 1-10, skipping 5',
        exerciseDetail: {
          text: 'Write a program that prints numbers 1-10, skipping 5',
          difficulty: 'beginner',
          hints: [
            'Use a for loop: for (int i = 1; i <= 10; i++)',
            'Inside the loop, add: if (i == 5) continue;',
            'Then print i: System.out.println(i);'
          ],
          starterCode: `public class SkipFive {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            // TODO: skip 5 using continue
            System.out.println(i);
        }
    }
}`,
          solutionCode: `public class SkipFive {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 5) continue;
            System.out.println(i);
        }
    }
}`,
          testCases: []
        }
      },
      {
        id: '2-2',
        title: 'Methods and Parameters',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Instead of repeating the same logic everywhere, you organize code into reusable methods. This keeps programs maintainable—change once, use everywhere.',
        description: 'Creating reusable methods',
        descriptionLong: 'Methods encapsulate logic into reusable blocks. You define methods with parameters and return types, call them from elsewhere, and use overloading when the same operation works on different types. Good methods are single-purpose and well-named.',
        prerequisites: ['2-1'],
        keyPoints: [
          'Define methods with parameters and return types',
          'Call methods and use their return values',
          'Apply method overloading for different argument types',
          'Structure code into reusable, single-purpose methods'
        ],
        codeExample: `public class Methods {
    public static int add(int a, int b) {
        return a + b;
    }
    
    public static void main(String[] args) {
        System.out.println(add(5, 3)); // 8
    }
}`,
        codeExamples: [
          { title: 'Methods with parameters and return', code: `public class Methods {
    public static int add(int a, int b) {
        return a + b;
    }
    
    public static void main(String[] args) {
        System.out.println(add(5, 3));  // 8
        System.out.println(add(10, 20)); // 30
    }
}` },
          { title: 'Using return values', code: `public class ReturnDemo {
    public static double area(double width, double height) {
        return width * height;
    }
    
    public static void main(String[] args) {
        double a = area(5.0, 3.0);
        System.out.println("Area: " + a);  // 15.0
    }
}` },
          { title: 'Method overloading', code: `public class Overload {
    public static int add(int a, int b) { return a + b; }
    public static double add(double a, double b) { return a + b; }
    public static String add(String a, String b) { return a + b; }
    
    public static void main(String[] args) {
        System.out.println(add(1, 2));        // 3
        System.out.println(add(1.5, 2.5));   // 4.0
        System.out.println(add("Hi ", "there")); // Hi there
    }
}` },
          { title: 'Reusable single-purpose methods', code: `public class Reusable {
    public static boolean isEven(int n) { return n % 2 == 0; }
    public static int square(int n) { return n * n; }
    
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (isEven(i)) System.out.println(square(i));
        }
    }
}` }
        ],
        summary: 'You can define and call methods, pass parameters, use return values, and overload methods. This structure keeps code maintainable and testable.',
        progressiveLevels: [
          'Level 1: Define method with params and return',
          'Level 2: Call methods, use return values',
          'Level 3: Method overloading (same name, different params)'
        ],
        recallPrompt: 'What does break do vs continue in a loop?',
        reviewCheckpoint: 'Can you explain pass-by-value for primitives in one sentence?',
        relatedLessons: ['2-1', '3-1'],
        pitfalls: [
          'Void methods return nothing—don\'t use them in expressions.',
          'Parameters are passed by value; modifying a primitive doesn\'t affect the caller.',
          'Overloading is by parameter list, not return type alone.'
        ],
        resources: [
          { title: 'Defining Methods', url: 'https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html' }
        ],
        quiz: [
          { q: 'A method returns a value with?', options: ['return statement', 'assign', 'print', 'void'], correct: 0 },
          { q: 'Parameters are passed by?', options: ['Value (copy)', 'Reference', 'Pointer', 'Name'], correct: 0 },
          { q: 'Overloading means?', options: ['Same name, different params', 'Override parent', 'Duplicate', 'Extend'], correct: 0 },
          { q: 'void means?', options: ['No return value', 'Null return', 'Empty', 'Error'], correct: 0 }
        ],
        exercise: 'Create a method that calculates the area of a rectangle',
        exerciseDetail: {
          text: 'Create a method that calculates the area of a rectangle',
          difficulty: 'beginner',
          hints: [
            'Method signature: public static double area(double width, double height)',
            'Return width * height',
            'Call from main: System.out.println(area(5, 3));'
          ],
          starterCode: `public class RectangleArea {
    // TODO: add area method (width, height) -> double
    public static void main(String[] args) {
        // TODO: call area(5, 3) and print result
    }
}`,
          solutionCode: `public class RectangleArea {
    public static double area(double width, double height) {
        return width * height;
    }
    public static void main(String[] args) {
        System.out.println(area(5, 3));  // 15.0
    }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 3,
    week: 1,
    title: 'Object-Oriented Programming',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Object-Oriented Programming (OOP) models real-world entities as objects with state (fields) and behavior (methods). You\'ll learn classes vs objects, constructors, encapsulation, inheritance, and polymorphism—the pillars of Java and most modern languages.',
    lessons: [
      {
        id: '3-1',
        title: 'Classes and Objects',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You\'re modeling real-world entities—a User, a Product, a BankAccount. A class is the blueprint; each object is a distinct instance with its own state.',
        description: 'Introduction to OOP in Java',
        descriptionLong: 'A class is a blueprint; an object is an instance of that blueprint. You define classes with fields (data) and methods (behavior), use constructors to initialize state, and encapsulate data with private fields and public accessors. The this keyword refers to the current object.',
        prerequisites: ['2-1', '2-2'],
        keyPoints: [
          'Distinguish between classes (blueprints) and objects (instances)',
          'Define constructors to initialize object state',
          'Use instance variables and the this keyword correctly',
          'Encapsulate data with private fields and public methods'
        ],
        codeExample: `public class Person {
    private String name;
    private int age;
    
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public void introduce() {
        System.out.println("Hi, I'm " + name);
    }
}`,
        codeExamples: [
          { title: 'Class vs object (blueprint vs instance)', code: `// Class = blueprint
public class Person {
    private String name;
    private int age;
    
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

// In main: Person p1 = new Person("Alice", 30);  // object = instance
//         Person p2 = new Person("Bob", 25);     // another instance` },
          { title: 'Constructors and this keyword', code: `public class Person {
    private String name;  // instance variable
    private int age;
    
    public Person(String name, int age) {
        this.name = name;  // this. distinguishes param from field
        this.age = age;
    }
}` },
          { title: 'Instance variables and this', code: `public class Counter {
    private int count;  // each object has its own count
    
    public Counter() { this.count = 0; }
    public void increment() { this.count++; }
    public int getCount() { return this.count; }
}` },
          { title: 'Encapsulation with private fields', code: `public class BankAccount {
    private double balance;  // private - can't access from outside
    
    public void deposit(double amount) {
        if (amount > 0) balance += amount;  // controlled access
    }
    public double getBalance() { return balance; }
}` }
        ],
        summary: 'You understand classes vs objects, constructors, instance variables, and encapsulation. You can model real-world entities as Java classes.',
        progressiveLevels: [
          'Level 1: Class with fields and constructor',
          'Level 2: Encapsulation (private fields, public getters)',
          'Level 3: Multiple objects, this keyword'
        ],
        recallPrompt: 'What is the difference between a method parameter and an instance variable?',
        reviewCheckpoint: 'Can you explain class vs object using a blueprint analogy?',
        relatedLessons: ['2-2', '3-2'],
        pitfalls: [
          'Default constructor disappears when you add a custom one—add no-arg constructor if needed.',
          'this is required when parameter name shadows a field.',
          'Leaving fields public breaks encapsulation—use private + getters/setters.'
        ],
        resources: [
          { title: 'Classes and Objects', url: 'https://docs.oracle.com/javase/tutorial/java/concepts/' }
        ],
        whiteboardDiagram: `CLASS vs OBJECT (Blueprint vs Instance)
─────────────────────────────────────────────

  class Person {           Person p = new Person("Alice", 30);
    String name;    →      ┌─────────────────┐
    int age;               │ name: "Alice"   │
    Person(n,a){...}       │ age: 30         │
  }                        └─────────────────┘
   (blueprint)                   (instance)`,
        quiz: [
          { q: 'A class is a?', options: ['Blueprint', 'Object', 'Variable', 'Method'], correct: 0 },
          { q: 'new Keyword() creates?', options: ['An object/instance', 'A class', 'A reference', 'Nothing'], correct: 0 },
          { q: 'this refers to?', options: ['Current object', 'Parent', 'Child', 'Class'], correct: 0 },
          { q: 'Encapsulation uses?', options: ['private fields + public methods', 'public only', 'No access control', 'final'], correct: 0 }
        ],
        exercise: 'Create a Book class with title, author, and display method',
        exerciseDetail: {
          text: 'Create a Book class with title, author, and display method',
          difficulty: 'intermediate',
          hints: [
            'Fields: private String title, author',
            'Constructor: public Book(String title, String author)',
            'Method: public void display() { System.out.println(...); }'
          ],
          starterCode: `public class Book {
    // TODO: private String title, author
    // TODO: constructor
    // TODO: public void display()
}

// In another class: new Book("Java", "Oracle").display();`,
          solutionCode: `public class Book {
    private String title;
    private String author;
    public Book(String title, String author) {
        this.title = title;
        this.author = author;
    }
    public void display() {
        System.out.println("Book: " + title + " by " + author);
    }
}`,
          testCases: []
        }
      },
      {
        id: '3-2',
        title: 'Inheritance and Polymorphism',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You have a Person class. Now you need Employee and Customer—they share common behavior but add their own. Inheritance lets you reuse and extend without duplicating code.',
        description: 'Extending classes and method overriding',
        descriptionLong: 'Inheritance lets a subclass reuse and extend a parent class. Use extends, call super() in constructors, and override methods with @Override. Polymorphism means a parent reference can hold child objects—the actual type determines which method runs at runtime.',
        prerequisites: ['3-1'],
        keyPoints: [
          'Extend a parent class using the extends keyword',
          'Call super() to initialize parent state in constructors',
          'Override methods and use the @Override annotation',
          'Apply polymorphism when working with parent and child types'
        ],
        codeExample: `public class Animal {
    public void speak() {
        System.out.println("Some sound");
    }
}

public class Dog extends Animal {
    @Override
    public void speak() {
        System.out.println("Woof!");
    }
}`,
        codeExamples: [
          { title: 'Extending a parent class', code: `public class Animal {
    public void speak() { System.out.println("Some sound"); }
}

public class Dog extends Animal {
    // Dog inherits speak() - can use or override it
}

// Dog dog = new Dog();
// dog.speak();  // "Some sound" (inherited)` },
          { title: 'super() in constructors', code: `public class Vehicle {
    private String brand;
    public Vehicle(String brand) { this.brand = brand; }
}

public class Car extends Vehicle {
    private int doors;
    public Car(String brand, int doors) {
        super(brand);  // must call parent constructor first
        this.doors = doors;
    }
}` },
          { title: '@Override annotation', code: `public class Animal {
    public void speak() { System.out.println("Some sound"); }
}

public class Dog extends Animal {
    @Override  // ensures we're overriding, catches typos
    public void speak() { System.out.println("Woof!"); }
}` },
          { title: 'Polymorphism', code: `Animal a = new Dog();  // parent ref, child object
a.speak();  // "Woof!" - runtime uses Dog's version

Animal[] zoo = { new Dog(), new Cat() };
for (Animal animal : zoo) animal.speak();  // each speaks its own way` }
        ],
        summary: 'You can extend classes, use super(), override methods, and leverage polymorphism. This enables code reuse and flexible designs.',
        progressiveLevels: [
          'Level 1: extends, override method with @Override',
          'Level 2: super() in subclass constructor',
          'Level 3: Polymorphism—parent ref holding child object'
        ],
        recallPrompt: 'What does private mean for a field? Who can access it?',
        reviewCheckpoint: 'Can you explain why super() must be the first line in a subclass constructor?',
        relatedLessons: ['3-1', '4-1'],
        pitfalls: [
          'super() must be the first statement in a subclass constructor.',
          'Java supports single inheritance only—a class extends one parent.',
          'Forgetting @Override won\'t break compilation but hides typos in method names.'
        ],
        resources: [
          { title: 'Inheritance', url: 'https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html' }
        ],
        whiteboardDiagram: `INHERITANCE HIERARCHY
─────────────────────────────────────────────

        ┌──────────────┐
        │   Person     │
        │ - name       │
        │ + walk()     │
        └──────┬───────┘
               │ extends
        ┌──────▼───────┐
        │   Employee   │
        │ - salary     │
        │ + work()     │  ← inherits name, walk()
        └──────────────┘`,
        quiz: [
          { q: 'extends creates?', options: ['Subclass/child', 'Parent', 'Interface', 'Object'], correct: 0 },
          { q: 'super() calls?', options: ['Parent constructor', 'Child method', 'Same class', 'Static'], correct: 0 },
          { q: '@Override ensures?', options: ['We override parent method', 'We inherit', 'We hide', 'We extend'], correct: 0 },
          { q: 'Polymorphism: parent ref can hold?', options: ['Child object', 'Only parent', 'Nothing', 'Both refs'], correct: 0 }
        ],
        exercise: 'Create a Vehicle class and Car subclass that overrides a start() method',
        exerciseDetail: {
          text: 'Create a Vehicle class and Car subclass that overrides a start() method',
          difficulty: 'intermediate',
          hints: [
            'Vehicle: public void start() { System.out.println("Starting..."); }',
            'Car extends Vehicle, @Override start() to print "Car starting!"',
            'In main: new Car().start();'
          ],
          starterCode: `public class Vehicle {
    public void start() { /* TODO */ }
}
public class Car extends Vehicle {
    // TODO: override start()
}`,
          solutionCode: `public class Vehicle {
    public void start() { System.out.println("Starting..."); }
}
public class Car extends Vehicle {
    @Override
    public void start() { System.out.println("Car starting!"); }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 4,
    week: 1,
    title: 'Collections & Exception Handling',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Work with multiple values using arrays (fixed size) and ArrayList (dynamic). Then handle errors gracefully with try-catch, finally, throws, and custom exceptions. These skills are essential for robust applications.',
    lessons: [
      {
        id: '4-1',
        title: 'Arrays and ArrayList',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You need to store a list of user names, product IDs, or scores. Arrays work when the size is fixed; ArrayList when you add and remove items dynamically. Choosing the right structure affects performance and code clarity.',
        description: 'Working with collections',
        descriptionLong: 'Arrays hold fixed-size sequences; ArrayList grows dynamically. You\'ll create, access, and iterate over both. Use arrays for known sizes and primitives; ArrayList for dynamic data and when you need add/remove.',
        prerequisites: ['3-1'],
        keyPoints: [
          'Create and manipulate fixed-size arrays',
          'Use ArrayList for dynamic collections with add, get, remove',
          'Iterate over collections using for-each and indexed loops',
          'Choose the right collection for your use case'
        ],
        codeExample: `import java.util.ArrayList;

public class Collections {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");
        for (String n : names) {
            System.out.println(n);
        }
    }
}`,
        codeExamples: [
          { title: 'Fixed-size arrays', code: `public class Arrays {
    public static void main(String[] args) {
        int[] nums = { 10, 20, 30 };  // size fixed at creation
        System.out.println(nums[1]);   // 20
        nums[2] = 99;                  // modify
        System.out.println(nums.length); // 3
    }
}` },
          { title: 'ArrayList add, get, remove', code: `import java.util.ArrayList;

public class ArrayListDemo {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("Alice");
        list.add("Bob");
        list.add("Carol");
        System.out.println(list.get(1));  // Bob
        list.remove(1);
        System.out.println(list);  // [Alice, Carol]
    }
}` },
          { title: 'For-each and indexed iteration', code: `import java.util.ArrayList;

public class Iteration {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("A"); names.add("B"); names.add("C");
        
        for (String n : names) System.out.println(n);  // for-each
        
        for (int i = 0; i < names.size(); i++)        // indexed
            System.out.println(i + ": " + names.get(i));
    }
}` },
          { title: 'When to use array vs ArrayList', code: `// Array: fixed size, primitive support, faster
int[] scores = new int[5];

// ArrayList: dynamic size, add/remove, generics
ArrayList<Integer> list = new ArrayList<>();
list.add(100);
list.add(200);
// list grows as needed` }
        ],
        summary: 'You can use arrays and ArrayList, iterate with for-each and indexed loops, and choose the right structure for your use case.',
        progressiveLevels: [
          'Level 1: Create array, access by index',
          'Level 2: ArrayList add/get/remove, for-each',
          'Level 3: When to use array vs ArrayList'
        ],
        recallPrompt: 'What does @Override ensure when overriding a method?',
        reviewCheckpoint: 'Can you explain the difference between array length and ArrayList size?',
        relatedLessons: ['3-2', '4-2'],
        pitfalls: [
          'Array index out of bounds: valid indices are 0 to length-1.',
          'ArrayList uses Integer, not int—autoboxing handles conversion.',
          'Modifying a list while iterating can cause ConcurrentModificationException.'
        ],
        resources: [
          { title: 'Arrays', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html' },
          { title: 'ArrayList', url: 'https://docs.oracle.com/javase/8/docs/api/java/util/ArrayList.html' }
        ],
        whiteboardDiagram: `ARRAY vs ARRAYLIST (Memory Layout)
─────────────────────────────────────────────

  int[] arr = {10,20,30};        ArrayList<String> list = new ArrayList<>();
  ┌───┬───┬───┐                  ┌───┬───┬───┬───┐
  │ 0 │ 1 │ 2 │                  │ 0 │ 1 │ 2 │...│  (grows)
  ├───┼───┼───┤                  ├───┼───┼───┼───┤
  │10 │20 │30 │  fixed size      │"a"│"b"│"c"│   │  dynamic
  └───┴───┴───┘                  └───┴───┴───┴───┘`,
        quiz: [
          { q: 'Array size is?', options: ['Fixed at creation', 'Dynamic', 'Unknown', 'Zero'], correct: 0 },
          { q: 'ArrayList.add() does?', options: ['Appends element', 'Replaces', 'Removes', 'Sorts'], correct: 0 },
          { q: 'For ArrayList<Integer> use?', options: ['Integer not int', 'int only', 'double', 'String'], correct: 0 },
          { q: 'list.get(0) returns?', options: ['First element', 'Last', 'Size', 'Index'], correct: 0 }
        ],
        exercise: 'Create an ArrayList of integers, add 5 numbers, and find the sum',
        exerciseDetail: {
          text: 'Create an ArrayList of integers, add 5 numbers, and find the sum',
          difficulty: 'intermediate',
          hints: [
            'ArrayList<Integer> list = new ArrayList<>();',
            'Use list.add(n) five times',
            'Loop and accumulate: for (int x : list) sum += x;'
          ],
          starterCode: `import java.util.ArrayList;
public class SumList {
    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        // TODO: add 5 numbers, compute sum, print
    }
}`,
          solutionCode: `import java.util.ArrayList;
public class SumList {
    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10); list.add(20); list.add(30); list.add(40); list.add(50);
        int sum = 0;
        for (int x : list) sum += x;
        System.out.println("Sum: " + sum);  // 150
    }
}`,
          testCases: []
        }
      },
      {
        id: '4-2',
        title: 'Exception Handling',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your program reads user input or connects to a database. What if the file is missing or the network fails? Exceptions let you handle errors gracefully instead of crashing—try-catch, finally, and proper cleanup.',
        description: 'try-catch and custom exceptions',
        descriptionLong: 'Exceptions represent errors or unexpected conditions. Use try-catch to handle them, finally for cleanup, and throws to declare that a method may throw. You can create custom exceptions for domain-specific errors. Proper handling keeps applications stable and debuggable.',
        prerequisites: ['4-1'],
        keyPoints: [
          'Catch exceptions using try-catch-finally blocks',
          'Use the throws keyword to declare checked exceptions',
          'Create custom exception classes when needed',
          'Handle and recover from errors gracefully in your code'
        ],
        codeExample: `public class Exceptions {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
        codeExamples: [
          { title: 'try-catch-finally', code: `public class TryCatch {
    public static void main(String[] args) {
        try {
            int x = 10 / 0;  // throws ArithmeticException
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Always runs");
        }
    }
}`,
            expectedOutput: 'Error: / by zero\nAlways runs',
            badExample: `try {
    int x = 10 / 0;
} catch (Exception e) {
}  // BAD: empty catch - swallows errors, hard to debug` },
          { title: 'throws keyword', code: `// Method declares it may throw - caller must handle
public static int parse(String s) throws NumberFormatException {
    return Integer.parseInt(s);
}

public static void main(String[] args) {
    try {
        int n = parse("abc");  // will throw
    } catch (NumberFormatException e) {
        System.out.println("Invalid number");
    }
}` },
          { title: 'Custom exception', code: `public class InsufficientFundsException extends Exception {
    public InsufficientFundsException(String msg) { super(msg); }
}

public void withdraw(double amount) throws InsufficientFundsException {
    if (amount > balance)
        throw new InsufficientFundsException("Not enough funds");
    balance -= amount;
}` },
          { title: 'Graceful error handling', code: `public static int safeParse(String s) {
    try {
        return Integer.parseInt(s);
    } catch (NumberFormatException e) {
        System.out.println("Using default 0");
        return 0;  // recover with sensible default
    }
}` }
        ],
        summary: 'You can catch exceptions, use try-with-resources, declare throws, and create custom exceptions. Your code can recover gracefully from errors.',
        progressiveLevels: [
          'Level 1: try-catch for basic exception handling',
          'Level 2: finally for cleanup, throws declaration',
          'Level 3: Custom exceptions for domain errors'
        ],
        recallPrompt: 'From Arrays/ArrayList: What causes ConcurrentModificationException?',
        reviewCheckpoint: 'Can you explain the order of execution: try → catch → finally?',
        relatedLessons: ['4-1', '5-2'],
        pitfalls: [
          'Catching Exception broadly hides bugs—catch specific types when possible.',
          'Empty catch blocks are dangerous—at least log the error.',
          'Checked exceptions must be declared or caught; unchecked (RuntimeException) do not.'
        ],
        resources: [
          { title: 'Exception Handling', url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/' }
        ],
        whiteboardDiagram: `TRY-CATCH-FINALLY FLOW
─────────────────────────────────────────────

  try {
      riskyOp();     ← Exception?
  } catch (E e) {
      handle();      ← jump here if thrown
  } finally {
      cleanup();     ← always runs
  }`,
        quiz: [
          { q: 'try-catch handles?', options: ['Exceptions', 'Errors only', 'Warnings', 'Nothing'], correct: 0 },
          { q: 'finally runs when?', options: ['Always', 'Only on error', 'Never', 'Sometimes'], correct: 0 },
          { q: 'throws declares?', options: ['Method may throw', 'Method catches', 'Method ignores', 'Method returns'], correct: 0 },
          { q: 'RuntimeException is?', options: ['Unchecked', 'Checked', 'Both', 'Neither'], correct: 0 }
        ],
        exercise: 'Write a method that parses a string to int, handling NumberFormatException',
        exerciseDetail: {
          text: 'Write a method that parses a string to int, handling NumberFormatException',
          difficulty: 'intermediate',
          hints: [
            'Wrap Integer.parseInt(s) in try-catch',
            'Catch NumberFormatException',
            'Return a default (e.g., 0) or rethrow based on requirements'
          ],
          starterCode: `public class SafeParse {
    public static int safeParse(String s) {
        // TODO: try Integer.parseInt(s), catch NumberFormatException, return 0
        return 0;
    }
    public static void main(String[] args) {
        System.out.println(safeParse("42"));   // 42
        System.out.println(safeParse("abc"));  // 0
    }
}`,
          solutionCode: `public class SafeParse {
    public static int safeParse(String s) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return 0;
        }
    }
    public static void main(String[] args) {
        System.out.println(safeParse("42"));   // 42
        System.out.println(safeParse("abc"));  // 0
    }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 5,
    week: 1,
    title: 'MySQL & JDBC',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Connect Java to databases. Learn SQL basics—tables, CRUD, filtering—then use JDBC to execute queries from Java, process ResultSets, and manage connections. This is the foundation for data-driven applications.',
    lessons: [
      {
        id: '5-1',
        title: 'MySQL Basics',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your app needs to persist data—users, products, orders. SQL is the language of relational databases. You\'ll define tables, insert/query/update data, and filter with WHERE—essential before connecting Java with JDBC.',
        description: 'SQL fundamentals',
        descriptionLong: 'SQL (Structured Query Language) lets you define tables, insert data, query with SELECT, update, and delete. You\'ll use data types, constraints (PRIMARY KEY, NOT NULL), and WHERE clauses to filter results. Understanding SQL is essential before connecting from Java.',
        prerequisites: ['4-1'],
        keyPoints: [
          'Create tables with appropriate data types and constraints',
          'Write INSERT, SELECT, UPDATE, and DELETE statements',
          'Filter data with WHERE clauses and comparison operators',
          'Design simple schemas for real-world entities'
        ],
        codeExample: `-- Create products table
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    price DECIMAL(10, 2)
);

-- Query data
SELECT * FROM products WHERE price > 100;`,
        codeExamples: [
          { title: 'CREATE TABLE with types and constraints', code: `CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2),
    in_stock BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);` },
          { title: 'INSERT, SELECT, UPDATE, DELETE', code: `-- Insert
INSERT INTO products (name, price) VALUES ('Widget', 9.99);

-- Select
SELECT * FROM products;
SELECT name, price FROM products;

-- Update
UPDATE products SET price = 12.99 WHERE id = 1;

-- Delete
DELETE FROM products WHERE id = 1;` },
          { title: 'WHERE clause filtering', code: `SELECT * FROM products WHERE price > 100;
SELECT * FROM products WHERE name = 'Widget';
SELECT * FROM products WHERE price BETWEEN 10 AND 50;
SELECT * FROM products WHERE in_stock = TRUE AND price < 20;` },
          { title: 'Simple schema design', code: `CREATE TABLE customers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(255) UNIQUE
);

CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    total DECIMAL(10,2),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);` }
        ],
        summary: 'You can create tables, run CRUD operations, filter with WHERE, and design simple schemas. SQL is the language of data persistence.',
        progressiveLevels: [
          'Level 1: CREATE TABLE, INSERT, SELECT',
          'Level 2: UPDATE, DELETE, WHERE clause',
          'Level 3: Foreign keys, simple schema design'
        ],
        recallPrompt: 'From Exception Handling: When does finally run?',
        reviewCheckpoint: 'Can you write the logical order of SELECT: FROM, WHERE, then which columns?',
        relatedLessons: ['4-1', '5-2'],
        pitfalls: [
          'Forgetting COMMIT in some clients—changes may not persist.',
          'SQL strings in Java need escaping for quotes.',
          'VARCHAR vs CHAR: VARCHAR saves space; CHAR pads to fixed length.'
        ],
        resources: [
          { title: 'MySQL Tutorial', url: 'https://dev.mysql.com/doc/refman/8.0/en/tutorial.html' }
        ],
        whiteboardDiagram: `SELECT FLOW (SQL)
─────────────────────────────────────────────

  SELECT name, price     ← 3. which columns
  FROM products          ← 1. which table
  WHERE price > 100;     ← 2. filter rows

  Logical order: FROM → WHERE → SELECT`,
        quiz: [
          { q: 'SELECT specifies?', options: ['Which columns', 'Which table', 'Filter', 'Order'], correct: 0 },
          { q: 'FROM specifies?', options: ['Table(s)', 'Columns', 'Filter', 'Limit'], correct: 0 },
          { q: 'WHERE filters?', options: ['Rows', 'Columns', 'Tables', 'Indexes'], correct: 0 },
          { q: 'INSERT adds?', options: ['New row(s)', 'Columns', 'Tables', 'Indexes'], correct: 0 }
        ],
        exercise: 'Write a query to find all products with stock_quantity less than 10',
        exerciseDetail: {
          text: 'Write a query to find all products with stock_quantity less than 10',
          difficulty: 'beginner',
          hints: [
            'SELECT * FROM products WHERE stock_quantity < 10',
            'Assuming products table has stock_quantity column'
          ],
          starterCode: `-- Assuming products table has id, name, stock_quantity
-- Write your query below:
SELECT * FROM products WHERE `,
          solutionCode: `SELECT * FROM products WHERE stock_quantity < 10;`,
          testCases: []
        }
      },
      {
        id: '5-2',
        title: 'JDBC Connection',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'You have SQL and Java. Now connect them: JDBC is the bridge. Your Java app will execute SELECT, INSERT, and process ResultSet rows—the foundation for Spring Data JPA and every data-driven app.',
        description: 'Connect Java to MySQL',
        descriptionLong: 'JDBC (Java Database Connectivity) is the standard API for connecting Java to databases. You use DriverManager to get a Connection, create Statement objects to run queries, and process ResultSet to read rows. Always close resources (try-with-resources) and handle SQLException.',
        prerequisites: ['5-1', '4-2'],
        keyPoints: [
          'Establish database connections using JDBC DriverManager',
          'Execute queries with Statement and process ResultSet',
          'Close resources properly to avoid leaks',
          'Handle SQLException and connection failures'
        ],
        codeExample: `// JDBC connection pattern
Connection conn = DriverManager.getConnection(url, user, pass);
Statement stmt = conn.createStatement();
ResultSet rs = stmt.executeQuery("SELECT * FROM products");
while (rs.next()) {
    System.out.println(rs.getString("name"));
}`,
        codeExamples: [
          { title: 'DriverManager connection', code: `String url = "jdbc:mysql://localhost:3306/mydb";
String user = "root";
String pass = "password";

Connection conn = DriverManager.getConnection(url, user, pass);
System.out.println("Connected!");
conn.close();` },
          { title: 'Statement and ResultSet', code: `Statement stmt = conn.createStatement();
ResultSet rs = stmt.executeQuery("SELECT id, name FROM products");

while (rs.next()) {
    int id = rs.getInt("id");
    String name = rs.getString("name");
    System.out.println(id + ": " + name);
}` },
          { title: 'Closing resources properly', code: `try (Connection conn = DriverManager.getConnection(url, user, pass);
     Statement stmt = conn.createStatement();
     ResultSet rs = stmt.executeQuery("SELECT * FROM products")) {
    while (rs.next()) { /* process */ }
}  // conn, stmt, rs auto-closed` },
          { title: 'Handling SQLException', code: `try {
    Connection conn = DriverManager.getConnection(url, user, pass);
    // ... use connection
} catch (SQLException e) {
    System.err.println("DB error: " + e.getMessage());
    e.printStackTrace();
}` }
        ],
        summary: 'You can connect to a database via JDBC, execute queries, process ResultSets, and close resources safely. This bridges Java and SQL for data-driven apps.',
        progressiveLevels: [
          'Level 1: Connection, Statement, basic SELECT',
          'Level 2: ResultSet iteration, try-with-resources',
          'Level 3: PreparedStatement to prevent SQL injection'
        ],
        recallPrompt: 'From SQL: What is the logical order of SELECT (FROM, WHERE, columns)?',
        reviewCheckpoint: 'Can you list the JDBC flow: DriverManager → Connection → Statement → ResultSet?',
        relatedLessons: ['5-1', '4-2', '6-1'],
        pitfalls: [
          'Always use try-with-resources to avoid connection leaks.',
          'SQL injection: never concatenate user input into SQL—use PreparedStatement.',
          'ResultSet is forward-only by default; iterate once.'
        ],
        resources: [
          { title: 'JDBC Basics', url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/' }
        ],
        whiteboardDiagram: `JDBC ARCHITECTURE (Request Flow)
─────────────────────────────────────────────

  ┌──────────────┐    ┌─────────────┐    ┌──────────────┐
  │  Java App    │───►│ JDBC Driver │───►│   Database   │
  │  (your code) │    │ (connector) │    │ (MySQL/Pg)   │
  └──────────────┘    └─────────────┘    └──────────────┘
        │                     │
        │ DriverManager       │ Connection
        │ .getConnection()    │ Statement
        │                     │ ResultSet
        └─────────────────────┘`,
        quiz: [
          { q: 'JDBC Connection comes from?', options: ['DriverManager.getConnection', 'new Connection', 'Database', 'Statement'], correct: 0 },
          { q: 'ResultSet is?', options: ['Query result rows', 'Connection', 'Statement', 'Database'], correct: 0 },
          { q: 'PreparedStatement prevents?', options: ['SQL injection', 'Errors', 'Slow queries', 'Connections'], correct: 0 },
          { q: 'try-with-resources?', options: ['Auto-closes resources', 'Opens only', 'Ignores errors', 'Retries'], correct: 0 }
        ],
        exercise: 'Write a method that returns the count of products in the database',
        exerciseDetail: {
          text: 'Write a method that returns the count of products in the database',
          difficulty: 'intermediate',
          hints: [
            'Execute: SELECT COUNT(*) FROM products',
            'Use rs.next() and rs.getInt(1) for the count',
            'Return the int value'
          ],
          starterCode: `// Requires: Connection conn
public static int getProductCount(Connection conn) throws SQLException {
    // TODO: Statement, executeQuery, ResultSet, return count
    return 0;
}`,
          solutionCode: `public static int getProductCount(Connection conn) throws SQLException {
    try (Statement stmt = conn.createStatement();
         ResultSet rs = stmt.executeQuery("SELECT COUNT(*) FROM products")) {
        if (rs.next()) return rs.getInt(1);
    }
    return 0;
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 6,
    week: 2,
    title: 'Collections (ArrayList & HashMap)',
    moduleOverview: 'Store and manage groups of data with Java Collections. ArrayList gives you dynamic arrays; HashMap provides fast key-value lookups. These structures appear in virtually every real-world application.',
    skillPath: 'Java Full Stack',
    lessons: [
      {
        id: '6-1',
        title: 'ArrayList',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Dynamic lists with ArrayList',
        descriptionLong: 'ArrayList is a resizable array. Unlike a fixed-size array, you can add and remove elements. Learn add(), get(), size(), remove(), and iteration with for-each. ArrayList is the most common collection in Java.',
        prerequisites: ['3-1', '4-1'],
        keyPoints: [
          'Create ArrayList and add elements',
          'Access elements by index with get()',
          'Iterate with for-each and size()',
          'Use remove() and understand size changes'
        ],
        whiteboardDiagram: `ARRAYLIST (Dynamic Array)
─────────────────────────────────────────────

  ArrayList<String> list = new ArrayList<>();
  list.add("a"); list.add("b"); list.add("c");

  ┌───┬───┬───┬───┬───┐
  │ 0 │ 1 │ 2 │ 3 │...│  ← indices
  ├───┼───┼───┼───┼───┤
  │"a"│"b"│"c"│   │   │  ← grows as needed
  └───┴───┴───┴───┴───┘
    ▲
  list.get(0) → "a"
  list.size() → 3`,
        codeExample: `import java.util.ArrayList;

public class ListDemo {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");
        for (String n : names) System.out.println(n);
    }
}`,
        codeExamples: [
          { title: 'Create and add elements', code: `ArrayList<String> list = new ArrayList<>();
list.add("first");
list.add("second");
System.out.println(list.get(0));  // first
System.out.println(list.size());  // 2` },
          { title: 'Iterate with for-each', code: `for (String item : list) {
    System.out.println(item);
}` }
        ],
        summary: 'ArrayList gives you a resizable list. Use add(), get(), size(), and for-each to work with dynamic collections.',
        pitfalls: ['Use Integer not int for ArrayList<Integer>—primitives need wrapper classes.'],
        resources: [{ title: 'ArrayList JavaDoc', url: 'https://docs.oracle.com/javase/8/docs/api/java/util/ArrayList.html' }],
        quiz: [
          { q: 'ArrayList.add() adds to?', options: ['End of list', 'Beginning', 'Random', 'Middle'], correct: 0 },
          { q: 'list.size() returns?', options: ['Number of elements', 'Capacity', 'Index', 'Length'], correct: 0 },
          { q: 'For generic ArrayList use?', options: ['ArrayList<Integer>', 'ArrayList<int>', 'array[]', 'List only'], correct: 0 },
          { q: 'for (int x : list) is?', options: ['Enhanced for loop', 'Index loop', 'While loop', 'Do-while'], correct: 0 }
        ],
        exercise: 'Create an ArrayList of integers, add 1–5, then print each squared',
        exerciseDetail: {
          text: 'Create an ArrayList of integers, add 1–5, then print each squared',
          difficulty: 'beginner',
          hints: ['Use ArrayList<Integer>', 'add(1); add(2); ... or a loop', 'for (int x : list) System.out.println(x * x);'],
          starterCode: `ArrayList<Integer> nums = new ArrayList<>();
// TODO: add 1,2,3,4,5 and print each squared`,
          solutionCode: `ArrayList<Integer> nums = new ArrayList<>();
for (int i = 1; i <= 5; i++) nums.add(i);
for (int x : nums) System.out.println(x * x);`,
          testCases: []
        }
      },
      {
        id: '6-2',
        title: 'HashMap',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Key-value storage with HashMap',
        descriptionLong: 'HashMap stores key-value pairs. Given a key, you get the value quickly. Use put(), get(), containsKey(), and keySet() to work with maps. HashMaps power caches, configs, and lookup tables.',
        prerequisites: ['6-1'],
        keyPoints: [
          'Create HashMap and put key-value pairs',
          'Retrieve values with get()',
          'Check existence with containsKey()',
          'Iterate over keys with keySet()'
        ],
        whiteboardDiagram: `HASHMAP (Key → Value)
─────────────────────────────────────────────

  HashMap<String, Integer> map = new HashMap<>();
  map.put("Alice", 90); map.put("Bob", 85);

  Key          Value
  ┌──────┐     ┌─────┐
  │Alice │────►│ 90  │
  ├──────┤     ├─────┤
  │ Bob  │────►│ 85  │
  └──────┘     └─────┘

  map.get("Alice") → 90
  O(1) lookup by key`,
        codeExample: `import java.util.HashMap;

HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alice", 95);
scores.put("Bob", 87);
System.out.println(scores.get("Alice"));  // 95`,
        codeExamples: [
          { title: 'put and get', code: `HashMap<String, Integer> map = new HashMap<>();
map.put("a", 1);
map.put("b", 2);
System.out.println(map.get("a"));  // 1` },
          { title: 'Iterate keys', code: `for (String key : map.keySet()) {
    System.out.println(key + " -> " + map.get(key));
}` }
        ],
        summary: 'HashMap gives fast key-value lookups. Use put(), get(), and keySet() for maps.',
        pitfalls: ['null keys: only one null key allowed. get() returns null if key absent.'],
        resources: [{ title: 'HashMap JavaDoc', url: 'https://docs.oracle.com/javase/8/docs/api/java/util/HashMap.html' }],
        quiz: [
          { q: 'HashMap stores?', options: ['Key-value pairs', 'Only keys', 'Only values', 'Indexed list'], correct: 0 },
          { q: 'map.get(key) returns null when?', options: ['Key not found', 'Value is null', 'Both cases', 'Never'], correct: 0 },
          { q: 'map.keySet() returns?', options: ['Set of keys', 'Set of values', 'List of pairs', 'Iterator'], correct: 0 },
          { q: 'HashMap lookup is typically?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], correct: 0 }
        ],
        exercise: 'Create a HashMap mapping product names to prices; look up and print one price',
        exerciseDetail: {
          text: 'Create a HashMap mapping product names to prices; look up and print one price',
          difficulty: 'beginner',
          hints: ['HashMap<String, Double>', 'put("Widget", 9.99)', 'get("Widget")'],
          starterCode: `HashMap<String, Double> prices = new HashMap<>();
// TODO: add products and print one price`,
          solutionCode: `HashMap<String, Double> prices = new HashMap<>();
prices.put("Widget", 9.99);
prices.put("Gadget", 19.99);
System.out.println("Widget: $" + prices.get("Widget"));`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 7,
    week: 2,
    title: 'OOP Deep Dive: Inheritance & Polymorphism',
    moduleOverview: 'Extend classes with inheritance and use polymorphism to write flexible code. Learn how the JVM resolves method calls and when to use abstract classes vs interfaces.',
    skillPath: 'Java Full Stack',
    lessons: [
      {
        id: '7-1',
        title: 'Inheritance',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Extend classes with inheritance',
        descriptionLong: 'Inheritance lets a child class reuse and extend a parent. Use the extends keyword. The child inherits all non-private members. Override methods to customize behavior. super() calls the parent constructor.',
        prerequisites: ['4-1', '4-2'],
        keyPoints: [
          'Use extends to create subclasses',
          'Override methods for custom behavior',
          'Call super() in child constructor',
          'Understand the inheritance hierarchy'
        ],
        whiteboardDiagram: `INHERITANCE HIERARCHY
─────────────────────────────────────────────

        ┌──────────────┐
        │   Person     │
        │ - name       │
        │ + walk()     │
        └──────┬───────┘
               │ extends
        ┌──────▼───────┐
        │   Employee   │
        │ - salary     │
        │ + work()     │  ← inherits name, walk()
        └──────────────┘`,
        codeExample: `class Animal {
    void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    @Override void speak() { System.out.println("Woof"); }
}`,
        summary: 'Inheritance reuses parent class code. Override methods to customize. Call super() first in constructor.',
        pitfalls: ['Java single inheritance only—one parent per class.'],
        resources: [{ title: 'Inheritance Tutorial', url: 'https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html' }],
        quiz: [
          { q: 'Java allows?', options: ['Single inheritance', 'Multiple inheritance', 'No inheritance', 'Diamond inheritance'], correct: 0 },
          { q: 'super() must be called?', options: ['First in constructor', 'Last', 'Anywhere', 'Never'], correct: 0 },
          { q: 'Child inherits?', options: ['Non-private members', 'Only public', 'Nothing', 'Private too'], correct: 0 },
          { q: '@Override helps?', options: ['Compile-time check', 'Runtime', 'Performance', 'Serialization'], correct: 0 }
        ],
        exercise: 'Create a Vehicle class and Car subclass that overrides a start() method',
        exerciseDetail: {
          text: 'Create a Vehicle class and Car subclass that overrides a start() method',
          difficulty: 'intermediate',
          hints: ['Vehicle has start() printing "Starting..."', 'Car extends Vehicle, overrides start() to print "Car starting"'],
          starterCode: `class Vehicle { void start() { /* TODO */ } }
class Car extends Vehicle { /* TODO: override start */ }`,
          solutionCode: `class Vehicle { void start() { System.out.println("Starting..."); } }
class Car extends Vehicle {
    @Override void start() { System.out.println("Car starting"); }
}`,
          testCases: []
        }
      },
      {
        id: '7-2',
        title: 'Polymorphism & Interfaces',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Code to interfaces, not implementations',
        descriptionLong: 'Polymorphism means one interface, many implementations. A variable of type Animal can hold a Dog. Interfaces define contracts—implement multiple interfaces. Use List not ArrayList as variable type for flexibility.',
        prerequisites: ['7-1'],
        keyPoints: [
          'Understand polymorphism: parent reference, child object',
          'Define and implement interfaces',
          'Code to List, Map—not ArrayList, HashMap',
          'Use @Override when implementing interface methods'
        ],
        whiteboardDiagram: `POLYMORPHISM
─────────────────────────────────────────────

  Animal a = new Dog();   ← Parent ref, child object
  a.speak();              → JVM calls Dog.speak()

  ┌─────────────┐
  │   Animal    │  (type of variable)
  └──────┬──────┘
         │
  ┌──────▼──────┐
  │    Dog      │  (actual object)
  └─────────────┘`,
        codeExample: `interface Drawable { void draw(); }
class Circle implements Drawable {
    public void draw() { System.out.println("Drawing circle"); }
}`,
        summary: 'Polymorphism lets you write code that works with any subtype. Interfaces define contracts.',
        pitfalls: ['Casting: (Dog) a only safe if a is actually a Dog. Use instanceof to check.'],
        resources: [{ title: 'Interfaces', url: 'https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html' }],
        quiz: [
          { q: 'A class can implement?', options: ['Multiple interfaces', 'Only one', 'None', 'Infinite'], correct: 0 },
          { q: 'Code to List not ArrayList means?', options: ['Program to interface', 'Use concrete only', 'Avoid generics', 'Use ArrayList'], correct: 0 },
          { q: 'Polymorphism: parent ref holds child?', options: ['Yes', 'No', 'Sometimes', 'Only at runtime'], correct: 0 },
          { q: 'implements requires?', options: ['All interface methods', 'Some only', 'Constructors', 'Fields'], correct: 0 }
        ],
        exercise: 'Create an interface Printable with print(), implement it in two classes',
        exerciseDetail: {
          text: 'Create an interface Printable with print(), implement it in two classes',
          difficulty: 'intermediate',
          hints: ['interface Printable { void print(); }', 'class A implements Printable { ... }', 'Printable p = new A(); p.print();'],
          starterCode: `interface Printable { void print(); }
// TODO: two classes implementing Printable`,
          solutionCode: `interface Printable { void print(); }
class Document implements Printable {
    public void print() { System.out.println("Printing document"); }
}
class Image implements Printable {
    public void print() { System.out.println("Printing image"); }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 8,
    week: 2,
    title: 'PreparedStatement & Transactions',
    moduleOverview: 'Write secure database code with PreparedStatement (prevents SQL injection) and manage multi-step operations with transactions. Essential for production Java apps.',
    skillPath: 'Java Full Stack',
    lessons: [
      {
        id: '8-1',
        title: 'PreparedStatement',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Parameterized queries for safety',
        descriptionLong: 'Never concatenate user input into SQL. Use PreparedStatement with ? placeholders. It prevents SQL injection and improves performance. setString(), setInt(), etc. bind values safely.',
        prerequisites: ['5-2'],
        keyPoints: [
          'Use ? placeholders instead of string concatenation',
          'Bind values with setString, setInt, setDouble',
          'Execute with executeQuery or executeUpdate',
          'Understand why this prevents SQL injection'
        ],
        whiteboardDiagram: `PREPARED STATEMENT (Safe)
─────────────────────────────────────────────

  BAD:  "SELECT * FROM users WHERE name='" + input + "'"
        ↑ SQL INJECTION: input = "x'; DROP TABLE users;--"

  GOOD: PreparedStatement ps = conn.prepareStatement(
          "SELECT * FROM users WHERE name = ?");
        ps.setString(1, input);   ← input is escaped/treated as data
        ResultSet rs = ps.executeQuery();`,
        codeExample: `PreparedStatement ps = conn.prepareStatement(
    "SELECT * FROM products WHERE id = ?");
ps.setInt(1, productId);
ResultSet rs = ps.executeQuery();`,
        summary: 'PreparedStatement uses ? placeholders. Bind with setXxx(). Prevents SQL injection.',
        pitfalls: ['Placeholder indices start at 1, not 0. Match types: setInt for INT column.'],
        resources: [{ title: 'PreparedStatement', url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html' }],
        quiz: [
          { q: '? placeholders are?', options: ['Parameter positions', 'Optional', 'Wildcards', 'Comments'], correct: 0 },
          { q: 'setInt(1, x) binds?', options: ['First ? to x', 'Column 1', 'Row 1', 'Index 0'], correct: 0 },
          { q: 'Placeholder indices start at?', options: ['1', '0', '-1', '2'], correct: 0 },
          { q: 'PreparedStatement prevents?', options: ['SQL injection', 'All errors', 'Slow queries', 'Connection leaks'], correct: 0 }
        ],
        exercise: 'Write a method that inserts a product using PreparedStatement',
        exerciseDetail: {
          text: 'Write a method that inserts a product using PreparedStatement',
          difficulty: 'intermediate',
          hints: ['INSERT INTO products (name, price) VALUES (?, ?)', 'ps.setString(1, name); ps.setDouble(2, price)', 'executeUpdate()'],
          starterCode: `void insertProduct(Connection c, String name, double price) throws SQLException {
    // TODO: PreparedStatement
}`,
          solutionCode: `void insertProduct(Connection c, String name, double price) throws SQLException {
    String sql = "INSERT INTO products (name, price) VALUES (?, ?)";
    try (PreparedStatement ps = c.prepareStatement(sql)) {
        ps.setString(1, name);
        ps.setDouble(2, price);
        ps.executeUpdate();
    }
}`,
          testCases: []
        }
      },
      {
        id: '8-2',
        title: 'Transactions',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'ACID with commit and rollback',
        descriptionLong: 'A transaction groups multiple SQL operations. Either all succeed (commit) or all fail (rollback). Use setAutoCommit(false), then commit() or rollback(). Essential for transfers, orders, and multi-step updates.',
        prerequisites: ['8-1'],
        keyPoints: [
          'Disable auto-commit with setAutoCommit(false)',
          'Execute multiple statements',
          'Call commit() on success, rollback() on failure',
          'Use try-finally to ensure rollback on exception'
        ],
        whiteboardDiagram: `TRANSACTION FLOW
─────────────────────────────────────────────

  conn.setAutoCommit(false);
  try {
      UPDATE account SET balance = balance - 100 WHERE id = 1;
      UPDATE account SET balance = balance + 100 WHERE id = 2;
      conn.commit();   ← both succeed or neither
  } catch (SQLException e) {
      conn.rollback();  ← undo all
  }`,
        codeExample: `conn.setAutoCommit(false);
try {
    // multiple updates
    conn.commit();
} catch (SQLException e) {
    conn.rollback();
} finally {
    conn.setAutoCommit(true);
}`,
        summary: 'Transactions ensure all-or-nothing. Use commit() and rollback() for multi-step updates.',
        pitfalls: ['Always rollback in catch. Restore setAutoCommit(true) in finally.'],
        resources: [{ title: 'Transactions', url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/transactions.html' }],
        quiz: [
          { q: 'ACID stands for?', options: ['Atomicity, Consistency, Isolation, Durability', 'Add, Commit, Insert, Delete', 'Auto, Check, Index, Drop', 'None'], correct: 0 },
          { q: 'conn.commit() does?', options: ['Makes changes permanent', 'Starts transaction', 'Rolls back', 'Closes connection'], correct: 0 },
          { q: 'conn.rollback() when?', options: ['On exception', 'Never', 'After commit', 'Before begin'], correct: 0 },
          { q: 'setAutoCommit(false) means?', options: ['Manual transaction control', 'No transactions', 'Auto rollback', 'Read only'], correct: 0 }
        ],
        exercise: 'Wrap two UPDATE statements in a transaction with rollback on error',
        exerciseDetail: {
          text: 'Wrap two UPDATE statements in a transaction with rollback on error',
          difficulty: 'intermediate',
          hints: ['setAutoCommit(false)', 'try { stmt1; stmt2; commit(); }', 'catch { rollback(); }'],
          starterCode: `void transfer(Connection c, int from, int to, int amt) throws SQLException {
    // TODO: transaction
}`,
          solutionCode: `void transfer(Connection c, int from, int to, int amt) throws SQLException {
    c.setAutoCommit(false);
    try (Statement st = c.createStatement()) {
        st.executeUpdate("UPDATE accounts SET bal=bal-" + amt + " WHERE id=" + from);
        st.executeUpdate("UPDATE accounts SET bal=bal+" + amt + " WHERE id=" + to);
        c.commit();
    } catch (SQLException e) {
        c.rollback();
        throw e;
    } finally { c.setAutoCommit(true); }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 9,
    week: 3,
    title: 'HTTP & Web Basics',
    moduleOverview: 'Understand how the web works: HTTP requests and responses, URLs, and how Java web apps receive and send data. Foundation for REST and Spring Boot.',
    skillPath: 'Java Full Stack',
    lessons: [
      {
        id: '9-1',
        title: 'HTTP Request & Response',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'How HTTP works',
        descriptionLong: 'HTTP is the protocol of the web. A client sends a request (method, URL, headers, body). The server returns a response (status, headers, body). GET for read, POST for create, PUT/PATCH for update, DELETE for delete.',
        prerequisites: ['5-1'],
        keyPoints: [
          'Understand HTTP methods: GET, POST, PUT, DELETE',
          'Request: URL, headers, optional body',
          'Response: status code (200, 404, 500), headers, body',
          'REST uses HTTP as the application protocol'
        ],
        whiteboardDiagram: `HTTP REQUEST/RESPONSE
─────────────────────────────────────────────

  Client                          Server
    │                                │
    │  GET /api/products HTTP/1.1    │
    │  Host: example.com             │
    │  Accept: application/json     │
    │  ─────────────────────────►   │
    │                                │
    │  HTTP/1.1 200 OK               │
    │  Content-Type: application/json│
    │  {"id":1,"name":"Widget"}      │
    │  ◄─────────────────────────   │
    │                                │`,
        codeExample: `// Conceptual: browser sends
// GET /api/products
// Server returns JSON: [{"id":1,"name":"Widget"}]`,
        summary: 'HTTP = request + response. Methods: GET (read), POST (create), PUT (update), DELETE.',
        pitfalls: ['GET should not change state. POST for forms and creating resources.'],
        resources: [{ title: 'HTTP Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' }],
        quiz: [
          { q: 'GET is used for?', options: ['Reading data', 'Creating', 'Updating', 'Deleting'], correct: 0 },
          { q: 'POST typically?', options: ['Creates resources', 'Reads', 'Deletes', 'Caches'], correct: 0 },
          { q: 'DELETE should?', options: ['Remove resource', 'Create', 'Update', 'Read'], correct: 0 },
          { q: 'GET should not?', options: ['Change server state', 'Return data', 'Use params', 'Be cached'], correct: 0 }
        ],
        exercise: 'List the HTTP method you would use for: fetch product, create order, delete user',
        exerciseDetail: {
          text: 'List the HTTP method you would use for: fetch product, create order, delete user',
          difficulty: 'beginner',
          hints: ['GET for fetch', 'POST for create', 'DELETE for delete'],
          starterCode: `// fetch product:  ??? 
// create order: ???
// delete user:  ???`,
          solutionCode: `// fetch product:  GET
// create order: POST
// delete user:  DELETE`,
          testCases: []
        }
      },
      {
        id: '9-2',
        title: 'REST API Concepts',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'RESTful design',
        descriptionLong: 'REST uses URLs as resources and HTTP methods as actions. /api/products is a collection; /api/products/1 is one product. Use status codes: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error.',
        prerequisites: ['9-1'],
        keyPoints: [
          'URLs represent resources: /api/products, /api/products/1',
          'HTTP methods = actions on resources',
          'JSON as request/response format',
          'Use correct status codes'
        ],
        whiteboardDiagram: `REST RESOURCE MAPPING
─────────────────────────────────────────────

  GET    /api/products      → list all
  GET    /api/products/1    → get one
  POST   /api/products      → create
  PUT    /api/products/1    → update
  DELETE /api/products/1    → delete`,
        codeExample: `// REST endpoints for Product
// GET  /api/products     → [{"id":1,"name":"A"},...]
// POST /api/products     body: {"name":"B"} → 201 Created`,
        summary: 'REST: resources as URLs, methods as actions. Return appropriate status codes.',
        pitfalls: ['Avoid verbs in URLs. Use /api/products not /api/getProducts.'],
        resources: [{ title: 'REST API Tutorial', url: 'https://restfulapi.net/' }],
        quiz: [
          { q: '/api/products/1 represents?', options: ['Single product resource', 'List', 'Create', 'Search'], correct: 0 },
          { q: 'REST uses?', options: ['Nouns for resources', 'Verbs in URL', 'SOAP', 'RPC'], correct: 0 },
          { q: '201 Created means?', options: ['Resource created', 'Updated', 'Deleted', 'Error'], correct: 0 },
          { q: '404 means?', options: ['Not found', 'Server error', 'Unauthorized', 'Bad request'], correct: 0 }
        ],
        exercise: 'Design REST URLs for: list users, get user by id, create user',
        exerciseDetail: {
          text: 'Design REST URLs for: list users, get user by id, create user',
          difficulty: 'intermediate',
          hints: ['GET /api/users', 'GET /api/users/:id', 'POST /api/users'],
          starterCode: `// list users:   ???
// get user 5: ???
// create user: ???`,
          solutionCode: `// list users:   GET  /api/users
// get user 5:  GET  /api/users/5
// create user: POST /api/users  (body: {"name":"...","email":"..."})`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 10,
    week: 3,
    title: 'Spring Boot Intro',
    moduleOverview: 'Spring Boot simplifies Java web development. Auto-configuration, embedded server, and dependency injection mean you write less boilerplate and focus on business logic.',
    skillPath: 'Java Full Stack',
    lessons: [
      {
        id: '10-1',
        title: 'Spring Boot Setup & Hello REST',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'First Spring Boot app',
        atAGlance: [
          'Create a project from start.spring.io with spring-boot-starter-web',
          'Add @RestController and @GetMapping to expose a REST endpoint',
          'Run with mvn spring-boot:run — your API is live on port 8080'
        ],
        descriptionLong: 'Create a Spring Boot project with start.spring.io. Add spring-boot-starter-web. Write a @RestController with @GetMapping. Run with mvn spring-boot:run. Your API is live at http://localhost:8080.',
        prerequisites: ['9-2'],
        keyPoints: [
          'Create project from start.spring.io',
          'Add spring-boot-starter-web',
          'Create @RestController with @GetMapping',
          'Return objects—automatic JSON serialization'
        ],
        whiteboardDiagram: {
          mermaid: 'flowchart TD\n  A[GET /api/hello] --> B[RestController]\n  B --> C[@GetMapping /api/hello]\n  C --> D[return Hello]\n  D --> E[JSON / plain text response]',
          ascii: 'GET /api/hello → @RestController → @GetMapping → return "Hello" → JSON response',
          caption: 'Request flows from HTTP to controller method, then returns serialized response.'
        },
        codeExample: `@RestController
@RequestMapping("/api")
public class HelloController {
    @GetMapping("/hello")
    public String hello() { return "Hello!"; }
}`,
        summary: 'Spring Boot auto-configures a web server. @RestController + @GetMapping = REST endpoint.',
        pitfalls: ['Port 8080 default. Change with server.port in application.properties.'],
        resources: [{ title: 'Spring Initializr', url: 'https://start.spring.io/' }],
        quiz: [
          { q: '@RestController combines?', options: ['@Controller + @ResponseBody', '@Service + @Component', '@Bean + @Config', 'None'], correct: 0 },
          { q: '@GetMapping maps?', options: ['HTTP GET to method', 'POST', 'Any method', 'Path only'], correct: 0 },
          { q: 'Spring Boot default port?', options: ['8080', '3000', '80', '443'], correct: 0 },
          { q: 'Returning Map/object from controller?', options: ['Auto JSON serialization', 'Error', 'Plain text', 'XML'], correct: 0 }
        ],
        exercise: 'Create a GET /api/greeting that returns {"message":"Hello, World"}',
        exerciseDetail: {
          text: 'Create a GET /api/greeting that returns {"message":"Hello, World"}',
          difficulty: 'intermediate',
          hints: ['Create a class or Map', 'return Map.of("message","Hello, World")', '@GetMapping("/greeting")'],
          starterCode: `@GetMapping("/greeting")
public ??? greeting() {
    // TODO
}`,
          solutionCode: `@GetMapping("/greeting")
public Map<String,String> greeting() {
    return Map.of("message", "Hello, World");
}`,
          testCases: []
        }
      },
      {
        id: '10-2',
        title: 'Dependency Injection & Services',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Controller → Service → Repository',
        atAGlance: [
          'Controller handles HTTP; Service holds business logic; Repository accesses the database',
          'Use @Service and @Autowired (or constructor injection) to wire layers',
          'Keep controllers thin—delegate to services'
        ],
        descriptionLong: 'Split logic into layers. Controller handles HTTP; Service contains business logic; Repository talks to the database. Use @Autowired or constructor injection. Spring creates and wires beans automatically.',
        prerequisites: ['10-1', '8-1'],
        keyPoints: [
          'Create @Service for business logic',
          'Inject dependencies with @Autowired',
          'Controller delegates to Service',
          'Keep controllers thin'
        ],
        whiteboardDiagram: {
          mermaid: 'flowchart TD\n  R[Request] --> C[Controller<br/>HTTP, validation]\n  C --> S[Service<br/>business logic]\n  S --> Repo[Repository<br/>database]\n  Repo --> DB[(Database)]',
          ascii: 'Request → Controller → Service → Repository → Database',
          caption: 'Request flows down through layers. Keep each layer focused on its responsibility.'
        },
        codeExample: `@Service
public class ProductService {
    public List<Product> findAll() { /* ... */ }
}

@RestController
public class ProductController {
    @Autowired ProductService productService;
    @GetMapping("/products") public List<Product> list() {
        return productService.findAll();
    }
}`,
        summary: 'Controller → Service → Repository. Use @Service and @Autowired for dependency injection.',
        pitfalls: ['Don\'t put business logic in controllers. Don\'t put SQL in services.'],
        resources: [{ title: 'Spring DI', url: 'https://spring.io/guides/gs/constructor-injection/' }],
        quiz: [
          { q: '@Service marks?', options: ['Business logic bean', 'Controller', 'Repository', 'Config'], correct: 0 },
          { q: '@Autowired does?', options: ['Injects dependency', 'Creates bean', 'Configures', 'Tests'], correct: 0 },
          { q: 'Controller should?', options: ['Delegate to service', 'Contain business logic', 'Query DB directly', 'Handle all'], correct: 0 },
          { q: 'Layer below Service?', options: ['Repository', 'Controller', 'Config', 'Entity'], correct: 0 }
        ],
        exercise: 'Create a ProductService with findAll() and wire it into ProductController',
        exerciseDetail: {
          text: 'Create a ProductService with findAll() and wire it into ProductController',
          difficulty: 'intermediate',
          hints: ['@Service on ProductService', '@Autowired ProductService in Controller', 'return productService.findAll() from @GetMapping'],
          starterCode: `@Service class ProductService { /* findAll */ }
@RestController class ProductController { /* wire and expose */ }`,
          solutionCode: `@Service
public class ProductService {
    public List<Product> findAll() { return List.of(); }
}
@RestController
public class ProductController {
    @Autowired ProductService ps;
    @GetMapping("/products") public List<Product> list() { return ps.findAll(); }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 11,
    week: 3,
    title: 'Spring Data JPA',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Use JPA entities and Spring Data repositories to map Java classes to database tables. Write queries with method names or @Query. No SQL needed for basic CRUD.',
    lessons: [
      {
        id: '11-1',
        title: 'JPA Entities & Repositories',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Entity ↔ Table mapping',
        descriptionLong: 'An @Entity class maps to a database table. Fields map to columns. @Id marks the primary key. Spring Data JPA repositories provide findAll(), findById(), save() without writing SQL.',
        prerequisites: ['10-2', '5-1'],
        keyPoints: [
          'Define @Entity classes with @Id',
          'Create repository interfaces extending JpaRepository',
          'Use findAll, findById, save automatically',
          'Understand entity-table column mapping'
        ],
        whiteboardDiagram: `JPA ENTITY ↔ TABLE
─────────────────────────────────────────────

  @Entity                CREATE TABLE products (
  class Product {    →      id BIGINT PRIMARY KEY,
    @Id Long id;              name VARCHAR(255),
    String name;              price DECIMAL(19,2)
    BigDecimal price;      );
  }`,
        codeExample: `@Entity
@Table(name = "products")
public class Product {
    @Id @GeneratedValue
    Long id;
    String name;
    BigDecimal price;
}

public interface ProductRepository extends JpaRepository<Product, Long> {}`,
        summary: 'JPA maps classes to tables. JpaRepository gives you CRUD without SQL.',
        pitfalls: ['Default table name = class name. Use @Table(name="x") to override.'],
        resources: [{ title: 'Spring Data JPA', url: 'https://spring.io/projects/spring-data-jpa' }],
        quiz: [
          { q: '@Entity maps?', options: ['Class to table', 'Table to URL', 'DB to file', 'Service to controller'], correct: 0 },
          { q: '@Id marks?', options: ['Primary key', 'Foreign key', 'Index', 'Column'], correct: 0 },
          { q: 'JpaRepository provides?', options: ['findAll, findById, save', 'Only save', 'Custom SQL', 'No methods'], correct: 0 },
          { q: '@GeneratedValue means?', options: ['Auto-generated ID', 'Manual ID', 'No ID', 'Composite key'], correct: 0 }
        ],
        exercise: 'Create a Product entity and ProductRepository',
        exerciseDetail: {
          text: 'Create a Product entity and ProductRepository',
          difficulty: 'intermediate',
          hints: ['@Entity, @Id, @GeneratedValue', 'extends JpaRepository<Product, Long>'],
          starterCode: `@Entity class Product { /* id, name, price */ }
interface ProductRepository extends JpaRepository<???> {}`,
          solutionCode: `@Entity
public class Product {
    @Id @GeneratedValue Long id;
    String name;
    BigDecimal price;
}
public interface ProductRepository extends JpaRepository<Product, Long> {}`,
          testCases: []
        }
      },
      {
        id: '11-2',
        title: 'Custom Queries & Relations',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Method names and @Query',
        descriptionLong: 'Spring Data derives queries from method names: findByName, findByPriceGreaterThan. Use @Query for custom JPQL or SQL. Add @OneToMany, @ManyToOne for relations.',
        prerequisites: ['11-1'],
        keyPoints: [
          'Use findByName, findByXxxGreaterThan derived queries',
          'Write custom queries with @Query',
          'Define @OneToMany and @ManyToOne relations',
          'Understand lazy vs eager loading'
        ],
        whiteboardDiagram: `DERIVED QUERIES
─────────────────────────────────────────────

  findByName(String n)     →  WHERE name = ?
  findByPriceGreaterThan  →  WHERE price > ?
  findByXxxAndYyy         →  WHERE xxx = ? AND yyy = ?`,
        codeExample: `List<Product> findByName(String name);
List<Product> findByPriceGreaterThan(BigDecimal price);

@Query("SELECT p FROM Product p WHERE p.name LIKE %:search%")
List<Product> search(@Param("search") String s);`,
        summary: 'Derived queries from method names. @Query for custom. Relations with @OneToMany.',
        pitfalls: ['N+1: lazy loading can trigger many queries. Use JOIN FETCH when needed.'],
        resources: [{ title: 'Query Methods', url: 'https://docs.spring.io/spring-data/jpa/docs/current/reference/html/#jpa.query-methods' }],
        quiz: [
          { q: 'findByName derives?', options: ['WHERE name = ?', 'ORDER BY name', 'SELECT name', 'JOIN'], correct: 0 },
          { q: '@Query uses?', options: ['JPQL or SQL', 'Only SQL', 'Only Java', 'No params'], correct: 0 },
          { q: '@OneToMany maps?', options: ['One parent, many children', 'Many to one', 'One to one', 'Many to many'], correct: 0 },
          { q: 'N+1 problem is?', options: ['Lazy loading many queries', 'Fast queries', 'No relations', 'Eager only'], correct: 0 }
        ],
        exercise: 'Add findByPriceBetween to ProductRepository',
        exerciseDetail: {
          text: 'Add findByPriceBetween to ProductRepository',
          difficulty: 'intermediate',
          hints: ['List<Product> findByPriceBetween(BigDecimal min, BigDecimal max);'],
          starterCode: `List<Product> findByPriceBetween(???);`,
          solutionCode: `List<Product> findByPriceBetween(BigDecimal min, BigDecimal max);`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 12,
    week: 3,
    title: 'Full Stack Project',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Build a complete full-stack app: Spring Boot REST API + simple frontend. End-to-end flow from browser to database.',
    lessons: [
      {
        id: '12-1',
        title: 'Project Setup & API',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'REST CRUD API',
        descriptionLong: 'Set up a Spring Boot project with JPA and H2 or MySQL. Create Product entity, repository, service, and controller. Expose GET/POST/PUT/DELETE endpoints. Test with Postman or curl.',
        prerequisites: ['11-2'],
        keyPoints: [
          'Create Spring Boot project with web + JPA',
          'Implement full CRUD REST API',
          'Test endpoints with Postman/curl',
          'Configure database (H2 or MySQL)'
        ],
        whiteboardDiagram: `FULL STACK FLOW
─────────────────────────────────────────────

  Browser → React/HTML
      │
      ▼
  REST API (Spring Boot)
      │
      ▼
  Service → Repository → Database`,
        codeExample: `@RestController
@RequestMapping("/api/products")
public class ProductController {
    @GetMapping public List<Product> list() { return service.findAll(); }
    @PostMapping public Product create(@RequestBody Product p) { return service.save(p); }
}`,
        summary: 'Full CRUD REST API with Spring Boot. Controller → Service → Repository.',
        pitfalls: ['Add @CrossOrigin if frontend on different origin.'],
        resources: [{ title: 'Spring Boot REST', url: 'https://spring.io/guides/gs/rest-service/' }],
        quiz: [
          { q: '@PostMapping for?', options: ['Create', 'Read', 'Update', 'Delete'], correct: 0 },
          { q: '@RequestBody binds?', options: ['JSON to object', 'URL params', 'Headers', 'Query string'], correct: 0 },
          { q: '@PathVariable gets?', options: ['Path segment (e.g. /{id})', 'Query param', 'Header', 'Body'], correct: 0 },
          { q: '@CrossOrigin for?', options: ['Frontend on different origin', 'Same origin only', 'CORS disable', 'Security'], correct: 0 }
        ],
        exercise: 'Add PUT and DELETE endpoints for products',
        exerciseDetail: {
          text: 'Add PUT and DELETE endpoints for products',
          difficulty: 'intermediate',
          hints: ['@PutMapping("/{id}")', '@DeleteMapping("/{id}")', 'Use service.update and service.delete'],
          starterCode: `// TODO: @PutMapping, @DeleteMapping`,
          solutionCode: `@PutMapping("/{id}")
public Product update(@PathVariable Long id, @RequestBody Product p) {
    p.setId(id); return service.save(p);
}
@DeleteMapping("/{id}")
public void delete(@PathVariable Long id) { service.deleteById(id); }`,
          testCases: []
        }
      },
      {
        id: '12-2',
        title: 'Frontend Integration',
        duration: '35 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Connect frontend to API',
        descriptionLong: 'Create a simple HTML/JS or React page that fetches products with fetch(), displays them, and allows create/update/delete. Handle loading and error states.',
        prerequisites: ['12-1'],
        keyPoints: [
          'Use fetch() to call REST API',
          'Display data and handle loading/error',
          'Implement form for create/update',
          'Handle CORS if needed'
        ],
        whiteboardDiagram: `FRONTEND → API
─────────────────────────────────────────────

  fetch('/api/products')
      │
      ▼
  .then(res => res.json())
      │
      ▼
  setState(products)
      │
      ▼
  render list`,
        codeExample: `fetch('/api/products')
  .then(r => r.json())
  .then(data => setProducts(data))
  .catch(err => setError(err.message));`,
        summary: 'fetch() to call API. Handle loading, data, and errors.',
        pitfalls: ['CORS: backend must allow frontend origin. Use @CrossOrigin or config.'],
        resources: [{ title: 'Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API' }],
        quiz: [
          { q: 'fetch() returns?', options: ['Promise', 'JSON', 'Response object', 'Data'], correct: 0 },
          { q: 'response.json() returns?', options: ['Promise resolving to parsed JSON', 'Plain object', 'String', 'Array'], correct: 0 },
          { q: 'GET is default for?', options: ['fetch(url)', 'fetch with body', 'POST', 'PUT'], correct: 0 },
          { q: 'CORS blocks?', options: ['Cross-origin requests', 'Same-origin', 'All requests', 'POST only'], correct: 0 }
        ],
        exercise: 'Build a product list page that fetches and displays from /api/products',
        exerciseDetail: {
          text: 'Build a product list page that fetches and displays from /api/products',
          difficulty: 'intermediate',
          hints: ['fetch(url).then(r=>r.json())', 'Loop and render', 'Show loading spinner while fetching'],
          starterCode: `// HTML + JS or React: fetch, display, loading`,
          solutionCode: `useEffect(() => {
  fetch('/api/products').then(r=>r.json()).then(setProducts);
}, []);`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 13,
    week: 3,
    title: 'Spring Core Deep Dive',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Understand Spring\'s IoC container, bean lifecycle, and the @Component family: @Component, @Service, @Repository, @Controller. Learn configuration with @Configuration and @Bean, and how constructor injection improves testability.',
    lessons: [
      {
        id: '13-1',
        title: 'IoC Container & Bean Lifecycle',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Inversion of Control and Spring container',
        atAGlance: [
          'IoC means the framework creates and wires objects—you declare beans, Spring manages them',
          'ApplicationContext is the IoC container; beans are singleton by default',
          'Prefer constructor injection over @Autowired field injection for testability'
        ],
        descriptionLong: 'Spring\'s IoC (Inversion of Control) container creates and manages beans. Instead of you creating objects with new, you declare beans (via annotations or @Bean) and Spring wires them. The container handles lifecycle: creation, dependency injection, and destruction.',
        prerequisites: ['10-2'],
        keyPoints: [
          'IoC means framework creates and wires objects for you',
          'ApplicationContext is the IoC container',
          'Beans are managed objects (singleton by default)',
          'Constructor injection preferred over @Autowired field injection'
        ],
        whiteboardDiagram: `SPRING IoC CONTAINER
─────────────────────────────────────────────

  Your Code              Spring Container
  ┌─────────────┐         ┌─────────────────┐
  │ @Service    │         │ Creates beans   │
  │ @Repository │  ──►    │ Wires deps     │
  │ @Controller │         │ Manages life   │
  └─────────────┘         └─────────────────┘`,
        codeExample: `// Without Spring: you do new
ProductService ps = new ProductService(repo);

// With Spring: container does it
@Service
public class ProductService {
    public ProductService(ProductRepository repo) {
        this.repo = repo;  // Spring injects
    }
}`,
        summary: 'IoC = framework creates and wires objects. Beans are singleton by default.',
        pitfalls: ['Circular dependencies: A needs B, B needs A—restructure or use @Lazy.'],
        resources: [{ title: 'Spring IoC', url: 'https://docs.spring.io/spring-framework/reference/core/beans/introduction.html' }],
        quiz: [
          { q: 'IoC means?', options: ['Framework creates objects', 'You create all objects', 'No objects', 'Manual wiring'], correct: 0 },
          { q: 'Default bean scope?', options: ['Singleton', 'Prototype', 'Request', 'Session'], correct: 0 },
          { q: 'ApplicationContext is?', options: ['IoC container', 'Database', 'Web server', 'Config file'], correct: 0 },
          { q: 'Constructor injection advantage?', options: ['Immutability, testability', 'Less code', 'Faster', 'None'], correct: 0 }
        ],
        exercise: 'Refactor a service to use constructor injection instead of @Autowired',
        exerciseDetail: {
          text: 'Refactor a service to use constructor injection instead of @Autowired',
          difficulty: 'intermediate',
          hints: ['Add final field', 'Add constructor with parameter', 'Remove @Autowired'],
          starterCode: `@Service
public class ProductService {
    @Autowired ProductRepository repo;
}`,
          solutionCode: `@Service
public class ProductService {
    private final ProductRepository repo;
    public ProductService(ProductRepository repo) { this.repo = repo; }
}`,
          testCases: []
        }
      },
      {
        id: '13-2',
        title: '@Component, @Service, @Repository, @Controller',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Stereotype annotations',
        descriptionLong: '@Component is the base; @Service, @Repository, and @Controller are specializations. Use @Service for business logic, @Repository for data access (enables exception translation), @Controller for MVC. All are @Component and get component-scanned.',
        prerequisites: ['13-1'],
        keyPoints: [
          '@Component = generic bean',
          '@Service = business logic layer',
          '@Repository = data access (exception translation)',
          '@Controller = MVC presentation (or @RestController for REST)'
        ],
        whiteboardDiagram: `STEREOTYPE HIERARCHY
─────────────────────────────────────────────

  @Component (base)
       ├── @Service     (business logic)
       ├── @Repository  (data access)
       └── @Controller  (presentation)
              └── @RestController = @Controller + @ResponseBody`,
        codeExample: `@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {}

@Service
public class ProductService {
    private final ProductRepository repo;
    public ProductService(ProductRepository repo) { this.repo = repo; }
}

@RestController
public class ProductController {
    private final ProductService service;
    public ProductController(ProductService s) { this.service = s; }
}`,
        summary: '@Service, @Repository, @Controller are semantic @Components. Use the right one for clarity.',
        pitfalls: ['@Repository on interface—Spring creates proxy. On impl if you have one.'],
        resources: [{ title: 'Stereotype Annotations', url: 'https://docs.spring.io/spring-framework/reference/core/beans/stereotype-annotations.html' }],
        quiz: [
          { q: '@Repository adds?', options: ['Exception translation', 'Caching', 'Validation', 'Security'], correct: 0 },
          { q: '@RestController = ?', options: ['@Controller + @ResponseBody', '@Service + @Component', 'Only REST', 'None'], correct: 0 },
          { q: '@Service typically used for?', options: ['Business logic', 'HTTP handling', 'Database queries', 'Config'], correct: 0 },
          { q: 'All stereotypes extend?', options: ['@Component', '@Bean', '@Config', '@Autowired'], correct: 0 }
        ],
        exercise: 'Annotate a class with @Service and inject it into a controller',
        exerciseDetail: {
          text: 'Annotate a class with @Service and inject it into a controller',
          difficulty: 'intermediate',
          hints: ['@Service on service class', 'Constructor in controller takes service', 'Spring auto-wires'],
          starterCode: `// Create CalculatorService and inject into ApiController`,
          solutionCode: `@Service
public class CalculatorService {
    public int add(int a, int b) { return a + b; }
}
@RestController
public class ApiController {
    private final CalculatorService calc;
    public ApiController(CalculatorService c) { this.calc = c; }
    @GetMapping("/add") public int add(@RequestParam int a, @RequestParam int b) {
        return calc.add(a, b);
    }
}`,
          testCases: []
        }
      },
      {
        id: '13-3',
        title: '@Configuration & @Bean',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Java-based configuration',
        descriptionLong: 'Use @Configuration classes with @Bean methods to define beans when you can\'t add annotations (third-party classes, complex setup). @Bean methods run once; returned object becomes a bean. Use for RestTemplate, ObjectMapper, custom config.',
        prerequisites: ['13-2'],
        keyPoints: [
          '@Configuration marks a config class',
          '@Bean methods define beans programmatically',
          'Use for third-party or complex setup',
          '@ConditionalOnProperty for profile-specific beans'
        ],
        whiteboardDiagram: `@Configuration
─────────────────────────────────────────────

  @Configuration
  class AppConfig {
      @Bean
      RestTemplate restTemplate() {
          return new RestTemplate();
      }
  }
  → Spring calls method, puts result in context`,
        codeExample: `@Configuration
public class AppConfig {
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }

    @Bean
    @ConditionalOnProperty(name = "feature.cache.enabled", havingValue = "true")
    public CacheManager cacheManager() {
        return new SimpleCacheManager();
    }
}`,
        summary: '@Configuration + @Bean for programmatic bean definition. Use when annotations aren\'t possible.',
        pitfalls: ['@Bean methods are proxied—calling same-config @Bean from @Bean can create multiple instances. Use @Configuration.'],
        resources: [{ title: 'Java-based Configuration', url: 'https://docs.spring.io/spring-framework/reference/core/beans/java/configuration.html' }],
        quiz: [
          { q: '@Bean returns?', options: ['Object managed as bean', 'Nothing', 'Config', 'Error'], correct: 0 },
          { q: 'When to use @Bean?', options: ['Third-party classes', 'Your @Service classes', 'Never', 'Always'], correct: 0 },
          { q: '@Configuration ensures?', options: ['@Bean methods called once (CGLIB)', 'Multiple instances', 'No beans', 'Lazy init'], correct: 0 },
          { q: '@ConditionalOnProperty?', options: ['Bean only if property matches', 'Always', 'Never', 'Property required'], correct: 0 }
        ],
        exercise: 'Create a @Configuration class with a RestTemplate @Bean',
        exerciseDetail: {
          text: 'Create a @Configuration class with a RestTemplate @Bean',
          difficulty: 'intermediate',
          hints: ['@Configuration class', '@Bean method returning new RestTemplate()', 'Inject RestTemplate in service'],
          starterCode: `@Configuration
public class WebConfig {
    // TODO: @Bean RestTemplate
}`,
          solutionCode: `@Configuration
public class WebConfig {
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 14,
    week: 3,
    title: 'Spring Boot Advanced & REST APIs',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Build production-ready REST APIs: Bean Validation with @Valid, global error handling with @ControllerAdvice, application.properties and profiles, and testing with @SpringBootTest.',
    lessons: [
      {
        id: '14-1',
        title: 'Bean Validation & @Valid',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Validate request bodies',
        atAGlance: [
          'Add @NotNull, @Size, @Min, @Max to DTOs; use @Valid before @RequestBody',
          'Spring validates before the controller method runs',
          'Invalid input returns 400 Bad Request with constraint violation details'
        ],
        descriptionLong: 'Use Jakarta Bean Validation (JSR 380) with Spring. Add @NotNull, @Size, @Email, @Min, @Max to DTOs. Put @Valid before @RequestBody—Spring validates before the method runs. Return 400 with constraint violations.',
        prerequisites: ['12-1'],
        keyPoints: [
          'Add validation annotations to DTOs',
          '@Valid triggers validation before method',
          'spring-boot-starter-validation dependency',
          'Handle MethodArgumentNotValidException for custom errors'
        ],
        whiteboardDiagram: `VALIDATION FLOW
─────────────────────────────────────────────

  POST /api/products
  body: { "name": "", "price": -1 }
       │
       ▼  @Valid
  Validation fails → 400 Bad Request
  Or passes → Controller method runs`,
        codeExample: `public class CreateProductRequest {
    @NotBlank(message = "Name required")
    @Size(min = 2, max = 100)
    private String name;

    @NotNull
    @DecimalMin("0.01")
    private BigDecimal price;
}

@PostMapping
public Product create(@Valid @RequestBody CreateProductRequest req) {
    return service.create(req);
}`,
        summary: '@Valid + validation annotations = automatic 400 on invalid input.',
        pitfalls: ['Validate DTOs, not entities. Keep validation in request/response layer.'],
        resources: [{ title: 'Bean Validation', url: 'https://beanvalidation.org/2.0/spec/' }],
        quiz: [
          { q: '@Valid does?', options: ['Triggers validation before method', 'Validates after', 'Skips validation', 'Validates everything'], correct: 0 },
          { q: '@NotBlank for?', options: ['Non-empty string', 'Any string', 'Numbers', 'Collections'], correct: 0 },
          { q: 'Invalid request returns?', options: ['400 Bad Request', '500', '200', '404'], correct: 0 },
          { q: 'Validation on?', options: ['DTOs/request objects', 'Entities only', 'Services', 'Controllers'], correct: 0 }
        ],
        exercise: 'Add validation to a CreateProduct DTO: name required, price > 0',
        exerciseDetail: {
          text: 'Add validation to a CreateProduct DTO: name required, price > 0',
          difficulty: 'intermediate',
          hints: ['@NotBlank on name', '@DecimalMin("0.01") or @Min(1) on price', '@Valid @RequestBody'],
          starterCode: `public class CreateProductRequest {
    private String name;
    private BigDecimal price;
}`,
          solutionCode: `public class CreateProductRequest {
    @NotBlank private String name;
    @NotNull @DecimalMin("0.01") private BigDecimal price;
}
@PostMapping
public Product create(@Valid @RequestBody CreateProductRequest req) {
    return service.create(req);
}`,
          testCases: []
        }
      },
      {
        id: '14-2',
        title: 'Global Exception Handling with @ControllerAdvice',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Centralized error responses',
        descriptionLong: 'Use @ControllerAdvice + @ExceptionHandler to handle exceptions globally. Return consistent error JSON (message, status, timestamp). Handle ResourceNotFoundException → 404, MethodArgumentNotValidException → 400, general Exception → 500.',
        prerequisites: ['14-1'],
        keyPoints: [
          '@ControllerAdvice applies to all controllers',
          '@ExceptionHandler maps exception to response',
          'Return ResponseEntity or @ResponseBody object',
          'Consistent API error format'
        ],
        whiteboardDiagram: `@ControllerAdvice
─────────────────────────────────────────────

  Any Controller throws
  ResourceNotFoundException
       │
       ▼
  @ExceptionHandler catches
       │
       ▼
  return ResponseEntity 404
  { "error": "Not found", "message": "..." }`,
        codeExample: `@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException e) {
        return ResponseEntity.status(404).body(
            new ErrorResponse("Not Found", e.getMessage())
        );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException e) {
        String msg = e.getBindingResult().getFieldErrors().stream()
            .map(fe -> fe.getField() + ": " + fe.getDefaultMessage())
            .collect(Collectors.joining(", "));
        return ResponseEntity.badRequest().body(new ErrorResponse("Validation failed", msg));
    }
}`,
        summary: '@ControllerAdvice + @ExceptionHandler = centralized, consistent error handling.',
        pitfalls: ['Order handlers by specificity. Most specific exception first.'],
        resources: [{ title: 'Controller Advice', url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-advice.html' }],
        quiz: [
          { q: '@ControllerAdvice applies to?', options: ['All controllers', 'Single controller', 'Services', 'Repositories'], correct: 0 },
          { q: '@ExceptionHandler catches?', options: ['Specific exception type', 'All', 'None', 'Only 404'], correct: 0 },
          { q: 'MethodArgumentNotValidException from?', options: ['@Valid failure', '404', '500', 'Auth'], correct: 0 },
          { q: 'Consistent error JSON helps?', options: ['Frontend error handling', 'Nothing', 'Performance', 'Security only'], correct: 0 }
        ],
        exercise: 'Add @ControllerAdvice to return 404 JSON for ResourceNotFoundException',
        exerciseDetail: {
          text: 'Add @ControllerAdvice to return 404 JSON for ResourceNotFoundException',
          difficulty: 'intermediate',
          hints: ['@ControllerAdvice class', '@ExceptionHandler(ResourceNotFoundException.class)', 'return ResponseEntity.status(404).body(...)'],
          starterCode: `// Create GlobalExceptionHandler
// Handle ResourceNotFoundException`,
          solutionCode: `@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String,String>> handle(ResourceNotFoundException e) {
        return ResponseEntity.status(404)
            .body(Map.of("error", "Not Found", "message", e.getMessage()));
    }
}`,
          testCases: []
        }
      },
      {
        id: '14-3',
        title: 'application.properties & Profiles',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Externalize configuration',
        descriptionLong: 'application.properties (or .yml) holds config: server.port, DB URL, logging. Use spring.profiles.active for dev/test/prod. application-dev.properties overrides when profile=dev. @Value and @ConfigurationProperties inject values.',
        prerequisites: ['10-1'],
        keyPoints: [
          'application.properties for config',
          'Profiles: dev, test, prod',
          'application-{profile}.properties overrides',
          '@Value and @ConfigurationProperties'
        ],
        whiteboardDiagram: `PROFILES
─────────────────────────────────────────────

  spring.profiles.active=dev
       │
       ▼
  application.properties (base)
  application-dev.properties (overrides)
       │
       ▼
  DB: H2 in dev, MySQL in prod`,
        codeExample: `# application.properties
server.port=8080
spring.application.name=myapi

# application-dev.properties
spring.datasource.url=jdbc:h2:mem:devdb
spring.jpa.hibernate.ddl-auto=create-drop

# application-prod.properties
spring.datasource.url=jdbc:mysql://prod-host/db
spring.jpa.hibernate.ddl-auto=validate`,
        summary: 'Properties for config. Profiles for environment-specific overrides.',
        pitfalls: ['Never commit prod credentials. Use env vars or secrets.'],
        resources: [{ title: 'Externalized Configuration', url: 'https://docs.spring.io/spring-boot/reference/features/external-config.html' }],
        quiz: [
          { q: 'application-dev.properties loads when?', options: ['Profile dev active', 'Always', 'Never', 'Prod only'], correct: 0 },
          { q: '@Value("${key}")?', options: ['Injects property value', 'Sets config', 'Validates', 'Nothing'], correct: 0 },
          { q: 'Prod DB URL should?', options: ['Come from env/secrets', 'Be in properties', 'Be hardcoded', 'Same as dev'], correct: 0 },
          { q: 'ddl-auto=validate?', options: ['No schema changes, validate only', 'Create tables', 'Drop tables', 'None'], correct: 0 }
        ],
        exercise: 'Create application-test.properties with H2 and ddl-auto=create-drop',
        exerciseDetail: {
          text: 'Create application-test.properties with H2 and ddl-auto=create-drop',
          difficulty: 'intermediate',
          hints: ['spring.datasource.url=jdbc:h2:mem:testdb', 'spring.jpa.hibernate.ddl-auto=create-drop'],
          starterCode: `# application-test.properties`,
          solutionCode: `spring.datasource.url=jdbc:h2:mem:testdb
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 15,
    week: 3,
    title: 'Spring Security Basics',
    skillPath: 'Java Full Stack',
    moduleOverview: 'Secure your REST API: authentication (who are you?) and authorization (what can you do?). Learn basic auth, JWT concepts, and Spring Security configuration.',
    lessons: [
      {
        id: '15-1',
        title: 'Spring Security Setup & Basic Auth',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Add security dependency and basic auth',
        descriptionLong: 'Add spring-boot-starter-security. By default, all endpoints require auth. Configure WebSecurityConfigurerAdapter or SecurityFilterChain. In-memory UserDetailsService for quick setup. Basic auth sends username:password in header.',
        prerequisites: ['12-1'],
        keyPoints: [
          'spring-boot-starter-security adds auth to all endpoints',
          'Configure SecurityFilterChain for custom rules',
          'In-memory or DB UserDetailsService',
          'Basic auth: Authorization: Basic base64(user:pass)'
        ],
        whiteboardDiagram: `SPRING SECURITY FLOW
─────────────────────────────────────────────

  Request
      │
      ▼
  SecurityFilterChain
      │
      ├── /api/public/** → permitAll()
      ├── /api/admin/**  → hasRole("ADMIN")
      └── /api/**        → authenticated()
      │
      ▼
  Controller`,
        codeExample: `@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(a -> a
                .requestMatchers("/api/public/**").permitAll()
                .anyRequest().authenticated()
            )
            .httpBasic();
        return http.build();
    }

    @Bean
    public UserDetailsService userDetailsService() {
        return new InMemoryUserDetailsManager(
            User.withDefaultPasswordEncoder()
                .username("admin").password("admin").roles("ADMIN").build()
        );
    }
}`,
        summary: 'SecurityFilterChain configures who can access what. Basic auth for simple cases.',
        pitfalls: ['Default SecurityConfig locks everything. Explicitly permit public endpoints.'],
        resources: [{ title: 'Spring Security', url: 'https://docs.spring.io/spring-security/reference/' }],
        quiz: [
          { q: 'permitAll() means?', options: ['No auth required', 'Admin only', 'Any role', 'Disabled'], correct: 0 },
          { q: 'hasRole("ADMIN") requires?', options: ['User with ADMIN role', 'Any user', 'No user', 'Basic auth only'], correct: 0 },
          { q: 'httpBasic() enables?', options: ['Basic authentication', 'JWT', 'OAuth', 'No auth'], correct: 0 },
          { q: 'In production, passwords should?', options: ['Be encoded/hashed', 'Plain text', 'In code', 'Same as dev'], correct: 0 }
        ],
        exercise: 'Configure /api/health as public, /api/** as authenticated',
        exerciseDetail: {
          text: 'Configure /api/health as public, /api/** as authenticated',
          difficulty: 'intermediate',
          hints: ['requestMatchers("/api/health").permitAll()', 'anyRequest().authenticated()', 'httpBasic()'],
          starterCode: `@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http.authorizeHttpRequests(a -> a
        // TODO: permit health, auth rest
    );
    return http.build();
}`,
          solutionCode: `http.authorizeHttpRequests(a -> a
    .requestMatchers("/api/health").permitAll()
    .anyRequest().authenticated()
)
.httpBasic();`,
          testCases: []
        }
      },
      {
        id: '15-2',
        title: 'JWT Concepts & Stateless Auth',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Token-based authentication',
        descriptionLong: 'JWT (JSON Web Token) allows stateless auth. After login, server returns a token. Client sends token in Authorization: Bearer <token>. Server validates signature—no session stored. Token contains claims (username, roles, expiry). Use jjwt or spring-security-oauth2-resource-server.',
        prerequisites: ['15-1'],
        keyPoints: [
          'JWT = signed token with claims',
          'Stateless: no server-side session',
          'Authorization: Bearer <token>',
          'Validate signature and expiry'
        ],
        whiteboardDiagram: `JWT FLOW
─────────────────────────────────────────────

  1. POST /login (user, pass)
       │
  2. Server validates → issues JWT
       │
  3. Client stores token
       │
  4. GET /api/products
     Authorization: Bearer <token>
       │
  5. Server validates JWT → allows access`,
        codeExample: `// JWT structure: header.payload.signature
// Payload (claims): {"sub":"user1","roles":["USER"],"exp":1234567890}

// Client sends:
// Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// Server: validate signature, check exp, extract claims`,
        summary: 'JWT = stateless auth. Token contains claims. Validate on each request.',
        pitfalls: ['Keep token short-lived. Use refresh tokens for long sessions. Never put secrets in payload.'],
        resources: [{ title: 'JWT.io', url: 'https://jwt.io/' }, { title: 'Spring Security OAuth2', url: 'https://docs.spring.io/spring-security/reference/servlet/oauth2/index.html' }],
        quiz: [
          { q: 'JWT is?', options: ['Signed token with claims', 'Session ID', 'Password', 'Cookie'], correct: 0 },
          { q: 'Stateless means?', options: ['No server-side session', 'No token', 'No auth', 'Stateless = bad'], correct: 0 },
          { q: 'Bearer token sent in?', options: ['Authorization header', 'Cookie only', 'Body', 'URL'], correct: 0 },
          { q: 'exp claim?', options: ['Expiration time', 'User ID', 'Role', 'Secret'], correct: 0 }
        ],
        exercise: 'Describe the JWT flow: login, token, subsequent requests',
        exerciseDetail: {
          text: 'Describe the JWT flow: login, token, subsequent requests',
          difficulty: 'intermediate',
          hints: ['1. Login returns token', '2. Client stores token', '3. Requests include Authorization: Bearer token', '4. Server validates'],
          starterCode: `# Write the 4 steps`,
          solutionCode: `1. POST /login → server returns JWT
2. Client stores JWT
3. GET /api/* → header: Authorization: Bearer <token>
4. Server validates JWT (signature, exp) → allow/deny`,
          testCases: []
        }
      }
    ]
  },
  {
    day: 20,
    week: 4,
    title: 'Python Fundamentals',
    skillPath: 'Python Full Stack',
    moduleOverview: 'Python variables, types, lists, and dicts. Reference model differs from Java—understand assignment and mutation.',
    lessons: [
      {
        id: '20-1',
        title: 'Variables & Reference Model',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Python variables and objects',
        descriptionLong: 'In Python, variables are references to objects. Assignment binds a name to an object. Lists and dicts are mutable; understanding references avoids bugs.',
        prerequisites: [],
        keyPoints: ['Variables reference objects', 'Lists and dicts are mutable', 'Assignment vs mutation', 'id() shows object identity'],
        whiteboardDiagram: `PYTHON REFERENCE MODEL
─────────────────────────────────────────────
  a = [1, 2, 3]     b = a
  ┌──────┐         ┌──────┐
  │  a   │────┐    │  b   │────┐
  └──────┘    │    └──────┘    │
              └──────► [1,2,3] ◄────┘
                       (same list)`,
        codeExample: `a = [1, 2, 3]
b = a
b.append(4)
print(a)  # [1, 2, 3, 4]`,
        summary: 'Variables are references. a = b means both point to same object.',
        pitfalls: ['Mutable default args: def f(x=[]) is dangerous. Use None.'],
        resources: [{ title: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/' }],
        quiz: [
          { q: 'a = b for list means?', options: ['Both reference same object', 'Copy is made', 'Error', 'b is cleared'], correct: 0 },
          { q: 'b.append(4) affects a when?', options: ['a and b refer to same list', 'Never', 'Only if a is empty', 'Only for numbers'], correct: 0 },
          { q: 'Mutable default args?', options: ['def f(x=[]) is dangerous', 'Always safe', 'Required', 'Never used'], correct: 0 },
          { q: 'To copy list use?', options: ['list.copy() or list[:]', 'a = b', 'clone()', 'dup()'], correct: 0 }
        ],
        exercise: 'Create a list, assign to another variable, mutate, observe both change',
        exerciseDetail: { text: 'Demonstrate reference sharing', difficulty: 'beginner', hints: [], starterCode: `a = [1,2]\nb = a\n# append to b, print a`, solutionCode: `a = [1,2]; b = a; b.append(3); print(a)`, testCases: [] }
      }
    ]
  },
  {
    day: 21,
    week: 4,
    title: 'FastAPI Basics',
    skillPath: 'Python Full Stack',
    moduleOverview: 'Create REST APIs with FastAPI. Path params, request body, automatic docs.',
    lessons: [
      {
        id: '21-1',
        title: 'First FastAPI Endpoint',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'FastAPI setup and routing',
        descriptionLong: 'FastAPI is async-first. Use @app.get, @app.post. Path params and Pydantic models for request/response.',
        prerequisites: ['20-1'],
        keyPoints: ['Create FastAPI app', 'Path params', 'Pydantic models', 'Automatic OpenAPI docs'],
        whiteboardDiagram: `FASTAPI REQUEST FLOW
─────────────────────────────────────────────
  Request → Router → Path function → Pydantic → JSON response`,
        codeExample: `from fastapi import FastAPI
app = FastAPI()
@app.get("/items/{id}")
def get_item(id: int):
    return {"id": id}`,
        summary: 'FastAPI gives you REST with type hints and auto docs.',
        pitfalls: ['Async: use async def for I/O-bound endpoints.'],
        resources: [{ title: 'FastAPI', url: 'https://fastapi.tiangolo.com/' }],
        quiz: [
          { q: 'FastAPI is?', options: ['Async-first Python web framework', 'Java framework', 'Frontend library', 'Database'], correct: 0 },
          { q: '@app.get("/items/{id}") captures?', options: ['Path parameter', 'Query param', 'Header', 'Body'], correct: 0 },
          { q: 'FastAPI provides?', options: ['Auto OpenAPI docs', 'No docs', 'Manual docs', 'Postman only'], correct: 0 },
          { q: 'Pydantic models?', options: ['Request/response validation', 'Database only', 'Frontend', 'Config'], correct: 0 }
        ],
        exercise: 'Create GET /users/{user_id} returning {"user_id": user_id}',
        exerciseDetail: { text: 'Path param endpoint', difficulty: 'intermediate', hints: [], starterCode: `@app.get("/users/{user_id}")`, solutionCode: `@app.get("/users/{user_id}")\ndef get_user(user_id: int):\n    return {"user_id": user_id}`, testCases: [] }
      }
    ]
  },
  {
    day: 22,
    week: 4,
    title: 'HTML & DOM',
    skillPath: 'Frontend Technologies',
    moduleOverview: 'HTML structure and the DOM tree. Foundation for all frontend work.',
    lessons: [
      {
        id: '22-1',
        title: 'DOM Tree Structure',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'HTML and DOM hierarchy',
        descriptionLong: 'HTML creates a tree: html → body → div → elements. The DOM is the in-memory representation. Parent-child-sibling relationships.',
        prerequisites: [],
        keyPoints: ['DOM as tree', 'Parent-child-sibling', 'Block vs inline', 'Semantic HTML'],
        whiteboardDiagram: `DOM TREE
─────────────────────────────────────────────
  <html>
    └─ <body>
         └─ <div id="app">
              ├─ <h1>Title</h1>
              └─ <p>Text</p>`,
        codeExample: `document.getElementById('app')
  .appendChild(document.createElement('p'))`,
        summary: 'DOM is a tree. Navigate with parent, child, sibling.',
        pitfalls: ['Query performance: getElementById is faster than querySelectorAll.'],
        resources: [{ title: 'DOM', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model' }],
        quiz: [
          { q: 'DOM is?', options: ['Tree of document nodes', 'Database', 'API only', 'CSS model'], correct: 0 },
          { q: 'getElementById returns?', options: ['Single element', 'NodeList', 'Array', 'String'], correct: 0 },
          { q: 'Parent-child-sibling describes?', options: ['DOM relationships', 'CSS', 'HTTP', 'Events'], correct: 0 },
          { q: 'appendChild adds?', options: ['Child node', 'Parent', 'Sibling', 'Attribute'], correct: 0 }
        ],
        exercise: 'Create a simple HTML page with div, h1, p',
        exerciseDetail: { text: 'Basic HTML structure', difficulty: 'beginner', hints: [], starterCode: `<!DOCTYPE html><html><body>`, solutionCode: `<!DOCTYPE html><html><body><div><h1>Hi</h1><p>Text</p></div></body></html>`, testCases: [] }
      }
    ]
  },
  {
    day: 23,
    week: 4,
    title: 'React Components',
    skillPath: 'Frontend Technologies',
    moduleOverview: 'Components, props, and state. Props down, events up.',
    lessons: [
      {
        id: '23-1',
        title: 'Props and State',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'React component model',
        descriptionLong: 'Components receive props from parent. State lives in the component that owns it. Child communicates up via callbacks.',
        prerequisites: ['22-1'],
        keyPoints: ['Props down', 'Events up', 'State ownership', 'Re-render on state change'],
        whiteboardDiagram: `REACT: PROPS DOWN, EVENTS UP
─────────────────────────────────────────────
  Parent (state)     ──►  Child (props)
       ▲                        │
       └──── onClick() ─────────┘`,
        codeExample: `function Parent() {
  const [count, setCount] = useState(0);
  return <Child count={count} onIncrement={()=>setCount(c=>c+1)} />;
}`,
        summary: 'State in parent. Props to child. Callbacks for events up.',
        pitfalls: ['Don\'t mutate state. Use setState with new value.'],
        resources: [{ title: 'React', url: 'https://react.dev/' }],
        quiz: [
          { q: 'Props flow?', options: ['Parent to child', 'Child to parent', 'Both ways', 'Sibling only'], correct: 0 },
          { q: 'State change triggers?', options: ['Re-render', 'No change', 'Unmount', 'Error'], correct: 0 },
          { q: 'Child communicates up via?', options: ['Callback props', 'Direct state', 'Global only', 'Cannot'], correct: 0 },
          { q: 'useState returns?', options: ['[value, setter]', 'Just value', 'Setter only', 'Object'], correct: 0 }
        ],
        exercise: 'Create Counter component with useState',
        exerciseDetail: { text: 'Counter with useState', difficulty: 'intermediate', hints: [], starterCode: `const [n, setN] = useState(0)`, solutionCode: `const [n, setN] = useState(0); return <button onClick={()=>setN(n+1)}>{n}</button>`, testCases: [] }
      }
    ]
  },
  {
    day: 24,
    week: 5,
    title: 'Docker Basics',
    skillPath: 'DevOps',
    moduleOverview: 'Containers vs VMs. Dockerfile, image, container.',
    lessons: [
      {
        id: '24-1',
        title: 'Containers vs VMs',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Container architecture',
        descriptionLong: 'Containers share the host kernel. VMs each have a guest OS. Docker builds images from Dockerfile; run creates containers.',
        prerequisites: [],
        keyPoints: ['Container vs VM', 'Image vs container', 'Dockerfile', 'docker build / run'],
        whiteboardDiagram: `CONTAINER vs VM
─────────────────────────────────────────────
  VM: App + Guest OS per VM
  Container: Apps share host kernel
  Dockerfile → Image → Container`,
        codeExample: `FROM node:18
WORKDIR /app
COPY . .
RUN npm install
CMD ["node","index.js"]`,
        summary: 'Image = blueprint. Container = running instance. Lightweight.',
        pitfalls: ['Don\'t run as root in production. Use non-root user.'],
        resources: [{ title: 'Docker', url: 'https://docs.docker.com/' }],
        quiz: [
          { q: 'Container vs VM?', options: ['Containers share kernel', 'VMs are lighter', 'Same thing', 'VM is smaller'], correct: 0 },
          { q: 'Dockerfile produces?', options: ['Image', 'Container only', 'VM', 'Process'], correct: 0 },
          { q: 'docker run creates?', options: ['Container from image', 'Image', 'Network only', 'Volume'], correct: 0 },
          { q: 'FROM specifies?', options: ['Base image', 'Output', 'Port', 'User'], correct: 0 }
        ],
        exercise: 'Create Dockerfile for simple Node app',
        exerciseDetail: { text: 'Basic Dockerfile', difficulty: 'intermediate', hints: [], starterCode: `FROM node:18`, solutionCode: `FROM node:18\nWORKDIR /app\nCOPY . .\nCMD ["node","index.js"]`, testCases: [] }
      }
    ]
  },
  {
    day: 25,
    week: 5,
    title: 'Kubernetes Pods',
    skillPath: 'DevOps',
    moduleOverview: 'Cluster, node, pod, container. Smallest deployable unit.',
    lessons: [
      {
        id: '25-1',
        title: 'Pods and Deployments',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'K8s hierarchy',
        descriptionLong: 'Cluster has nodes. Pod is smallest unit (1+ containers). Deployment manages replicas. Service exposes pods.',
        prerequisites: ['24-1'],
        keyPoints: ['Cluster → Node → Pod → Container', 'Deployment for replicas', 'kubectl basics', 'Service discovery'],
        whiteboardDiagram: `KUBERNETES HIERARCHY
─────────────────────────────────────────────
  Cluster
    └─ Node 1 ─ Pod A (containers)
    └─ Node 2 ─ Pod B`,
        codeExample: `kubectl create deployment app --image=myapp:1
kubectl expose deployment app --port=80`,
        summary: 'Pod = smallest unit. Deployment = desired state. Service = access.',
        pitfalls: ['Pods are ephemeral. Use Deployments, not bare Pods.'],
        resources: [{ title: 'Kubernetes', url: 'https://kubernetes.io/docs/' }],
        quiz: [
          { q: 'Pod is?', options: ['Smallest deployable unit', 'Cluster', 'Node', 'Service'], correct: 0 },
          { q: 'Deployment manages?', options: ['Replicas/desired state', 'Single pod only', 'Nodes', 'Networks'], correct: 0 },
          { q: 'Service exposes?', options: ['Pods to network', 'Nodes', 'Volumes', 'Secrets'], correct: 0 },
          { q: 'kubectl create deployment?', options: ['Creates Deployment resource', 'Runs container only', 'Creates Node', 'Nothing'], correct: 0 }
        ],
        exercise: 'Create deployment with kubectl',
        exerciseDetail: { text: 'Basic deployment', difficulty: 'intermediate', hints: [], starterCode: `kubectl create deployment`, solutionCode: `kubectl create deployment nginx --image=nginx`, testCases: [] }
      }
    ]
  },
  {
    day: 26,
    week: 5,
    title: 'AWS Fundamentals',
    skillPath: 'Cloud',
    moduleOverview: 'Regions, AZs, core services: EC2, S3, Lambda.',
    lessons: [
      {
        id: '26-1',
        title: 'Regions and Key Services',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'AWS global infrastructure',
        descriptionLong: 'Regions are geographic. Availability Zones within regions. EC2 = compute. S3 = object storage. Lambda = serverless.',
        prerequisites: [],
        keyPoints: ['Regions and AZs', 'EC2, S3, Lambda', 'Shared responsibility', 'IAM basics'],
        whiteboardDiagram: `AWS REGION STRUCTURE
─────────────────────────────────────────────
  Region (e.g. us-east-1)
    └─ AZ-1 (datacenter)
    └─ AZ-2 (datacenter)
    └─ AZ-3 (datacenter)`,
        codeExample: `# Lambda handler
def lambda_handler(event, context):
    return {"statusCode": 200, "body": "OK"}`,
        summary: 'Regions for latency/compliance. AZs for HA. Services for compute/storage.',
        pitfalls: ['Cost: left running EC2 costs money. Use Lambda for bursty workload.'],
        resources: [{ title: 'AWS', url: 'https://aws.amazon.com/documentation/' }],
        quiz: [
          { q: 'EC2 is?', options: ['Compute / virtual servers', 'Storage', 'Database', 'CDN'], correct: 0 },
          { q: 'S3 is?', options: ['Object storage', 'Compute', 'Database', 'Container'], correct: 0 },
          { q: 'Lambda is?', options: ['Serverless functions', 'VMs', 'Block storage', 'Networking'], correct: 0 },
          { q: 'Availability Zone is?', options: ['Datacenter in a region', 'Region', 'Global', 'Edge'], correct: 0 }
        ],
        exercise: 'List 3 AWS services and their use cases',
        exerciseDetail: { text: 'Identify services', difficulty: 'intermediate', hints: [], starterCode: `# EC2, S3, Lambda...`, solutionCode: `EC2=compute, S3=storage, Lambda=serverless`, testCases: [] }
      }
    ]
  },
  {
    day: 27,
    week: 5,
    title: 'Gen AI & RAG',
    skillPath: 'AI - Data',
    moduleOverview: 'LLM basics, RAG pipeline: retrieve, augment, generate.',
    lessons: [
      {
        id: '27-1',
        title: 'RAG Pipeline',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Retrieval-augmented generation',
        descriptionLong: 'RAG adds your data to LLM context. Embed query, search vector DB, pass top docs to prompt, generate answer.',
        prerequisites: [],
        keyPoints: ['Query → Embed', 'Vector search', 'Augment prompt', 'Generate'],
        whiteboardDiagram: `RAG PIPELINE
─────────────────────────────────────────────
  Query → Embed → Vector DB → Top-K docs
      → Prompt + context → LLM → Answer`,
        codeExample: `results = vector_db.similarity_search(query)
context = "\\n".join([r.page_content for r in results])
prompt = f"Context: {context}\\nQuestion: {query}"`,
        summary: 'RAG = retrieve relevant docs, add to prompt, generate.',
        pitfalls: ['Chunk size matters. Too small=no context. Too large=noise.'],
        resources: [{ title: 'LangChain RAG', url: 'https://python.langchain.com/docs/use_cases/question_answering/' }],
        quiz: [
          { q: 'RAG stands for?', options: ['Retrieval-Augmented Generation', 'Read And Generate', 'Random Access Generation', 'None'], correct: 0 },
          { q: 'First RAG step?', options: ['Retrieve relevant docs', 'Generate', 'Augment', 'Embed'], correct: 0 },
          { q: 'Vector search finds?', options: ['Semantically similar docs', 'Exact match', 'Random', 'Latest'], correct: 0 },
          { q: 'Chunk size affects?', options: ['Context quality', 'Speed only', 'Nothing', 'Cost only'], correct: 0 }
        ],
        exercise: 'Describe the 3 steps of RAG',
        exerciseDetail: { text: 'RAG steps', difficulty: 'intermediate', hints: [], starterCode: `# 1. ? 2. ? 3. ?`, solutionCode: `1.Retrieve 2.Augment 3.Generate`, testCases: [] }
      }
    ]
  },
  {
    day: 28,
    week: 5,
    title: 'UX Fundamentals',
    skillPath: 'UX Design',
    moduleOverview: 'User-centered design, usability, design system hierarchy.',
    lessons: [
      {
        id: '28-1',
        title: 'Design System & A11y',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Design tokens and accessibility',
        descriptionLong: 'Design systems: tokens (color, spacing) → components → patterns → pages. Accessibility: semantic HTML, ARIA, keyboard nav, screen readers.',
        prerequisites: [],
        keyPoints: ['Tokens → Components → Pages', 'WCAG basics', 'Semantic HTML', 'Keyboard nav'],
        whiteboardDiagram: `DESIGN SYSTEM
─────────────────────────────────────────────
  Tokens (color, spacing)
      → Components (Button, Input)
      → Patterns (Form, Nav)
      → Pages`,
        codeExample: `<button aria-label="Close">×</button>
<nav role="navigation">`,
        summary: 'Design system scales. A11y is not optional.',
        pitfalls: ['Color contrast. Test with screen reader.'],
        resources: [{ title: 'WCAG', url: 'https://www.w3.org/WAI/WCAG21/quickref/' }],
        quiz: [
          { q: 'aria-label provides?', options: ['Accessible name for screen readers', 'Visual label', 'CSS', 'Tooltip'], correct: 0 },
          { q: 'WCAG is?', options: ['Accessibility guidelines', 'Design system', 'CSS spec', 'JS framework'], correct: 0 },
          { q: 'Design tokens define?', options: ['Color, spacing, typography', 'Components only', 'Pages', 'APIs'], correct: 0 },
          { q: 'Semantic HTML helps?', options: ['Accessibility and SEO', 'Styling only', 'Performance', 'Nothing'], correct: 0 }
        ],
        exercise: 'Add aria-label to a button',
        exerciseDetail: { text: 'A11y button', difficulty: 'beginner', hints: [], starterCode: `<button>×</button>`, solutionCode: `<button aria-label="Close">×</button>`, testCases: [] }
      }
    ]
  }
];

module.exports = { courseCurriculum };
