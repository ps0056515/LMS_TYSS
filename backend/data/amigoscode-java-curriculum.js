/**
 * Java Tutorial For Beginners — Amigoscode
 * Full course based on: https://www.youtube.com/watch?v=j9VNCI9Xo80
 * Duration: ~2.5 hours | Java 17 | IntelliJ IDEA
 */
const VIDEO_BASE = 'https://www.youtube.com/watch?v=j9VNCI9Xo80';

function videoAt(seconds) {
  return `${VIDEO_BASE}&t=${seconds}`;
}

const amigoscodeJavaCurriculum = [
  {
    day: 400,
    week: 80,
    title: 'Introduction to Java & Setup',
    skillPath: 'Java Fundamentals - Amigoscode',
    technology: 'Java - Amigoscode',
    moduleOverview: 'What is Java? What can you build? How to write Java code. IntelliJ IDEA setup. JetBrains ToolBox. Create your first project.',
    lessons: [
      {
        id: '400-1',
        title: 'What is Java?',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'ve decided to become a backend developer. Companies like Netflix, Spotify, and banks use Java for their core systems. Before writing code, you need to understand why Java is worth learning.',
        description: 'Introduction to Java — OOP, history, industry use',
        descriptionLong: 'Java is an object-oriented programming language used by Google, Facebook, Twitter, Spotify, AWS. It powers backend systems, runs on billions of devices, and is taught at universities and bootcamps. Learn why Java is a must-have skill.',
        keyPoints: ['Java is OOP — everything is an object', 'Created by James Gosling in 1995', 'Used for enterprise and backend applications', 'Similar to C++ but with automatic memory management'],
        summary: 'Java is a mature, established language for building large-scale applications. Essential for backend development.',
        videoUrl: videoAt(85),
        resources: [{ title: 'Full video — Amigoscode', url: VIDEO_BASE }],
        quiz: [
          { q: 'Java is primarily used for?', options: ['Frontend UI', 'Backend systems', 'Games only', 'Mobile only'], correct: 1 },
          { q: 'Java was created in?', options: ['1985', '1995', '2005', '2015'], correct: 1 }
        ]
      },
      {
        id: '400-2',
        title: 'What Can You Build with Java',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You want to build something real. Java powers Android apps, Minecraft, enterprise banking systems, and cloud microservices. This lesson shows you the range of what\'s possible.',
        description: 'Android, desktop, enterprise, Minecraft, cloud, web apps',
        descriptionLong: 'Java powers Android apps, desktop apps (Swing, JavaFX), enterprise systems (e.g. banks), Minecraft, cloud/serverless applications, and full-stack web apps. Most commonly used for backend business logic.',
        keyPoints: ['Backend is the main use case', 'Android, desktop, enterprise, cloud', 'Minecraft was built with Java', 'IntelliJ IDE is built with Java Swing'],
        videoUrl: videoAt(423),
        quiz: [
          { q: 'Java is best suited for?', options: ['Frontend UI', 'Backend business logic', 'Game development', 'Small scripts'], correct: 1 },
          { q: 'Minecraft was originally built with?', options: ['Python', 'Java', 'C++', 'JavaScript'], correct: 1 }
        ]
      },
      {
        id: '400-3',
        title: 'IntelliJ IDEA & JetBrains ToolBox',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re ready to code. Instead of a plain text editor, you need an IDE that autocompletes, debugs, and refactors. IntelliJ is the industry standard for Java—and the free Community Edition has everything you need.',
        description: 'Install IntelliJ Community Edition via ToolBox',
        descriptionLong: 'IntelliJ IDEA is the preferred IDE for Java. Use JetBrains ToolBox to manage IDE installations. Download Community Edition (free) — it has everything needed for this course. Ultimate Edition adds Spring, database tools, and more.',
        keyPoints: ['IntelliJ IDEA is the best IDE for Java', 'Community Edition is free', 'Install via JetBrains ToolBox', 'Ultimate has Spring/database support'],
        videoUrl: videoAt(1206),
        quiz: [
          { q: 'IntelliJ Community Edition is?', options: ['Paid only', 'Free', 'Trial only', 'Deprecated'], correct: 1 },
          { q: 'ToolBox helps?', options: ['Write code', 'Manage IDE installations', 'Debug', 'Version control'], correct: 1 }
        ]
      },
      {
        id: '400-4',
        title: 'Create Your First Project',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'IntelliJ is installed. Now you need a project to write your first Java program. You\'ll create a new project, choose JDK 17, and see the standard folder structure that every Java developer uses.',
        description: 'New Java project, JDK 17, package structure',
        descriptionLong: 'Create a new Java project in IntelliJ. Choose JDK 17 (LTS). Use a command-line application template. Define base package (e.g. com.amigoscode). Understand src/, main/, and the Main class structure.',
        keyPoints: ['Pick Java project, JDK 17', 'Command-line application template', 'Package: com.yourname', 'src/main contains your code'],
        videoUrl: videoAt(1813),
        codeExample: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
        quiz: [
          { q: 'JDK 17 is?', options: ['Old', 'LTS (Long Term Support)', 'Deprecated', 'Not for Java'], correct: 1 },
          { q: 'Java source code goes in?', options: ['bin/', 'src/', 'lib/', 'out/'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 401,
    week: 80,
    title: 'First Java Program & Understanding Code',
    skillPath: 'Java Fundamentals - Amigoscode',
    technology: 'Java - Amigoscode',
    moduleOverview: 'Write and run your first program. Compile via terminal. Fix errors. Understand public static void main. SOUT shortcut. Reserved keywords. Comments.',
    lessons: [
      {
        id: '401-1',
        title: 'Your First Java Program',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your project is set up. Time to write your first line of Java. You\'ll print "Hello, World!" to the console and run it with the click of a button.',
        description: 'System.out.println, run from IntelliJ',
        descriptionLong: 'Type System.out.println("Hello"); in the main method. Run with the green play button. See output in the console.',
        keyPoints: ['System.out.println prints to console', 'Run with green play or Shift+F10', 'Code goes inside main method'],
        videoUrl: videoAt(2010),
        codeExample: `System.out.println("Hello, World!");`,
        quiz: [
          { q: 'System.out.println does?', options: ['Reads input', 'Prints to console', 'Defines a variable', 'Imports a library'], correct: 1 },
          { q: 'Run shortcut in IntelliJ?', options: ['Ctrl+S', 'Shift+F10', 'Alt+F4', 'Ctrl+Z'], correct: 1 }
        ]
      },
      {
        id: '401-2',
        title: 'Compiling and Running via Terminal',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'IntelliJ runs your code for you, but you want to understand what happens under the hood. You\'ll use javac to compile and java to run—the same steps every Java build uses.',
        description: 'javac and java commands',
        descriptionLong: 'Compile with javac Main.java. Run with java Main. Understand the two-step process: compile to bytecode, then run on JVM.',
        keyPoints: ['javac compiles .java to .class', 'java runs the bytecode', 'Two-step: compile then run'],
        videoUrl: videoAt(2161),
        quiz: [
          { q: 'javac produces?', options: ['.java', '.class bytecode', '.exe', '.jar only'], correct: 1 },
          { q: 'java command runs?', options: ['.java source', '.class bytecode', '.txt', 'Nothing'], correct: 1 }
        ]
      },
      {
        id: '401-3',
        title: 'Public Static Void Main',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Every Java program starts somewhere. The JVM looks for a specific method signature to begin execution. You need to understand what public static void main(String[] args) means and why each word matters.',
        description: 'Entry point — what each keyword means',
        descriptionLong: 'public = accessible. static = no object needed. void = no return. main = JVM calls this. String[] args = command-line arguments.',
        keyPoints: ['main is the entry point', 'public static void main(String[] args)', 'args holds command-line arguments'],
        videoUrl: videoAt(2671),
        tableContent: [
          'public | Access modifier — method is callable from anywhere\n--- | ---\nstatic | Belongs to class, not instance — JVM can call without creating object\nvoid | Method returns nothing\nmain | Name JVM looks for to start execution\nString[] args | Command-line arguments passed to the program'
        ],
        quiz: [
          { q: 'static means?', options: ['Never changes', 'Belongs to class, not instance', 'Slow', 'Deprecated'], correct: 1 },
          { q: 'JVM looks for which method to start?', options: ['init', 'run', 'main', 'start'], correct: 2 }
        ]
      },
      {
        id: '401-4',
        title: 'Reserved Keywords & Comments',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You tried to name a variable "int" and the compiler complained. Java reserves certain words for the language itself. You also need to add comments so future you (and your teammates) understand the code.',
        description: 'Keywords you cannot use as names. // and /* */ comments.',
        descriptionLong: 'Reserved keywords (int, class, public, etc.) cannot be used as variable or class names. Use // for single-line and /* */ for multi-line comments.',
        keyPoints: ['Reserved keywords cannot be reused', '// single-line comment', '/* */ multi-line comment'],
        videoUrl: videoAt(3150),
        quiz: [
          { q: 'Can you name a variable int?', options: ['Yes', 'No — reserved', 'Only in methods', 'In C only'], correct: 1 },
          { q: '// is for?', options: ['Division', 'Single-line comment', 'Import', 'Print'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 402,
    week: 80,
    title: 'Variables & Primitive Data Types',
    skillPath: 'Java Fundamentals - Amigoscode',
    technology: 'Java - Amigoscode',
    moduleOverview: 'Variables. Primitives (int, long, double, boolean, etc.). Numeric literals with underscore. Arithmetic, increment, comparison operators. Naming conventions.',
    lessons: [
      {
        id: '402-1',
        title: 'Variables',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your program needs to store data—a user\'s age, a product count, a price. Variables let you hold values and refer to them by name. You\'ll declare, assign, and use variables like every real program does.',
        description: 'Declare and assign variables',
        descriptionLong: 'Variables store values. Declare with type and name. Assign with =. Use const-style final for constants.',
        keyPoints: ['Declare: int count; or int count = 0;', 'Assignment: count = 5;', 'final for constants'],
        videoUrl: videoAt(3428),
        codeExample: `int age = 25;
final double PI = 3.14159;`,
        quiz: [
          { q: 'Variable declaration needs?', options: ['Just a name', 'Type and name', 'Only value', 'Comment'], correct: 1 },
          { q: 'final means?', options: ['Last', 'Constant — cannot reassign', 'Slow', 'Private'], correct: 1 }
        ]
      },
      {
        id: '402-2',
        title: 'Operators — Arithmetic, Increment, Comparison',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You have variables—now you need to do math with them. Add totals, increment counters, compare values for discounts or validation. Java\'s operators are the building blocks of logic.',
        description: '+, -, *, /, %, ++, --, ==, !=, <, >',
        descriptionLong: 'Arithmetic: +, -, *, /, %. Increment/decrement: ++, -- (prefix vs postfix). Comparison: ==, !=, <, >, <=, >=. Shorthand reassignment: +=, -=, etc.',
        keyPoints: ['Arithmetic: + - * / %', '++ and -- (prefix vs postfix)', '== for equality, != for not equal', '+=, -= shorthand'],
        videoUrl: videoAt(4086),
        quiz: [
          { q: '++x vs x++?', options: ['Same', 'Prefix: increment before use; postfix: after', 'Only postfix works', 'Deprecated'], correct: 1 },
          { q: '5 % 2 equals?', options: ['2.5', '1', '0', '2'], correct: 1 }
        ]
      },
      {
        id: '402-3',
        title: 'Naming Variables',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Bad variable names (x, temp, a1) make code unreadable. You\'re joining a team where others will read your code. Learning naming conventions now saves debugging time later.',
        description: 'camelCase, meaningful names',
        descriptionLong: 'Use camelCase for variables. Meaningful names (userName, itemCount). Avoid single letters except loop counters.',
        keyPoints: ['camelCase for variables', 'Meaningful names', 'Avoid l, O (look like 1, 0)'],
        videoUrl: videoAt(4940),
        quiz: [
          { q: 'Java variable naming uses?', options: ['snake_case', 'camelCase', 'PascalCase', 'kebab-case'], correct: 1 },
          { q: 'Good variable name?', options: ['x', 'userCount', 'a1', 'temp'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 403,
    week: 80,
    title: 'Strings & Reference Types',
    skillPath: 'Java Fundamentals - Amigoscode',
    technology: 'Java - Amigoscode',
    moduleOverview: 'Strings are objects. String API. Reference types vs primitives. Objects and null.',
    lessons: [
      {
        id: '403-1',
        title: 'Strings',
        duration: '10 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your app displays usernames, messages, and file paths. Text in Java is handled by the String class. You need to concatenate, slice, and search—and understand why strings are special in Java.',
        description: 'String is a reference type. Immutable.',
        descriptionLong: 'String is a class, not a primitive. Strings are immutable. Use + for concatenation. Many methods: length(), charAt(), substring(), indexOf(), etc.',
        keyPoints: ['String is a reference type', 'Strings are immutable', 'Concatenation with +', 'Rich API: length, substring, indexOf'],
        videoUrl: videoAt(5136),
        codeExample: `String name = "Java";
String greeting = "Hello, " + name;
int len = name.length();`,
        quiz: [
          { q: 'Strings in Java are?', options: ['Mutable', 'Immutable', 'Primitives', 'Keywords'], correct: 1 },
          { q: 'name.length() returns?', options: ['Last char', 'Number of characters', 'First char', 'Hash'], correct: 1 }
        ]
      },
      {
        id: '403-2',
        title: 'Reference Types vs Primitives',
        duration: '10 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Why can a String be null but an int cannot? You\'ll hit NullPointerException if you don\'t understand references vs primitives. This distinction is crucial for debugging and design.',
        description: 'Objects vs primitives. Null for references.',
        descriptionLong: 'Primitives (int, double, boolean) store values directly. Reference types (String, arrays, objects) store references. Reference can be null. Primitives have default values (0, false).',
        keyPoints: ['Primitives: value in variable', 'References: address to object', 'null for unassigned reference', 'Primitives have defaults'],
        videoUrl: videoAt(5676),
        tableContent: [
          'Primitive | int, double, boolean, etc. — value stored directly.\n--- | ---\nReference | String, arrays, objects — variable holds reference (address).\nnull | Reference that points to nothing. Primitives cannot be null.\nDefault | int→0, boolean→false, double→0.0. References→null.'
        ],
        quiz: [
          { q: 'int can be null?', options: ['Yes', 'No', 'Only in methods', 'In Java 17+'], correct: 1 },
          { q: 'Reference type variable holds?', options: ['The object', 'Address/reference to object', 'Nothing', 'Primitive'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 404,
    week: 80,
    title: 'Arrays',
    skillPath: 'Java Fundamentals - Amigoscode',
    technology: 'Java - Amigoscode',
    moduleOverview: 'Arrays — fixed size, indexing, zero and null. Loops with arrays. If statements.',
    lessons: [
      {
        id: '404-1',
        title: 'Arrays',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You need to store a list of student grades, product IDs, or coordinates. Arrays hold multiple values of the same type. You\'ll learn the syntax and the gotchas (zero indexing, fixed size).',
        description: 'Declare, create, index arrays',
        descriptionLong: 'Arrays hold multiple values of the same type. int[] numbers = new int[5]. Index from 0. Length is fixed. Default: 0 for numerics, null for objects.',
        keyPoints: ['int[] arr = new int[5]', 'Zero-indexed', 'Fixed length', 'arr.length'],
        videoUrl: videoAt(6369),
        codeExample: `int[] numbers = new int[]{1, 2, 3};
String[] names = new String[3];
names[0] = "Alice";`,
        quiz: [
          { q: 'Array indices start at?', options: ['1', '0', '-1', 'Null'], correct: 1 },
          { q: 'Array length is?', options: ['Mutable', 'Fixed at creation', 'Always 10', 'Optional'], correct: 1 }
        ]
      },
      {
        id: '404-2',
        title: 'Loops and Arrays',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You have an array of 100 items. You need to process each one—validate, sum, or print. Loops let you repeat code without copying it 100 times. Both index-based and enhanced for loops are essential.',
        description: 'for loop over array elements',
        descriptionLong: 'Use for (int i = 0; i < arr.length; i++) or enhanced for (int n : numbers) to iterate over arrays.',
        keyPoints: ['for loop with index', 'Enhanced for: for (var x : arr)', 'arr.length for bound'],
        videoUrl: videoAt(7134),
        codeExample: `for (int i = 0; i < numbers.length; i++) {
    System.out.println(numbers[i]);
}
for (int n : numbers) {
    System.out.println(n);
}`,
        quiz: [
          { q: 'Enhanced for loop: for (int x : arr)?', options: ['Index loop', 'Iterates over each element', 'Reverse order', 'Infinite'], correct: 1 },
          { q: 'Array bounds checked?', options: ['No', 'Yes — ArrayIndexOutOfBoundsException', 'Only at compile time', 'Never'], correct: 1 }
        ]
      },
      {
        id: '404-3',
        title: 'If Statements',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your program must make decisions: if the user is logged in, show the dashboard; if the cart total exceeds 100, apply a discount. Conditionals branch your code based on logic.',
        description: 'Conditional execution with if, else, else if',
        descriptionLong: 'if (condition) { ... } else { ... }. Condition must be boolean. Use == for equality, && and || for logical operations.',
        keyPoints: ['if (condition) { }', 'else, else if', 'Condition must be boolean'],
        videoUrl: videoAt(7353),
        quiz: [
          { q: 'if (x) requires x to be?', options: ['int', 'boolean', 'String', 'Any'], correct: 1 },
          { q: 'Logical AND in Java?', options: ['and', '&&', 'AND', '&'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 405,
    week: 81,
    title: 'Packages, Methods & Intro to OOP',
    skillPath: 'Java Fundamentals - Amigoscode',
    technology: 'Java - Amigoscode',
    moduleOverview: 'Packages organize code. Methods define behavior. First class and objects.',
    lessons: [
      {
        id: '405-1',
        title: 'Packages',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your project grows from one class to dozens. You need a way to organize code and avoid name clashes when you use libraries. Packages group related classes and mirror your folder structure.',
        description: 'Organize code with packages',
        descriptionLong: 'Packages group related classes. Use package com.company.module;. Mirror folder structure. Avoid naming conflicts.',
        keyPoints: ['package com.company.module;', 'Mirrors folder structure', 'Avoid naming conflicts'],
        videoUrl: videoAt(7556),
        quiz: [
          { q: 'Package name usually?', options: ['Reverse domain', 'Random', 'Single word', 'Numbers only'], correct: 0 },
          { q: 'Package structure matches?', options: ['File names', 'Folder structure', 'Nothing', 'URLs'], correct: 1 }
        ]
      },
      {
        id: '405-2',
        title: 'Methods',
        duration: '5 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re repeating the same logic in multiple places. Methods let you define once and reuse. You\'ll create a method that adds two numbers, and call it from different parts of your program.',
        description: 'Define and call methods',
        descriptionLong: 'Methods encapsulate logic. Signature: returnType name(params). Call with object.method() or Class.method() for static.',
        keyPoints: ['returnType name(params)', 'void for no return', 'Parameters and arguments', 'Overloading'],
        videoUrl: videoAt(7706),
        codeExample: `public int add(int a, int b) {
    return a + b;
}
add(2, 3); // 5`,
        quiz: [
          { q: 'void method returns?', options: ['0', 'null', 'Nothing', 'void'], correct: 2 },
          { q: 'Method overloading means?', options: ['Same name, different params', 'Inheritance', 'Override', 'Static'], correct: 0 }
        ]
      },
      {
        id: '405-3',
        title: 'Classes and Objects',
        duration: '10 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re modeling a Person with a name and age. Instead of separate variables for each user, you create a Person class—a blueprint. Objects are instances: new Person("Alice", 25). This is the heart of OOP.',
        description: 'Your first class. Fields and constructor.',
        descriptionLong: 'Class is a blueprint. Object is an instance. Define fields (state) and methods (behavior). Use new to create objects. Constructor initializes the object.',
        keyPoints: ['Class = blueprint', 'Object = instance', 'new ClassName()', 'Constructor has same name as class'],
        videoUrl: videoAt(8325),
        codeExample: `public class Person {
    String name;
    int age;
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}
Person p = new Person("Alice", 25);`,
        quiz: [
          { q: 'new Person() invokes?', options: ['Method', 'Constructor', 'Static block', 'Import'], correct: 1 },
          { q: 'Object is?', options: ['Blueprint', 'Instance of a class', 'Package', 'Method'], correct: 1 }
        ]
      }
    ]
  }
];

module.exports = { amigoscodeJavaCurriculum };
