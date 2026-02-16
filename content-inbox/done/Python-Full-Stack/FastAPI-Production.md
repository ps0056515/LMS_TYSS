# Day 1: Python Full Stack - FastAPI Production

## Lesson: Authentication, Validation, and Testing

**Duration:** 50 min
**Difficulty:** intermediate

---

**Description:**
FastAPI excels at building high-performance APIs. Take it to production: implement JWT authentication with OAuth2 password flow, leverage Pydantic for request validation, add structured logging, and write integration tests with TestClient and pytest.

---

**Key points:**
- Use OAuth2PasswordBearer for JWT-based auth dependency
- Validate request bodies and query params with Pydantic models
- Create dependency injection for get_current_user and role checks
- Write tests using TestClient; mock external services
- Configure CORS and middleware for production

---

**Summary:**
FastAPI's dependency injection makes auth and validation declarative. Pydantic validates and serializes automatically. TestClient allows testing without running a server. Always validate input and never trust client data.

---

**Pitfalls to avoid:**
- Not hashing passwords (use bcrypt or argon2)
- Only validating on the client—always validate server-side
- Exposing internal errors to clients
- Skipping rate limiting in production

---

**Code example:**
```python
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials"
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = get_user_by_username(username)
    if user is None:
        raise credentials_exception
    return user

@app.get("/users/me")
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user
```

---

**Exercise:**
Build a `/items` CRUD API with JWT auth. Only authenticated users can create/read. Add a Pydantic model that validates price > 0 and name length. Write a pytest test that mocks the token and asserts 401 when invalid.

---

**Quiz:**
- Q: What does OAuth2PasswordBearer provide? | Dependency that extracts Bearer token from header* | Password hashing | Database auth
- Q: Pydantic is used for what in FastAPI? | Request/response validation and serialization* | Async only | Caching
- Q: How do you test FastAPI without HTTP? | Use TestClient from starlette* | Curl | Postman
- Q: Where should password hashing happen? | Server-side before storing* | Client-side | In the token
- Q: Depends(get_current_user) does what? | Injects authenticated user or raises 401* | Caches user | Logs user
- Q: JWT payload "sub" typically holds what? | Subject (e.g. username or user id)* | Secret | Algorithm
- Q: Why validate server-side even if client validates? | Client can be bypassed; never trust client* | Redundancy | Performance
- Q: TestClient simulates what? | ASGI request/response cycle* | Real browser | Database

---

**Resources:**
- https://fastapi.tiangolo.com/
- https://fastapi.tiangolo.com/tutorial/security/
- https://pydantic-docs.helpmanual.io/
