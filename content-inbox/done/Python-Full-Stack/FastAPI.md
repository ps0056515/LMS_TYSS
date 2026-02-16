# Day 3: Python Full Stack - FastAPI

## Lesson: FastAPI for Modern APIs

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Build high-performance async APIs with FastAPI: type hints, Pydantic models, automatic OpenAPI docs, and dependency injection.

---

**Key points:**
- Define routes with path and query parameters (type-annotated)
- Use Pydantic for request/response validation
- Write async endpoints for I/O-bound operations
- Use dependency injection for shared logic
- Expose automatic OpenAPI docs at /docs

---

**Summary:**  
FastAPI: async-native, type-safe, auto-docs. Ideal for APIs and microservices.

---

**Pitfalls to avoid:**
- Mixing sync and async without understanding event loop
- Skipping response models—they improve docs and validation
- Not using dependency injection for DB sessions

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
