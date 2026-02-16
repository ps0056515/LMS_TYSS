# Day 1: Java Full Stack - Microservices Patterns

## Lesson: Service Discovery, API Gateway, and Resilience

**Duration:** 60 min
**Difficulty:** advanced

---

**Description:**
Microservices require patterns for discovery, routing, and failure handling. Master service discovery with Eureka or Consul, centralize routing with API Gateway (Spring Cloud Gateway), and implement resilience patterns: circuit breaker, retry, fallback, and bulkhead.

---

**Key points:**
- Register services with Eureka; clients discover instances by name
- Use API Gateway for single entry point, routing, and cross-cutting concerns
- Implement circuit breaker (Resilience4j) to fail fast and avoid cascading failures
- Apply retry with backoff for transient failures
- Understand bulkhead pattern to limit resource exhaustion

---

**Summary:**
Service discovery eliminates hardcoded URLs. API Gateway handles routing, auth, rate limiting. Circuit breaker prevents calling failing services. Retry handles temporary blips. Design for failure—networks and services will fail.

---

**Pitfalls to avoid:**
- Not setting timeouts—calls can hang indefinitely
- Ignoring circuit breaker state in monitoring
- Tight coupling between services via shared databases
- Single points of failure in the gateway

---

**Code example:**
```java
@Service
public class OrderService {
  private final WebClient webClient;
  private final CircuitBreaker circuitBreaker;

  public OrderService(WebClient.Builder builder, CircuitBreakerRegistry registry) {
    this.circuitBreaker = registry.circuitBreaker("orderService");
    this.webClient = builder.baseUrl("http://inventory-service").build();
  }

  public Mono<InventoryResponse> checkInventory(String sku) {
    return circuitBreaker.run(
        webClient.get().uri("/api/inventory/{sku}", sku).retrieve().bodyToMono(InventoryResponse.class),
        throwable -> Mono.just(InventoryResponse.outOfStock()));
  }
}
```

---

**Exercise:**
Create two Spring Boot microservices: Catalog and Cart. Register both with Eureka. Use Spring Cloud Gateway to route `/api/catalog/**` and `/api/cart/**`. Add a circuit breaker when Cart calls Catalog.

---

**Quiz:**
- Q: What does service discovery provide? | Dynamic lookup of service instances by name* | Encryption | Caching
- Q: Circuit breaker opens when what happens? | Too many failures in a time window* | First failure | Manual trigger only
- Q: What is the purpose of an API Gateway? | Single entry point, routing, cross-cutting concerns* | Database gateway | Message queue
- Q: Retry with exponential backoff helps with what? | Transient network or service failures* | Permanent failures | Slow clients
- Q: Bulkhead pattern limits what? | Concurrent calls or threads per dependency* | Memory usage | Database connections only
- Q: Eureka is used for what? | Service discovery and registration* | API Gateway | Message broker
- Q: Fallback in circuit breaker returns what? | Default or cached value when dependency fails* | Error to client | Retry
- Q: Why avoid shared databases in microservices? | Creates tight coupling and breaks independence* | Cost | Complexity

---

**Resources:**
- https://spring.io/projects/spring-cloud
- https://resilience4j.readme.io/
- https://microservices.io/patterns/
