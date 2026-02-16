Java Full Stack World-Class Curriculum — Week 1
================================================

**Video sources:** [Java Tutorial For Beginners](https://www.youtube.com/playlist?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5) | [DSA by Abdul Bari](https://youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr)

This curriculum combines Java fundamentals with Data Structures & Algorithms thinking for a strong full-stack foundation.

---

# Day 1: Java Full Stack - Environment & First Program

## Lesson: Install JDK 17 and Run Hello World

**Duration:** 25 min  
**Difficulty:** beginner

**Video:** https://www.youtube.com/watch?v=bm0OyhwFDuY

**Description:**  
Set up a professional Java development environment with JDK 17 and IntelliJ IDEA. Write, compile, and run your first Java program. Understand the JVM, bytecode, and why Java is portable.

---

**Key points:**
- Install JDK 17 and verify with `java -version` and `javac -version`
- Create and run a project in IntelliJ IDEA
- Understand the flow: source (.java) → compile (javac) → bytecode (.class) → run (JVM)
- Follow naming: class name must match filename exactly

---

**Whiteboard diagram:**
```
JAVA EXECUTION FLOW
─────────────────────────────────────────────

  HelloWorld.java     javac      HelloWorld.class      java       Output
  (source code)   ──────────►   (bytecode)         ──────────►  "Hello!"

  Write once, run anywhere: JVM on any OS runs the same bytecode.
```

---

**Summary:**  
JDK = compiler + runtime. JVM runs bytecode. IntelliJ automates compile-and-run. Class name must match filename.

---

**Pitfalls to avoid:**
- Using JDK 8 or 11—stick to JDK 17 for modern features
- Forgetting that `main` must be `public static void main(String[] args)`
- Class name `HelloWorld` must be in file `HelloWorld.java`

---

**Code example:**
```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, SkillForge!");
        System.out.println("Java is running on JVM " + System.getProperty("java.version"));
    }
}
```

---

**Exercise:**  
Create a class `AboutMe` that prints your name, your favorite programming concept, and the result of 7 * 8.

---

**Quiz:**
- Q: What does JVM stand for? | Java Virtual Machine* | Java Variable Manager | Java Version Model
- Q: Which command compiles Java source to bytecode? | javac* | java | compile
- Q: Where does program execution begin? | main() method* | First line of file | static block
- Q: Bytecode runs on? | Any platform with JVM* | Only Windows | Only where it was compiled

---

**Resources (optional):**
- https://www.oracle.com/java/technologies/downloads/
- https://www.jetbrains.com/idea/download/
- https://docs.oracle.com/javase/tutorial/getStarted/

---

## Lesson: Primitives, Strings, and Memory Model

**Duration:** 30 min  
**Difficulty:** beginner

**Video:** https://www.youtube.com/playlist?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5

**Description:**  
Master Java's type system: primitives (int, double, boolean) vs reference types (String, objects). Understand stack vs heap, why `String` uses `equals()` not `==`, and type conversion rules.

---

**Key points:**
- Primitive values live on the stack; objects live on the heap
- `String` is a reference type—use `equals()` for content comparison
- `int / int` gives integer division; use `5.0/2` for 2.5
- Implicit widening: int → double. Explicit narrowing: `(int) 9.7` → 9

---

**Whiteboard diagram:**
```
PRIMITIVE vs REFERENCE
─────────────────────────────────────────────

  int x = 5;                    String s = "hello";
  ┌─────────────┐               ┌─────────────┐
  │ Stack: x=5  │               │ Stack: s───►│
  └─────────────┘               └──────│──────┘
                                       ▼
                                 ┌─────────────┐
                                 │ Heap:"hello"│
                                 └─────────────┘

  a = b for references: both point to SAME object (no copy).
```

---

**Summary:**  
Primitives store values directly. References store addresses. `==` compares references for objects; use `equals()` for content.

---

**Pitfalls to avoid:**
- Comparing Strings with `==` instead of `equals()`
- `5/2` gives 2, not 2.5—use doubles for division
- Uninitialized local variables cause compile error

---

**Code example:**
```java
public class VariablesDemo {
    public static void main(String[] args) {
        int a = 5;
        double b = a;        // implicit widening: 5.0
        double x = 9.78;
        int y = (int) x;     // explicit narrowing: 9

        String s1 = "hello";
        String s2 = "hello";
        System.out.println(s1 == s2);       // may be true (string pool)
        System.out.println(s1.equals(s2)); // always true for content
    }
}
```

---

**Exercise:**  
Create variables for a product (name, price, quantity). Calculate total and print a formatted summary like "Widget: 3 x $9.99 = $29.97".

---

**Quiz:**
- Q: Where are primitive values stored? | On the stack* | On the heap | In registers only
- Q: To compare String content use? | equals()* | == | compareTo only
- Q: 5/2 in Java gives? | 2* | 2.5 | Compile error
- Q: (int) 7.9 casts to? | 7* | 8 | 7.0

---

**Resources (optional):**
- https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html

---

# Day 2: Java Full Stack - Control Flow & Methods

## Lesson: Conditionals, Loops, and Reusable Methods

**Duration:** 35 min  
**Difficulty:** beginner

**Description:**  
Use if-else, switch, for, and while to control program flow. Then encapsulate logic into methods with parameters and return values. Learn pass-by-value and method overloading.

---

**Key points:**
- `switch` (Java 14+) supports arrow syntax and can yield values
- `for` for known iterations; `while` for unknown
- Methods receive copies of primitive values; object references are copied but point to same object
- Overload by changing parameter list, not return type alone

---

**Summary:**  
Control flow directs execution. Methods organize and reuse logic. Java passes primitives by value, references by value (copy of address).

---

**Pitfalls to avoid:**
- Forgetting `break` in switch (unless using arrow)
- Infinite loops—ensure loop variable changes

---

**Code example:**
```java
public class MethodsDemo {
    public static int max(int a, int b) {
        return a > b ? a : b;
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i % 2 == 0) continue;
            System.out.println("Odd: " + i);
        }
        System.out.println(max(10, 20));  // 20
    }
}
```

---

**Exercise:**  
Write a method `isPrime(int n)` that returns true if n is prime. Call it for numbers 2 through 20.

---

**Quiz:**
- Q: Does Java pass objects by reference? | No—pass by value (copy of reference)* | Yes | Depends
- Q: break in a loop? | Exits the loop immediately* | Skips one iteration | Does nothing
- Q: continue does? | Skips to next iteration* | Exits loop | Restarts loop
- Q: Method overloading requires? | Different parameter lists* | Different return type only | Different names

---

**Resources (optional):**
- https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html

---

# Day 3: Java Full Stack - OOP Foundations (DSA Mindset)

## Lesson: Classes, Objects, and the Blueprint Metaphor

**Duration:** 40 min  
**Difficulty:** beginner

**Video:** https://youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr

**Description:**  
Introduce Object-Oriented Programming with the class-as-blueprint and object-as-instance metaphor. Essential for understanding data structures (e.g., Node, Tree, Graph) as objects. Encapsulation with private fields and public methods.

---

**Key points:**
- Class = blueprint; Object = instance created with `new`
- `this` refers to the current object
- Encapsulation: private fields, public getters/setters
- Constructor name = class name, no return type

---

**Whiteboard diagram:**
```
CLASS vs OBJECT (DSA: Think Node, TreeNode, Vertex)
─────────────────────────────────────────────

  class Node {              Node head = new Node(5);
    int data;                     │
    Node next;                     ▼
  }                         ┌───────────┐
                            │ data: 5   │
  (blueprint)                │ next: null│
                            └───────────┘
                            (instance)
```

---

**Summary:**  
OOP models real-world concepts. Classes define structure; objects hold state. Encapsulation protects data.

---

**Pitfalls to avoid:**
- Forgetting `new`—creates reference to nothing
- Mutating shared objects passed to methods

---

**Code example:**
```java
public class BankAccount {
    private double balance;

    public BankAccount(double initial) {
        balance = initial;
    }

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    public double getBalance() {
        return balance;
    }
}
```

---

**Exercise:**  
Create a `Product` class with name, price, and quantity. Add a method `getTotal()` returning price * quantity.

---

**Quiz:**
- Q: new Keyword() creates? | An object/instance* | A class | A reference only
- Q: this refers to? | The current object* | The parent | The class
- Q: private fields are? | Accessible only inside the class* | Accessible everywhere | Not allowed
- Q: Constructor has no? | Return type* | Parameters | Name

---

**Resources (optional):**
- https://docs.oracle.com/javase/tutorial/java/concepts/

---

## Lesson: Extend Classes and Override Methods

**Duration:** 35 min  
**Difficulty:** intermediate

**Description:**  
Use `extends` to create subclasses and reuse code. Override methods with `@Override`. Use polymorphism—parent reference can hold child object. Critical for understanding inheritance hierarchies in frameworks.

---

**Key points:**
- `extends` creates a subtype; child inherits non-private members
- `super()` must be first line in child constructor
- `@Override` ensures you're actually overriding
- Polymorphism: `Animal a = new Dog();` — variable type vs object type

---

**Summary:**  
Inheritance promotes reuse. Polymorphism lets you program to an interface. `super()` calls the parent constructor.

---

**Pitfalls to avoid:**
- Forgetting `super()` when parent has no no-arg constructor
- Java allows only single inheritance

---

**Code example:**
```java
class Animal {
    void speak() { System.out.println("..."); }
}

class Dog extends Animal {
    @Override void speak() { System.out.println("Woof"); }
}

// Polymorphism
Animal a = new Dog();
a.speak();  // Woof — runtime type decides
```

---

**Exercise:**  
Create `Vehicle` with `start()`. Create `Car extends Vehicle` that overrides `start()` to print "Car engine running".

---

**Quiz:**
- Q: super() calls? | Parent constructor* | Parent method | Same class
- Q: Java allows how many superclasses? | One* | Multiple | Zero
- Q: Polymorphism: parent ref can hold? | Child object* | Only parent | Nothing
- Q: @Override helps catch? | Compile-time override errors* | Runtime errors | Nothing

---

**Resources (optional):**
- https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html

---

# Day 4: Java Full Stack - Collections & DSA Intro (Arrays & ArrayList)

## Lesson: Arrays, ArrayList, and Why Structure Matters

**Duration:** 45 min  
**Difficulty:** beginner

**Video:** https://youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr

**Description:**  
Understand fixed-size arrays and dynamic ArrayList. Inspired by Abdul Bari's Array ADT—operations like get, set, append, and their time complexity. Foundation for later DSA: linked lists, stacks, queues.

---

**Key points:**
- Array: fixed size, O(1) access by index, O(n) insert in middle
- ArrayList: dynamic, same access, amortized O(1) append
- Use `Integer` not `int` for `ArrayList<Integer>`
- Enhanced for: `for (int x : list)` iterates over elements

---

**Whiteboard diagram:**
```
ARRAY vs ARRAYLIST
─────────────────────────────────────────────

  int[] arr = {1,2,3};      ArrayList<Integer> list = new ArrayList<>();
  [0] [1] [2]                    [0][1][2][3]...
  固定大小                          grows dynamically

  Array:  arr[1] → O(1)     ArrayList: list.get(1) → O(1)
          fixed size              insert middle → O(n) shift
```

---

**Summary:**  
Arrays are fixed; ArrayList grows. Both offer O(1) index access. Structure choice affects performance.

---

**Pitfalls to avoid:**
- `ArrayList<int>` is invalid—use `ArrayList<Integer>`
- Modifying list while iterating with indexed for can cause bugs

---

**Code example:**
```java
import java.util.ArrayList;

ArrayList<Integer> nums = new ArrayList<>();
nums.add(10);
nums.add(20);
nums.add(30);

for (int n : nums) {
    System.out.println(n * n);
}

System.out.println(nums.get(1));  // 20
System.out.println(nums.size());   // 3
```

---

**Exercise:**  
Create an ArrayList of 5 integers. Find the sum, average, and maximum without using streams.

---

**Quiz:**
- Q: Array size is? | Fixed at creation* | Dynamic | Unknown
- Q: ArrayList.get(i) is? | O(1) on average* | O(n) | O(log n)
- Q: For ArrayList<Integer> use? | Integer (wrapper)* | int | long
- Q: list.add(x) typically? | Appends at end* | Inserts at start | Replaces

---

**Resources (optional):**
- https://docs.oracle.com/javase/8/docs/api/java/util/ArrayList.html
- https://youtube.com/playlist?list=PLAXnLdrLnQpRcveZTtD644gM9uzYqJCwr

---

# Day 5: Java Full Stack - Exception Handling & Next Steps

## Lesson: try-catch, finally, and Clean Error Handling

**Duration:** 30 min  
**Difficulty:** beginner

**Description:**  
Handle exceptions so your program doesn't crash. Use try-catch-finally and try-with-resources. Understand checked vs unchecked exceptions. Prepare for JDBC and Spring where exceptions are common.

---

**Key points:**
- `try` wraps risky code; `catch` handles specific exceptions
- `finally` runs always (unless JVM exits)
- `throws` declares; caller must handle or rethrow
- Try-with-resources auto-closes `Closeable` (Connection, Statement)

---

**Summary:**  
Exceptions propagate up the call stack. Catch what you can handle; let others propagate. Use try-with-resources for DB connections.

---

**Pitfalls to avoid:**
- Empty catch blocks that swallow errors
- Catching `Exception` too broadly—lose specific handling

---

**Code example:**
```java
public static int safeParse(String s) {
    try {
        return Integer.parseInt(s);
    } catch (NumberFormatException e) {
        System.err.println("Invalid number: " + s);
        return 0;
    }
}

// Try-with-resources (JDBC, files)
try (Connection conn = DriverManager.getConnection(url)) {
    // use conn
}  // conn.close() called automatically
```

---

**Exercise:**  
Write a method that divides two ints and returns double. Handle division by zero gracefully.

---

**Quiz:**
- Q: finally runs when? | Always (unless exit)* | Only on exception | Only on success
- Q: try-with-resources? | Auto-closes Closeable* | Prevents exceptions | Retries on failure
- Q: RuntimeException is? | Unchecked* | Checked | Neither
- Q: throws declares? | Method may throw* | Method catches | Method ignores

---

**Resources (optional):**
- https://docs.oracle.com/javase/tutorial/essential/exceptions/

---

**End of Week 1 — Java Full Stack World-Class Curriculum**

*Next: Week 2 — JDBC, HTTP/REST, Spring Boot Intro*
