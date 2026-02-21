# Day 3: Python Full Stack - FastAPI

## Lesson: FastAPI for Modern APIs

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Scenario:**  
You need a REST API for a microservice: user auth, product catalog, or order processing. It must be fast, support async I/O, validate input automatically, and generate OpenAPI docs for frontend and mobile teams. FastAPI delivers all of this with minimal boilerplate and built-in type safety.

---

**Description:**  
FastAPI is a modern Python web framework built on Starlette and Pydantic. It's async-native—you can define async def endpoints and await database calls or HTTP requests without blocking. Automatic request/response validation comes from type hints and Pydantic models; invalid payloads return 422 with clear error messages.

Dependency injection is built in: define a function (e.g., get_db()) and declare it as a dependency; FastAPI injects it into route handlers. OpenAPI docs at /docs and ReDoc at /redoc are generated automatically from your code. No extra configuration needed.

---

**Key points:**
- Define routes with path and query parameters (type-annotated). FastAPI validates and converts types; invalid input returns 422.
- Use Pydantic for request/response validation. Define models with Field() for constraints; FastAPI serializes/deserializes automatically.
- Write async endpoints for I/O-bound operations. await database calls, external APIs—the event loop handles concurrency.
- Use dependency injection for shared logic: DB sessions, auth, config. Declare Depends(get_db) in the route signature.
- Expose automatic OpenAPI docs at /docs. Add descriptions and examples in the model and route decorators for better docs.

---

**Summary:**  
FastAPI is async-native, type-safe, and generates OpenAPI automatically. Use Pydantic for validation, Depends for injection, and async def for I/O. Ideal for APIs and microservices.

---

**Industry context:**  
Used by Microsoft, Uber, and startups. Netflix uses it internally. Async support, performance, and developer experience make it a top choice for new Python APIs.

---

**Pitfalls to avoid:**
- Mixing sync and async without understanding the event loop—sync code in an async app blocks everything. Use async libs (httpx, asyncpg) or run sync in a thread pool.
- Skipping response models—they improve docs and validation. Without them, Pydantic can't validate or document the response.
- Not using dependency injection for DB sessions—leads to connection leaks or inconsistent session handling.

---

**Progressive levels:**
- Level 1: Create GET and POST endpoints with Pydantic models. Check /docs.
- Level 2: Add async DB access, dependency injection for the session.
- Level 3: Error handling, pagination, and OpenAPI metadata.

---

**Code example:**
```python
from fastapi import FastAPI, Depends
from pydantic import BaseModel

app = FastAPI()
class Product(BaseModel):
    name: str
    price: float

@app.get("/products/{id}")
async def get_product(id: int):
    return await db.get_product(id)

@app.post("/products")
async def create(product: Product):
    return await db.create_product(product)
```

---

**Exercise:**  
Create a FastAPI app with GET and POST for a resource. Check /docs for auto-generated API documentation.

---

**Resources (optional):**
- https://fastapi.tiangolo.com/
- https://fastapi.tiangolo.com/tutorial/
