# Day 2: Java Full Stack - JUnit

## Lesson: Unit Testing with JUnit 5

**Duration:** 40 min  
**Difficulty:** intermediate

---

**Description:**  
Master JUnit 5 for unit testing Java applications. Write tests with @Test, assertions, parameterized tests, and mocking with Mockito.

---

**Key points:**
- Write tests using JUnit 5 (@Test, @BeforeEach, @AfterEach)
- Use assertions: assertEquals, assertTrue, assertThrows
- Use @ParameterizedTest for data-driven tests
- Mock dependencies with Mockito (@Mock, @InjectMocks, when/verify)

---

**Summary:**  
JUnit 5 and Mockito are the standard for Java unit testing. Test behavior, not implementation; mock external dependencies.

---

**Pitfalls to avoid:**
- Testing private methods directly—test through public API
- Over-mocking—don't mock the class under test
- Ignoring edge cases and exception paths

---

**Code example:**
```java
@Test
void findById_WhenExists_ReturnsProduct() {
    when(repo.findById(1L)).thenReturn(Optional.of(new Product(1L, "Laptop", 999)));
    Product p = service.findById(1L);
    assertNotNull(p);
    assertEquals("Laptop", p.getName());
}
```

---

**Exercise:**  
Write unit tests for a service class with at least 3 test cases including one for exception handling.

---

**Resources (optional):**
- https://junit.org/junit5/docs/current/user-guide/
- https://site.mockito.org/
