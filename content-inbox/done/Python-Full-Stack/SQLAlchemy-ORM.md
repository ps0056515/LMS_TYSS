# Day 1: Python Full Stack - SQLAlchemy ORM

## Lesson: Models, Relationships, and Async Sessions

**Duration:** 55 min
**Difficulty:** intermediate

---

**Description:**
SQLAlchemy is the dominant Python ORM. Master declarative models, relationships (one-to-many, many-to-many), migrations with Alembic, and async sessions for non-blocking database access in FastAPI.

---

**Key points:**
- Define models with declarative_base; use Column types and constraints
- Create relationships with relationship() and back_populates
- Use Alembic for schema migrations
- Integrate async SQLAlchemy with FastAPI (AsyncSession)
- Avoid N+1 queries with joinedload or selectinload

---

**Summary:**
SQLAlchemy maps Python classes to tables. Relationships define foreign keys and navigation. Alembic tracks migrations. Async sessions use async/await. Eager loading prevents N+1.

---

**Pitfalls to avoid:**
- Loading relationships lazily in async (causes sync in async context)
- Not using migrations—drifting from code to DB schema
- Fetching entire collections when you only need count
- Not closing sessions (use dependency with yield)

---

**Code example:**
```python
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String(255), unique=True)
    orders = relationship("Order", back_populates="user")

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    total = Column(Integer)
    user = relationship("User", back_populates="orders")
```

---

**Exercise:**
Create User and Post models (one user, many posts). Add Alembic and run a migration. In FastAPI, add a dependency that yields AsyncSession and closes it. Create an endpoint that returns users with their posts (eager load).

---

**Quiz:**
- Q: What does ORM stand for? | Object-Relational Mapping* | Online Resource Manager | Optional Relational Model
- Q: back_populates does what? | Bidirectional navigation between related objects* | Backs up data | Populates cache
- Q: Alembic is used for what? | Database schema migrations* | Async only | Connection pooling
- Q: N+1 query problem occurs when? | Loading related objects in a loop* | Using async | Migrations
- Q: joinedload helps with what? | Eager loading related rows in one query* | Joining tables manually | Async
- Q: AsyncSession requires what? | AsyncEngine with create_async_engine* | Sync engine | Thread pool
- Q: ForeignKey defines what? | Referential integrity between tables* | Primary key | Index
- Q: When should you use selectinload vs joinedload? | Many-to-many or large collections—separate query* | Never | Always same

---

**Resources:**
- https://docs.sqlalchemy.org/
- https://alembic.sqlalchemy.org/
- https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html
