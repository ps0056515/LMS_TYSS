/**
 * 6-week Java Full Stack bootcamp curriculum
 * Enhanced with: prerequisites, summary, pitfalls, resources, hints, starter code, solutions, module overviews
 */
export const courseCurriculum = [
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
        pitfalls: [
          'int division truncates: 5/2 = 2, not 2.5. Use double: 5.0/2 = 2.5.',
          'Uninitialized local variables cause compile errors—always assign before use.',
          'String is a reference type; use equals() for comparison, not ==.'
        ],
        resources: [
          { title: 'Java Primitive Types', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html' },
          { title: 'Type Conversion', url: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html' }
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
        pitfalls: [
          'In for loops, loop variable scope: for (int i=0;...) means i exists only inside the loop.',
          'Switch without break falls through to the next case—add break unless intentional.',
          'Infinite loops: ensure while condition eventually becomes false.'
        ],
        resources: [
          { title: 'Control Flow Statements', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html' }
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
        pitfalls: [
          'Void methods return nothing—don\'t use them in expressions.',
          'Parameters are passed by value; modifying a primitive doesn\'t affect the caller.',
          'Overloading is by parameter list, not return type alone.'
        ],
        resources: [
          { title: 'Defining Methods', url: 'https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html' }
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
    skillPath: 'Java Full Stack',
    week: 1,
    title: 'Object-Oriented Programming',
    moduleOverview: 'Object-Oriented Programming (OOP) models real-world entities as objects with state (fields) and behavior (methods). You\'ll learn classes vs objects, constructors, encapsulation, inheritance, and polymorphism—the pillars of Java and most modern languages.',
    lessons: [
      {
        id: '3-1',
        title: 'Classes and Objects',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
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
        pitfalls: [
          'Default constructor disappears when you add a custom one—add no-arg constructor if needed.',
          'this is required when parameter name shadows a field.',
          'Leaving fields public breaks encapsulation—use private + getters/setters.'
        ],
        resources: [
          { title: 'Classes and Objects', url: 'https://docs.oracle.com/javase/tutorial/java/concepts/' }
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
        pitfalls: [
          'super() must be the first statement in a subclass constructor.',
          'Java supports single inheritance only—a class extends one parent.',
          'Forgetting @Override won\'t break compilation but hides typos in method names.'
        ],
        resources: [
          { title: 'Inheritance', url: 'https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html' }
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
    skillPath: 'Java Full Stack',
    week: 1,
    title: 'Collections & Exception Handling',
    moduleOverview: 'Work with multiple values using arrays (fixed size) and ArrayList (dynamic). Then handle errors gracefully with try-catch, finally, throws, and custom exceptions. These skills are essential for robust applications.',
    lessons: [
      {
        id: '4-1',
        title: 'Arrays and ArrayList',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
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
        pitfalls: [
          'Array index out of bounds: valid indices are 0 to length-1.',
          'ArrayList uses Integer, not int—autoboxing handles conversion.',
          'Modifying a list while iterating can cause ConcurrentModificationException.'
        ],
        resources: [
          { title: 'Arrays', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html' },
          { title: 'ArrayList', url: 'https://docs.oracle.com/javase/8/docs/api/java/util/ArrayList.html' }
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
        pitfalls: [
          'Catching Exception broadly hides bugs—catch specific types when possible.',
          'Empty catch blocks are dangerous—at least log the error.',
          'Checked exceptions must be declared or caught; unchecked (RuntimeException) do not.'
        ],
        resources: [
          { title: 'Exception Handling', url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/' }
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
    skillPath: 'Java Full Stack',
    week: 1,
    title: 'MySQL & JDBC',
    moduleOverview: 'Connect Java to databases. Learn SQL basics—tables, CRUD, filtering—then use JDBC to execute queries from Java, process ResultSets, and manage connections. This is the foundation for data-driven applications.',
    lessons: [
      {
        id: '5-1',
        title: 'MySQL Basics',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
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
        pitfalls: [
          'Forgetting COMMIT in some clients—changes may not persist.',
          'SQL strings in Java need escaping for quotes.',
          'VARCHAR vs CHAR: VARCHAR saves space; CHAR pads to fixed length.'
        ],
        resources: [
          { title: 'MySQL Tutorial', url: 'https://dev.mysql.com/doc/refman/8.0/en/tutorial.html' }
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
        pitfalls: [
          'Always use try-with-resources to avoid connection leaks.',
          'SQL injection: never concatenate user input into SQL—use PreparedStatement.',
          'ResultSet is forward-only by default; iterate once.'
        ],
        resources: [
          { title: 'JDBC Basics', url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/' }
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
  }
];
