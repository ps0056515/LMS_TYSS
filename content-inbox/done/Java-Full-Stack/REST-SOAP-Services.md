# Day 1: Java Full Stack - REST / SOAP Services

## Lesson: REST and SOAP Web Services

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Learn the difference between REST and SOAP, when to use each, and how to build REST APIs with Spring Boot and consume SOAP services.

---

**Key points:**
- Define REST principles (stateless, resource-based, HTTP verbs)
- Contrast REST with SOAP (XML, WSDL, WS-* standards)
- Build a REST controller with @RestController, @GetMapping, @PostMapping
- Consume a SOAP service using Spring Web Services or JAX-WS

---

**Summary:**  
REST is lightweight and JSON-based; SOAP is XML-based and suited for enterprise integration. Use REST for modern APIs; SOAP when legacy or strict contracts are required.

---

**Pitfalls to avoid:**
- Mixing REST and RPC-style endpoints in the same API
- Forgetting CORS configuration for cross-origin REST calls
- Ignoring content negotiation (Accept header) in REST

---

**Code example:**
```java
@RestController
@RequestMapping("/api/products")
public class ProductController {
    @GetMapping("/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productService.findById(id);
    }
    @PostMapping
    public Product create(@RequestBody Product p) {
        return productService.save(p);
    }
}
```

---

**Exercise:**  
Create a REST API with GET and POST endpoints for a resource of your choice. Add a client that consumes a SOAP web service.

---

**Resources (optional):**
- https://spring.io/guides/gs/rest-service/
- https://www.w3.org/TR/soap12-part1/
