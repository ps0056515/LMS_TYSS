/**
 * Java cheat sheets — comprehensive reference.
 * Topics: Basics, OOP, Collections, Streams, Exceptions, JDBC, Spring, JPA, REST, Microservices.
 */
export default [
  {
    id: 'java-basics',
    title: 'Java Basics',
    topic: 'Java',
    content: `# Java Basics

## Primitive Types
| Type | Size | Range |
|------|------|-------|
| byte | 8-bit | -128 to 127 |
| short | 16-bit | -32,768 to 32,767 |
| int | 32-bit | ±2.1B |
| long | 64-bit | ±9.2e18 |
| float | 32-bit | IEEE 754 |
| double | 64-bit | IEEE 754 |
| char | 16-bit | Unicode |
| boolean | 1-bit | true/false |

\`\`\`java
int x = 42;
double d = 3.14;
long big = 1_000_000L;
float f = 1.5f;
\`\`\`

## Variables & Modifiers
\`\`\`java
final int MAX = 100;           // constant
static int shared = 0;         // class-level
volatile boolean flag;         // visible across threads
transient String temp;         // not serialized
\`\`\`

## Strings
\`\`\`java
String s = "hello";
s.length(); s.charAt(0); s.substring(1,3);
s.equals(other);               // content comparison (NOT ==)
s.toUpperCase(); s.toLowerCase(); s.trim();
s.contains("hel"); s.startsWith("h"); s.endsWith("o");
s.split(","); s.replace("a","b");
String.format("%s: %d", name, n);
\`\`\`

## StringBuilder (mutable, efficient)
\`\`\`java
StringBuilder sb = new StringBuilder();
sb.append("a").append(123);
sb.insert(0, "x");
sb.delete(0,1);
sb.reverse();
String result = sb.toString();
\`\`\`

## Conditionals & Loops
\`\`\`java
if (cond) { } else if (cond) { } else { }

switch (x) {
  case 1: break;
  case 2, 3: break;   // Java 14+
  default: break;
}

for (int i = 0; i < n; i++) { }
for (String item : list) { }
while (cond) { }
do { } while (cond);
\`\`\`

## Methods
\`\`\`java
public int add(int a, int b) { return a + b; }
void noReturn() { }
static int shared() { return 0; }
varargs(int... nums) { }       // variable args
\`\`\`

## Arrays
\`\`\`java
int[] arr = new int[10];
int[] arr2 = {1, 2, 3};
arr.length;  // NOT arr.length()
Arrays.sort(arr);
Arrays.copyOf(arr, n);
Arrays.asList("a","b");        // fixed-size list
\`\`\`
`
  },
  {
    id: 'java-oop',
    title: 'Java OOP',
    topic: 'Java',
    content: `# Java OOP

## Classes & Objects
\`\`\`java
public class Person {
  private String name;         // encapsulation
  public Person(String name) { this.name = name; }
  public String getName() { return name; }
  public void setName(String n) { name = n; }
}
Person p = new Person("Alice");
\`\`\`

## Inheritance & super
\`\`\`java
public class Employee extends Person {
  private double salary;
  public Employee(String n, double s) {
    super(n);                  // must be first in ctor
    salary = s;
  }
  @Override
  public String toString() { return super.toString() + " " + salary; }
}
\`\`\`

## Interface (Java 8+)
\`\`\`java
interface Drawable {
  void draw();
  default void describe() { System.out.println("Drawable"); }  // default method
  static void info() { }   // static in interface
}
class Circle implements Drawable {
  @Override
  public void draw() { }
}
\`\`\`

## Abstract Class
\`\`\`java
abstract class Shape {
  abstract double area();
  void print() { System.out.println(area()); }
}
\`\`\`

## Encapsulation, Polymorphism
- **Encapsulation**: private fields, public getters/setters
- **Polymorphism**: same interface, different implementations (override)
- **Composition over inheritance**: prefer \`has-a\` over \`is-a\`
`
  },
  {
    id: 'java-generics',
    title: 'Java Generics',
    topic: 'Java',
    content: `# Java Generics

## Generic Class
\`\`\`java
public class Box<T> {
  private T value;
  public void set(T v) { value = v; }
  public T get() { return value; }
}
Box<String> box = new Box<>();
\`\`\`

## Bounded Type
\`\`\`java
public <T extends Number> T max(T a, T b) { }
public class SortedList<T extends Comparable<T>> { }
\`\`\`

## Wildcards
\`\`\`java
List<?> list;                  // unknown
List<? extends Number> in;     // producer (read)
List<? super Integer> out;     // consumer (write)
\`\`\`

## Generic Methods
\`\`\`java
public static <T> T first(List<T> list) {
  return list.isEmpty() ? null : list.get(0);
}
\`\`\`

## Type Erasure
- Generics removed at compile time; runtime sees raw types
- Cannot: \`new T()\`, \`T instanceof\`, \`new T[]\`
`
  },
  {
    id: 'java-collections',
    title: 'Java Collections',
    topic: 'Java',
    content: `# Java Collections Framework

## List Implementations
| Implementation | Order | Random Access | Duplicates |
|----------------|-------|---------------|------------|
| ArrayList | yes | O(1) | yes |
| LinkedList | yes | O(n) | yes |
| Vector | yes | O(1) | yes (thread-safe) |

\`\`\`java
List<String> list = new ArrayList<>();
list.add("a"); list.add(0, "x");
list.get(0); list.set(0, "y");
list.size(); list.isEmpty();
list.remove(0); list.remove("a");
list.contains("a"); list.indexOf("a");
list.subList(0, 2);
\`\`\`

## Set (no duplicates)
\`\`\`java
Set<String> set = new HashSet<>();      // O(1) avg
Set<String> tree = new TreeSet<>();    // sorted, O(log n)
set.add("x"); set.contains("x"); set.remove("x");
\`\`\`

## Map
\`\`\`java
Map<String, Integer> map = new HashMap<>();
map.put("a", 1); map.get("a");
map.getOrDefault("x", 0);
map.containsKey("a"); map.containsValue(1);
map.keySet(); map.values(); map.entrySet();
map.remove("a"); map.clear();
\`\`\`

## Queue & Deque
\`\`\`java
Queue<String> q = new LinkedList<>();
q.offer("a"); q.poll(); q.peek();

Deque<String> dq = new ArrayDeque<>();
dq.addFirst("a"); dq.addLast("b");
dq.pollFirst(); dq.pollLast();
\`\`\`

## Collections Utility
\`\`\`java
Collections.sort(list);
Collections.reverse(list);
Collections.shuffle(list);
Collections.max(list);
Collections.unmodifiableList(list);
\`\`\`
`
  },
  {
    id: 'java-streams',
    title: 'Java Streams (Java 8+)',
    topic: 'Java',
    content: `# Java Streams API

## Creating Streams
\`\`\`java
list.stream()
Arrays.stream(arr)
Stream.of(1, 2, 3)
Stream.iterate(0, n -> n + 1).limit(10)
IntStream.range(0, 10)
\`\`\`

## Intermediate Operations (lazy)
\`\`\`java
.filter(x -> x > 0)
.map(x -> x * 2)
.mapToInt(String::length)
.flatMap(list -> list.stream())
.distinct()
.sorted()
.sorted(Comparator.reverseOrder())
.limit(5)
.skip(2)
.peek(System.out::println)
\`\`\`

## Terminal Operations
\`\`\`java
.collect(Collectors.toList())
.collect(Collectors.toSet())
.collect(Collectors.toMap(k -> k, v -> v))
.collect(Collectors.joining(", "))
.forEach(System.out::println)
.reduce(0, Integer::sum)
.count()
.anyMatch(x -> x > 0)
.allMatch(x -> x > 0)
.findFirst()
.findAny()
\`\`\`

## Method References
\`\`\`java
String::toUpperCase
Integer::parseInt
System.out::println
Person::getName
\`\`\`

## Optional
\`\`\`java
Optional.of(value)              // non-null
Optional.ofNullable(value)     // may be null
opt.orElse(defaultVal)
opt.orElseGet(() -> compute())
opt.orElseThrow()
opt.ifPresent(v -> use(v))
opt.map(x -> x * 2)
\`\`\`
`
  },
  {
    id: 'java-exceptions',
    title: 'Java Exceptions',
    topic: 'Java',
    content: `# Java Exceptions

## Hierarchy
- **Throwable** → Error (JVM), Exception
- **Exception** → IOException (checked), RuntimeException (unchecked)

## Try-catch-finally
\`\`\`java
try {
  riskyOp();
} catch (IOException e) {
  log(e.getMessage());
  e.printStackTrace();
} catch (Exception e) {
  // broader catch
} finally {
  cleanup();  // always runs
}
\`\`\`

## Try-with-resources (Java 7+)
\`\`\`java
try (BufferedReader r = new BufferedReader(new FileReader("f"))) {
  r.readLine();
}  // auto-close
\`\`\`

## Throwing & Declaring
\`\`\`java
void read() throws IOException { }
throw new IllegalArgumentException("msg");
throw new CustomException("detail");
\`\`\`

## Custom Exception
\`\`\`java
class CustomException extends RuntimeException {
  public CustomException(String msg) { super(msg); }
  public CustomException(String msg, Throwable cause) { super(msg, cause); }
}
\`\`\`

## Best Practices
- Catch specific, then general
- Don't swallow exceptions
- Use try-with-resources for AutoCloseable
- Prefer unchecked for programming errors
`
  },
  {
    id: 'java-jdbc-spring',
    title: 'JDBC & Spring JDBC',
    topic: 'Java',
    content: `# JDBC & Spring JDBC

## Raw JDBC
\`\`\`java
Connection conn = DriverManager.getConnection(url, user, pass);
Statement stmt = conn.createStatement();
ResultSet rs = stmt.executeQuery("SELECT * FROM t");

PreparedStatement ps = conn.prepareStatement("SELECT * FROM t WHERE id = ?");
ps.setInt(1, id);
ps.executeQuery();

conn.commit(); conn.rollback();
rs.close(); stmt.close(); conn.close();
\`\`\`

## HikariCP (default in Spring Boot)
\`\`\`properties
spring.datasource.url=jdbc:mysql://localhost:3306/app
spring.datasource.username=user
spring.datasource.password=pass
spring.datasource.hikari.maximum-pool-size=10
\`\`\`

## JdbcTemplate
\`\`\`java
@Repository
public class ProductRepo {
  private final JdbcTemplate jdbc;
  public List<Product> findAll() {
    return jdbc.query("SELECT * FROM products",
      (rs, i) -> new Product(rs.getInt("id"), rs.getString("name")));
  }
  public Product findById(int id) {
    return jdbc.queryForObject("SELECT * FROM products WHERE id = ?",
      (rs, i) -> new Product(rs.getInt("id"), rs.getString("name")), id);
  }
  public int insert(Product p) {
    return jdbc.update("INSERT INTO products (name) VALUES (?)", p.getName());
  }
}
\`\`\`

## NamedParameterJdbcTemplate
\`\`\`java
MapSqlParameterSource params = new MapSqlParameterSource()
  .addValue("name", name)
  .addValue("id", id);
jdbc.query("SELECT * FROM t WHERE id = :id", params, rowMapper);
\`\`\`
`
  },
  {
    id: 'java-spring-ioc',
    title: 'Spring IoC & Dependency Injection',
    topic: 'Java',
    content: `# Spring IoC & Dependency Injection

## Core Concepts
- **IoC**: Framework creates and wires objects; you don't \`new\` them
- **BeanFactory** vs **ApplicationContext** — latter adds events, i18n, AOP

## Stereotype Annotations
| Annotation | Use |
|------------|-----|
| @Component | Generic bean |
| @Service | Business logic layer |
| @Repository | Data access (auto exception translation) |
| @Controller | MVC controller |
| @RestController | @Controller + @ResponseBody |

## Constructor Injection (preferred)
\`\`\`java
@Service
public class OrderService {
  private final ProductRepo repo;
  public OrderService(ProductRepo repo) { this.repo = repo; }
}
\`\`\`

## Field/Setter Injection
\`\`\`java
@Autowired
private ProductRepo repo;

@Autowired
@Qualifier("primaryRepo")
private ProductRepo repo;
\`\`\`

## Configuration & Bean
\`\`\`java
@Configuration
public class AppConfig {
  @Bean
  public DataSource dataSource() {
    return new HikariDataSource();
  }
}
\`\`\`

## Scopes
| Scope | Lifecycle |
|-------|-----------|
| singleton | One per container (default) |
| prototype | New instance each request |
| request | Per HTTP request (web) |
| session | Per HTTP session (web) |
\`\`\`
`
  },
  {
    id: 'java-jpa-hibernate',
    title: 'JPA & Hibernate',
    topic: 'Java',
    content: `# JPA & Hibernate

## Entity
\`\`\`java
@Entity
@Table(name = "products", indexes = {@Index(columnList = "name")})
public class Product {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @Column(nullable = false, length = 100)
  private String name;
  @Enumerated(EnumType.STRING)
  private Status status;
}
\`\`\`

## Relationships
\`\`\`java
@OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
private List<OrderItem> items;

@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "order_id", nullable = false)
private Order order;

@ManyToMany
@JoinTable(name = "user_roles", joinColumns = @JoinColumn(name = "user_id"),
  inverseJoinColumns = @JoinColumn(name = "role_id"))
private Set<Role> roles;
\`\`\`

## Fetch Strategies
| Type | When loaded |
|------|------------|
| LAZY | On access (default for @OneToMany) |
| EAGER | With parent (default for @ManyToOne) |

## JPQL & Criteria
\`\`\`java
@Query("SELECT p FROM Product p WHERE p.name LIKE %:name%")
List<Product> search(@Param("name") String name);

@Query(value = "SELECT * FROM products", nativeQuery = true)
List<Product> raw();
\`\`\`

## Repository
\`\`\`java
public interface ProductRepo extends JpaRepository<Product, Long> {
  List<Product> findByName(String name);
  List<Product> findByPriceGreaterThan(BigDecimal price);
}
\`\`\`
`
  },
  {
    id: 'java-spring-boot',
    title: 'Spring Boot',
    topic: 'Java',
    content: `# Spring Boot

## Application
\`\`\`java
@SpringBootApplication
public class App {
  public static void main(String[] args) {
    SpringApplication.run(App.class, args);
  }
}
\`\`\`

## Profiles
\`\`\`properties
spring.profiles.active=dev
# application-dev.properties
# application-prod.properties
\`\`\`

## ConfigurationProperties
\`\`\`java
@ConfigurationProperties(prefix = "app")
public class AppConfig {
  private String name;
  private int timeout;
  // getters/setters
}
\`\`\`

## Actuator Endpoints
| Endpoint | Purpose |
|----------|---------|
| /actuator/health | UP/DOWN |
| /actuator/info | App info |
| /actuator/metrics | JVM, HTTP metrics |
| /actuator/env | Environment vars |

## Logging
\`\`\`properties
logging.level.root=INFO
logging.level.com.myapp=DEBUG
\`\`\`

## Common Starters
- spring-boot-starter-web
- spring-boot-starter-data-jpa
- spring-boot-starter-security
- spring-boot-starter-test
`
  },
  {
    id: 'java-rest-api',
    title: 'REST API (Spring MVC)',
    topic: 'Java',
    content: `# REST API (Spring MVC)

## Controller
\`\`\`java
@RestController
@RequestMapping("/api/products")
public class ProductController {
  @GetMapping
  public List<Product> list() { }

  @GetMapping("/{id}")
  public Product get(@PathVariable Long id) { }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public Product create(@RequestBody @Valid Product p) { }

  @PutMapping("/{id}")
  public Product update(@PathVariable Long id, @RequestBody Product p) { }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) { }
}
\`\`\`

## Request Parameters
\`\`\`java
@RequestParam(defaultValue = "0") int page
@RequestParam Optional<String> sort
@RequestHeader("Authorization") String auth
@CookieValue("session") String session
\`\`\`

## Validation
\`\`\`java
public class Product {
  @NotBlank
  @Size(max = 100)
  private String name;
  @Min(0) @Max(100)
  private int quantity;
}
if (bindingResult.hasErrors()) { }
\`\`\`

## HTTP Methods
| Method | Action |
|--------|--------|
| GET | Read |
| POST | Create |
| PUT | Full update |
| PATCH | Partial update |
| DELETE | Remove |
`
  },
  {
    id: 'java-microservices',
    title: 'Microservices (Spring Cloud)',
    topic: 'Java',
    content: `# Microservices (Spring Cloud)

## API Gateway
- Single entry point: routing, auth, rate limiting
- Spring Cloud Gateway (reactive), Zuul (blocking)

## Service Discovery (Eureka)
\`\`\`properties
eureka.client.service-url.defaultZone=http://localhost:8761/eureka
eureka.instance.prefer-ip-address=true
\`\`\`
\`\`\`java
@EnableEurekaClient
@SpringBootApplication
public class App { }
\`\`\`

## Config Server
- Centralized configuration
- spring-cloud-config-server

## Feign Client (Declarative REST)
\`\`\`java
@FeignClient("user-service")
public interface UserClient {
  @GetMapping("/users/{id}")
  User get(@PathVariable Long id);
}
\`\`\`

## Circuit Breaker (Resilience4j)
\`\`\`java
@CircuitBreaker(name = "userService", fallbackMethod = "fallback")
public User getUser(Long id) { }
\`\`\`

## Distributed Tracing
- Sleuth + Zipkin for request correlation
`
  },
  {
    id: 'java-multithreading',
    title: 'Java Multithreading',
    topic: 'Java',
    content: `# Java Multithreading

## Creating Threads
\`\`\`java
Thread t = new Thread(() -> System.out.println("run"));
t.start();

ExecutorService exec = Executors.newFixedThreadPool(4);
exec.submit(() -> task());
exec.shutdown();
\`\`\`

## synchronized
\`\`\`java
synchronized (lock) { critical(); }
public synchronized void method() { }
\`\`\`

## volatile
- Guarantees visibility across threads
- Not sufficient for compound actions (use Atomic* or synchronized)

## Concurrent Collections
\`\`\`java
ConcurrentHashMap
CopyOnWriteArrayList
BlockingQueue
\`\`\`

## Atomic Classes
\`\`\`java
AtomicInteger cnt = new AtomicInteger(0);
cnt.incrementAndGet();
cnt.compareAndSet(expected, newVal);
\`\`\`

## CompletableFuture
\`\`\`java
CompletableFuture.supplyAsync(() -> fetch())
  .thenApply(r -> transform(r))
  .thenAccept(System.out::println);
\`\`\`
`
  },
  {
    id: 'java-junit-mockito',
    title: 'JUnit & Mockito',
    topic: 'Java',
    content: `# JUnit & Mockito

## JUnit 5 Basics
\`\`\`java
@Test
void testAdd() {
  assertEquals(4, calculator.add(2, 2));
  assertTrue(list.contains("a"));
  assertThrows(IllegalArgumentException.class, () -> service.bad());
}
\`\`\`

## Parameterized Tests
\`\`\`java
@ParameterizedTest
@ValueSource(ints = {1, 2, 3})
void test(int n) { }
\`\`\`

## Mockito
\`\`\`java
@Mock
private ProductRepo repo;
@InjectMocks
private ProductService service;

when(repo.findById(1L)).thenReturn(Optional.of(product));
verify(repo, times(1)).save(any());
\`\`\`

## Spring Boot Test
\`\`\`java
@SpringBootTest
@AutoConfigureMockMvc
class ProductControllerTest {
  @Autowired
  private MockMvc mvc;
  mvc.perform(get("/api/products")).andExpect(status().isOk());
}
\`\`\`
`
  }
];
