/**
 * Java Full Stack Advanced — JDBC, Spring Framework, Spring JDBC, Hibernate, Spring Boot, Microservices
 * Skill path: Java Full Stack
 * Prerequisite: Complete days 1–15 (Java fundamentals through Spring Security basics)
 */
const javaFullStackAdvancedCurriculum = [
  {
    day: 16,
    week: 4,
    title: 'JDBC & Spring JDBC',
    skillPath: 'Java Full Stack',
    technology: 'Java - JDBC',
    moduleOverview: 'Go beyond raw JDBC. Use Spring JDBC (JdbcTemplate) to eliminate boilerplate—no manual connection handling or try-with-resources for every query. Focus on SQL and business logic instead.',
    lessons: [
      {
        id: '16-1',
        title: 'JDBC Deep Dive',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your Spring Boot app hits the database on every request. Opening a new connection each time is slow and can exhaust the pool. You need DataSource and HikariCP—production-grade connection management.',
        description: 'Connection pooling, DataSource, and best practices',
        descriptionLong: 'Production apps use DataSource and connection pools (HikariCP) instead of DriverManager. Learn DataSource configuration, connection pooling benefits, and when to use PreparedStatement vs CallableStatement.',
        summary: 'Use DataSource and HikariCP for production. Connection pooling reuses connections. PreparedStatement for parameterized queries; batch updates for bulk ops.',
        exercise: 'Configure HikariCP in a Spring Boot app. Run 10 queries and verify from logs that connections are reused from the pool.',
        keyPoints: [
          'DataSource vs DriverManager for connection management',
          'Connection pooling with HikariCP',
          'PreparedStatement for parameterized queries',
          'Batch updates for bulk operations'
        ],
        codeExample: `// HikariCP DataSource (used by Spring Boot by default)
HikariConfig config = new HikariConfig();
config.setJdbcUrl("jdbc:mysql://localhost:3306/app");
config.setUsername("user");
config.setPassword("pass");
HikariDataSource ds = new HikariDataSource(config);
Connection conn = ds.getConnection();`,
        whiteboardDiagram: `CONNECTION POOL (HikariCP)
─────────────────────────────────────────────

  Your App              Pool              Database
  ┌─────────┐       ┌──────────┐       ┌──────────┐
  │ Request │──get──►│ Connection│──────►│  MySQL   │
  │         │◄──ret─ │ [conn 1] │       │  :3306   │
  │         │       │ [conn 2] │       └──────────┘
  │         │       │ [conn 3] │
  └─────────┘       └──────────┘
  Reuse connections instead of creating new each time`,
        resources: [
          { title: 'JDBC Basics', url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/' },
          { title: 'HikariCP', url: 'https://github.com/brettwooldridge/HikariCP' }
        ],
        quiz: [
          { q: 'Connection pooling helps with?', options: ['Faster queries', 'Reusing connections', 'Encryption', 'Logging'], correct: 1 },
          { q: 'DataSource is preferred over DriverManager for?', options: ['Simplicity', 'Production connection management', 'Learning', 'Debugging'], correct: 1 }
        ]
      },
      {
        id: '16-2',
        title: 'Spring JDBC & JdbcTemplate',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Raw JDBC forces you to write try-with-resources, ResultSet loops, and null checks for every query. JdbcTemplate lets you focus on SQL and mapping—Spring handles connections and cleanup.',
        description: 'Use JdbcTemplate to reduce JDBC boilerplate',
        descriptionLong: 'Spring JDBC provides JdbcTemplate: no manual Connection, Statement, or ResultSet handling. You write SQL and row mappers. Spring manages resources and exceptions.',
        summary: 'JdbcTemplate eliminates JDBC boilerplate. Use query(), queryForObject(), update(). RowMapper maps ResultSet rows to objects. No try-with-resources needed.',
        exercise: 'Create a ProductRepository with JdbcTemplate. Implement findAll() and findById() using a RowMapper.',
        keyPoints: [
          'JdbcTemplate.query(), queryForObject(), update()',
          'RowMapper for ResultSet → object mapping',
          'NamedParameterJdbcTemplate for named parameters',
          'No try-with-resources—Spring handles it'
        ],
        codeExample: `@Repository
public class ProductRepository {
  private final JdbcTemplate jdbc;
  public ProductRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }

  public List<Product> findAll() {
    return jdbc.query("SELECT * FROM products",
      (rs, rowNum) -> new Product(rs.getInt("id"), rs.getString("name")));
  }
}`,
        whiteboardDiagram: `SPRING JDBC (JdbcTemplate) FLOW
─────────────────────────────────────────────

  Your Code                JdbcTemplate           JDBC
  ┌─────────────┐         ┌─────────────┐      ┌─────────┐
  │ jdbc.query( │────────►│ Get conn    │─────►│ Execute │
  │  sql,       │         │ Execute SQL │      │ Fetch   │
  │  rowMapper) │◄────────│ Map rows    │◄─────│ Close   │
  └─────────────┘         └─────────────┘      └─────────┘
  No try-with-resources — Spring manages it all`,
        resources: [
          { title: 'Spring JDBC', url: 'https://docs.spring.io/spring-framework/reference/data-access/jdbc.html' },
          { title: 'Baeldung Spring JDBC', url: 'https://www.baeldung.com/spring-jdbc-jdbctemplate' }
        ],
        quiz: [
          { q: 'JdbcTemplate eliminates?', options: ['SQL', 'Connection/Statement boilerplate', 'Dependencies', 'Tests'], correct: 1 },
          { q: 'RowMapper converts?', options: ['SQL to Java', 'ResultSet row to object', 'Bean to SQL', 'JSON to table'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 17,
    week: 4,
    title: 'Spring Framework Core',
    skillPath: 'Java Full Stack',
    technology: 'Java - Spring',
    moduleOverview: 'Understand Spring’s core: Inversion of Control (IoC), Dependency Injection (DI), and the ApplicationContext. This is the foundation for Spring Boot and all Spring projects.',
    lessons: [
      {
        id: '17-1',
        title: 'IoC Container & ApplicationContext',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your Service needs a Repository, which needs a DataSource. Instead of wiring everything yourself with new, Spring creates and injects dependencies. The IoC container is the heart of Spring.',
        description: 'Inversion of Control and the Spring container',
        descriptionLong: 'Spring’s IoC container creates and wires beans. You declare dependencies; Spring injects them. ApplicationContext is the central registry for beans.',
        summary: 'Spring IoC creates and injects beans. ApplicationContext is the central registry; you declare dependencies and Spring wires them.',
        exercise: 'Create a @Service and @Repository pair. Inject the repository into the service via constructor. Run the app and verify the bean is wired.',
        codeExample: `@Service
public class OrderService {
  private final ProductRepository productRepo;
  public OrderService(ProductRepository productRepo) { this.productRepo = productRepo; }
  public List<Product> findAll() { return productRepo.findAll(); }
}

@Repository
public class ProductRepository {
  public List<Product> findAll() { return List.of(); }
}`,
        keyPoints: [
          'IoC: framework controls object creation and wiring',
          'ApplicationContext vs BeanFactory',
          'Bean lifecycle: init, use, destroy',
          'Component scanning and auto-wiring'
        ],
        whiteboardDiagram: `SPRING IoC CONTAINER
─────────────────────────────────────────────

  You declare:              Container wires:
  @Service                   ┌─────────────────────┐
  class A { }                │  Bean A ────────────┼──► injects B
                             │  Bean B ────────────┼──► injects C
  @Repository                │  Bean C             │
  class B { }                └─────────────────────┘
  You don't new() — Spring creates and injects`,
        resources: [
          { title: 'Spring IoC', url: 'https://docs.spring.io/spring-framework/reference/core/beans/introduction.html' }
        ],
        quiz: [
          { q: 'IoC means?', options: ['Framework creates and injects dependencies', 'You create all objects', 'No dependencies', 'Static only'], correct: 0 }
        ]
      },
      {
        id: '17-2',
        title: 'Dependency Injection Patterns',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Constructor vs field injection',
        descriptionLong: 'Prefer constructor injection for required dependencies—it makes dependencies explicit and supports immutability. Use setter or field injection only for optional dependencies.',
        summary: 'Constructor injection is preferred for required deps. @Autowired and @Qualifier handle multiple beans. Optional deps use @Autowired(required=false).',
        exercise: 'Refactor a class that uses @Autowired on a field to use constructor injection instead. Add a unit test that mocks the dependency.',
        codeExample: `// Preferred: constructor injection
@Service
public class PaymentService {
  private final PaymentGateway gateway;
  public PaymentService(PaymentGateway gateway) { this.gateway = gateway; }
}

// Optional dep: @Autowired(required=false)
@Autowired(required = false)
private OptionalLogger logger;`,
        keyPoints: [
          'Constructor injection (preferred)',
          '@Autowired and @Qualifier',
          'Optional dependencies with @Autowired(required=false)',
          'Testing benefits of constructor injection'
        ],
        whiteboardDiagram: `CONSTRUCTOR vs FIELD INJECTION
─────────────────────────────────────────────

  Constructor (preferred)      Field injection
  ┌─────────────────────┐     ┌─────────────────────┐
  │ public A(B b) {     │     │ @Autowired          │
  │   this.b = b;       │     │ private B b;        │
  │ }                   │     │ // hidden dep       │
  │ Explicit, testable  │     │ Hard to test/mock   │
  └─────────────────────┘     └─────────────────────┘`,
        resources: [
          { title: 'Constructor Injection', url: 'https://spring.io/guides/gs/constructor-injection/' }
        ],
        quiz: [
          { q: 'Constructor injection is preferred because?', options: ['Faster', 'Explicit deps, testable', 'Less code', 'Required by Spring'], correct: 1 },
          { q: '@Qualifier is used when?', options: ['No beans', 'Multiple beans of same type', 'Optional dep', 'Singleton'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 18,
    week: 4,
    title: 'Hibernate & JPA',
    skillPath: 'Java Full Stack',
    technology: 'Java - Hibernate',
    moduleOverview: 'JPA is the spec; Hibernate is the implementation. Map Java entities to database tables, use relationships (OneToMany, ManyToOne), and understand lazy loading vs eager fetching.',
    lessons: [
      {
        id: '18-1',
        title: 'JPA Entities & Hibernate',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Entity mapping and ORM concepts',
        descriptionLong: 'An entity is a Java class mapped to a table. Use @Entity, @Table, @Column. Hibernate generates SQL; you work with objects.',
        summary: 'JPA entities map classes to tables. @Entity, @Table, @Column, @Id. Hibernate is the implementation; JPA is the spec.',
        exercise: 'Create a Product entity with id, name, price. Run the app and verify Hibernate creates the table.',
        keyPoints: [
          '@Entity, @Table, @Column, @Id',
          'GenerationType for auto IDs',
          'JPA vs Hibernate (spec vs implementation)',
          'SessionFactory and EntityManager'
        ],
        codeExample: `@Entity
@Table(name = "products")
public class Product {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @Column(nullable = false)
  private String name;
  private BigDecimal price;
  // getters/setters
}`,
        whiteboardDiagram: `JPA ENTITY → TABLE MAPPING
─────────────────────────────────────────────

  Java Class (Product)        Database Table (products)
  ┌──────────────────┐       ┌──────────────────┐
  │ @Entity          │       │ id   | name  | price│
  │ id: Long         │──────►│ 1    | Widget| 999 │
  │ name: String     │       │ 2    | Gadget| 499 │
  │ price: BigDecimal│       └──────────────────┘
  └──────────────────┘
  Hibernate generates SQL — you work with objects`,
        resources: [
          { title: 'Hibernate ORM', url: 'https://hibernate.org/orm/' },
          { title: 'JPA Tutorial', url: 'https://www.baeldung.com/jpa-hibernate-guide' },
          { title: 'JetBrains Hibernate Guide', url: 'https://www.jetbrains.com/guide/java/tutorials/marco-codes-hibernate-jpa/hibernate-jpa-spring-boot/' }
        ],
        quiz: [
          { q: 'JPA is?', options: ['Implementation', 'Specification', 'Database', 'Framework'], correct: 1 },
          { q: 'Hibernate implements?', options: ['JDBC', 'JPA', 'Spring', 'SQL'], correct: 1 }
        ]
      },
      {
        id: '18-2',
        title: 'Relationships & Lazy Loading',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'OneToMany, ManyToOne, and fetch strategies',
        descriptionLong: 'Model relationships with @OneToMany, @ManyToOne, @ManyToMany. Lazy loading defers loading until access; eager loads immediately. Choose based on usage patterns.',
        keyPoints: [
          '@OneToMany, @ManyToOne, @ManyToMany',
          'Lazy vs Eager fetch',
          'Cascading and orphan removal',
          'N+1 query problem and solutions'
        ],
        summary: 'Model relationships with @OneToMany, @ManyToOne. Lazy defers loading; eager loads immediately. Beware N+1 when lazy-loading collections.',
        exercise: 'Create Order and OrderItem entities with OneToMany/ManyToOne. Toggle LAZY vs EAGER and observe queries with logging enabled.',
        codeExample: `@Entity
public class Order {
  @OneToMany(mappedBy = "order", fetch = FetchType.LAZY)
  private List<OrderItem> items;
}

@Entity
public class OrderItem {
  @ManyToOne(fetch = FetchType.LAZY)
  private Order order;
}`,
        whiteboardDiagram: `LAZY vs EAGER FETCH
─────────────────────────────────────────────

  Order ──@OneToMany──► OrderItems

  LAZY:  load Order only
         → access order.getItems() triggers extra query (N+1 risk)

  EAGER: load Order + OrderItems in one query
         → always loads items even if unused`,
        resources: [
          { title: 'JPA Relationships', url: 'https://www.baeldung.com/jpa-entities' }
        ],
        quiz: [
          { q: 'LAZY fetch means?', options: ['Load immediately', 'Load when accessed', 'Never load', 'Load in batch'], correct: 1 },
          { q: 'N+1 problem occurs when?', options: ['Eager loading', 'Accessing lazy collection in loop', 'Single query', 'No relations'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 19,
    week: 5,
    title: 'Spring Boot Production',
    skillPath: 'Java Full Stack',
    technology: 'Java - Spring Boot',
    moduleOverview: 'Make Spring Boot apps production-ready: profiles, external config, health checks, metrics, and deployment considerations.',
    lessons: [
      {
        id: '19-1',
        title: 'Profiles & External Configuration',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Different config for dev, test, prod',
        descriptionLong: 'Use Spring profiles (dev, prod) to switch config. application-{profile}.properties, environment variables, and external config files.',
        keyPoints: [
          'spring.profiles.active',
          'Profile-specific properties',
          'Environment variables and 12-factor config',
          'ConfigServer for central config (optional)'
        ],
        codeExample: `# application-dev.properties
spring.datasource.url=jdbc:h2:mem:devdb
spring.jpa.hibernate.ddl-auto=create-drop

# application-prod.properties (use env vars in prod)
# spring.datasource.url=\${DB_URL}`,
        summary: 'Use spring.profiles.active and profile-specific properties. Environment variables support 12-factor config. ConfigServer centralizes config.',
        exercise: 'Add dev and prod profiles. In dev use H2; in prod use env vars for DB URL. Run with -Dspring.profiles.active=prod.',
        quiz: [
          { q: 'spring.profiles.active selects?', options: ['Database', 'Profile-specific config', 'Dependencies', 'Port'], correct: 1 },
          { q: '12-factor config favors?', options: ['Hardcoded values', 'Environment variables', 'File-based only', 'Secrets in code'], correct: 1 }
        ],
        whiteboardDiagram: `SPRING PROFILES
─────────────────────────────────────────────

  application.properties      application-dev.properties
  application-prod.properties
         │
         ▼
  spring.profiles.active=dev|prod
  Different DB URLs, logging, feature flags per environment`,
        resources: [
          { title: 'Externalized Config', url: 'https://docs.spring.io/spring-boot/reference/features/external-config.html' }
        ]
      },
      {
        id: '19-2',
        title: 'Actuator & Health Checks',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Production monitoring with Spring Boot Actuator',
        descriptionLong: 'Actuator exposes /actuator/health, /actuator/metrics, and more. Use for Kubernetes liveness/readiness probes and observability.',
        keyPoints: [
          'spring-boot-starter-actuator',
          '/actuator/health, /actuator/info',
          'Securing actuator endpoints',
          'Custom health indicators'
        ],
        codeExample: `# build.gradle
implementation 'org.springframework.boot:spring-boot-starter-actuator'

# application.properties
management.endpoints.web.exposure.include=health,info
management.endpoint.health.show-details=when-authorized`,
        summary: 'Actuator exposes /health, /metrics, /info. Use for K8s liveness/readiness. Secure endpoints in production.',
        exercise: 'Add actuator to a Spring Boot app. Enable /health and /info. Call /actuator/health and verify UP.',
        quiz: [
          { q: '/actuator/health returns?', options: ['Metrics', 'UP/DOWN status', 'Logs', 'Config'], correct: 1 },
          { q: 'Kubernetes uses /health for?', options: ['Logging', 'Liveness/readiness probes', 'Scaling', 'Networking'], correct: 1 }
        ],
        whiteboardDiagram: `ACTUATOR ENDPOINTS
─────────────────────────────────────────────

  Your App                    /actuator
  ┌────────────────┐         ┌─────────────────┐
  │ Spring Boot    │────────►│ /health  (up?)   │
  │ + Actuator     │         │ /metrics (CPU…)  │
  └────────────────┘         │ /info (version) │
                              └─────────────────┘
  Kubernetes uses /health for liveness/readiness probes`,
        resources: [
          { title: 'Spring Boot Actuator', url: 'https://docs.spring.io/spring-boot/reference/actuator.html' }
        ]
      }
    ]
  },
  {
    day: 20,
    week: 5,
    title: 'Microservices Architecture',
    skillPath: 'Java Full Stack',
    technology: 'Java - Microservices',
    moduleOverview: 'Understand microservices: small, autonomous services, API design, service discovery, API gateways, and distributed system challenges.',
    lessons: [
      {
        id: '20-1',
        title: 'Microservices Concepts',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'What are microservices and when to use them',
        descriptionLong: 'Microservices break a monolith into small, deployable services. Each service owns its data, communicates via APIs, and can be scaled independently.',
        summary: 'Microservices: small services, own data each, API communication. Tradeoffs vs monolith.',
        exercise: 'Sketch a monolith and a microservices version of an e‑commerce system. List 3 services and their responsibilities.',
        codeExample: `// Service A calls Service B (conceptual)
@RestController
public class OrderController {
  private final RestTemplate rest;
  public OrderController(RestTemplate rest) { this.rest = rest; }
  @GetMapping("/order/{id}")
  Order getOrder(@PathVariable Long id) {
    Product p = rest.getForObject("http://product-svc/products/" + id, Product.class);
    return orderService.build(id, p);
  }
}`,
        keyPoints: [
          'Monolith vs microservices tradeoffs',
          'Single responsibility per service',
          'Database per service',
          'When microservices help (and when they don\'t)'
        ],
        whiteboardDiagram: `MONOLITH vs MICROSERVICES
─────────────────────────────────────────────

  MONOLITH                    MICROSERVICES
  ┌─────────────────┐        ┌─────┐ ┌─────┐ ┌─────┐
  │  One deployable  │        │ A   │ │ B   │ │ C   │
  │  ├─ users       │        │ db  │ │ db  │ │ db  │
  │  ├─ orders      │   vs    └──┬──┘ └──┬──┘ └──┬──┘
  │  └─ products    │           │  API  │  API  │
  │  [one DB]       │           └──────┴──────┘
  └─────────────────┘        Each service: own deploy, scale, tech`,
        resources: [
          { title: 'Martin Fowler Microservices', url: 'https://martinfowler.com/articles/microservices.html' }
        ],
        quiz: [
          { q: 'Microservices favor?', options: ['Single deployable unit', 'Small autonomous services', 'Shared database', 'Tight coupling'], correct: 1 }
        ]
      },
      {
        id: '20-2',
        title: 'API Gateway & Service Discovery',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Routing, load balancing, and service registry',
        descriptionLong: 'API Gateway is the single entry point: routing, auth, rate limiting. Service discovery (Eureka, Consul) lets services find each other dynamically.',
        keyPoints: [
          'API Gateway: routing, auth, aggregation',
          'Service discovery and registration',
          'Load balancing and resilience',
          'Spring Cloud Gateway and Eureka'
        ],
        codeExample: `# Eureka client registration
eureka.client.service-url.defaultZone=http://localhost:8761/eureka/
eureka.instance.prefer-ip-address=true

# API Gateway routes (application.yml)
spring.cloud.gateway.routes:
  - id: order-service
    uri: lb://order-service
    predicates: [Path=/api/orders/**]`,
        summary: 'API Gateway routes, authenticates, and rate-limits. Service discovery (Eureka) lets services find each other by name.',
        exercise: 'Sketch an architecture with API Gateway in front of two services. Show how Gateway calls Eureka to resolve service URLs.',
        quiz: [
          { q: 'API Gateway provides?', options: ['Database', 'Single entry point, routing, auth', 'Storage', 'CI/CD'], correct: 1 },
          { q: 'Eureka is used for?', options: ['Config', 'Service discovery', 'Caching', 'Logging'], correct: 1 }
        ],
        whiteboardDiagram: `API GATEWAY + SERVICE DISCOVERY
─────────────────────────────────────────────

  Client ──► API Gateway ──► Eureka (registry)
              │                 │
              │  "where is      │  Service A @ :8081
              │   order-svc?"   │  Service B @ :8082
              │◄────────────────┘
              │
              └──► route to correct service`,
        resources: [
          { title: 'Spring Cloud', url: 'https://spring.io/projects/spring-cloud' },
          { title: 'API Gateway Pattern', url: 'https://microservices.io/patterns/apigateway.html' }
        ]
      }
    ]
  },
  {
    day: 21,
    week: 5,
    title: 'Microservices with Spring Cloud',
    skillPath: 'Java Full Stack',
    technology: 'Java - Spring Cloud',
    moduleOverview: 'Optional intro to Spring Cloud: Config Server, Eureka, and inter-service communication. Hands-on setup for a minimal microservices landscape.',
    lessons: [
      {
        id: '21-1',
        title: 'Spring Cloud Config & Eureka',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Centralized config and service registry',
        descriptionLong: 'Config Server centralizes configuration. Eureka is a service registry—services register and discover each other by name.',
        summary: 'Config Server centralizes properties. Eureka is the service registry. Services find each other by name; RestTemplate/WebClient make calls.',
        exercise: 'Create a minimal Config Server and Eureka Server. Register one microservice with Eureka and have another discover and call it.',
        keyPoints: [
          'Spring Cloud Config Server',
          'Eureka Server and Eureka Client',
          'Service-to-service calls with RestTemplate/WebClient',
          'Resilience with Resilience4j (optional)'
        ],
        codeExample: `// Eureka client
@SpringBootApplication
@EnableDiscoveryClient
public class OrderServiceApp { }

// Call another service
@Bean
public RestTemplate restTemplate(RestTemplateBuilder b) {
  return b.build();
}
// Inject and use: rest.getForObject("http://product-service/products/1", Product.class)`,
        quiz: [
          { q: 'Config Server provides?', options: ['Database', 'Centralized configuration', 'Load balancing', 'Auth'], correct: 1 },
          { q: 'Eureka clients use registry to?', options: ['Store config', 'Discover service URLs', 'Cache data', 'Send logs'], correct: 1 }
        ],
        whiteboardDiagram: `SPRING CLOUD LANDSCAPE
─────────────────────────────────────────────

  [Config Server]     [Eureka Server]
        │                    │
  ┌─────┴─────┐        ┌─────┴─────┐
  │ Service A │◄──────►│ Service B │
  └───────────┘        └───────────┘
  Config: central properties
  Eureka: services find each other by name`,
        resources: [
          { title: 'Spring Cloud Config', url: 'https://spring.io/projects/spring-cloud-config' },
          { title: 'Eureka', url: 'https://github.com/Netflix/eureka' }
        ]
      }
    ]
  }
];

module.exports = { javaFullStackAdvancedCurriculum };
