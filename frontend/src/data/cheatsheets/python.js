/**
 * Python cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'python-basics',
    title: 'Python Basics',
    topic: 'Python',
    content: `# Python Basics

## Variables & Types
\`\`\`python
x = 42
s = "hello"
lst = [1, 2, 3]
d = {"a": 1}
t = (1, 2)
f = 3.14
b = True
n = None
\`\`\`

## Type Hints (PEP 484)
\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}"

x: list[int] = [1, 2, 3]
\`\`\`

## Control Flow
\`\`\`python
if x > 0:
    pass
elif x == 0:
    pass
else:
    pass

for i in range(10):
    pass
for i, v in enumerate(lst):
    pass
for k, v in d.items():
    pass
while cond:
    pass
\`\`\`

## Functions
\`\`\`python
def add(a: int, b: int) -> int:
    return a + b

def with_default(x=0, *args, **kwargs):
    return x

lambda x: x * 2
\`\`\`

## F-strings
\`\`\`python
f"{name}: {age}"
f"{x:.2f}"
f"{lst!r}"
\`\`\`
`
  },
  {
    id: 'python-collections',
    title: 'Python Collections',
    topic: 'Python',
    content: `# Python Collections

## List
\`\`\`python
lst = [1, 2, 3]
lst.append(4)
lst.extend([5, 6])
lst.insert(0, 0)
lst[0]; lst[-1]
lst[1:4]; lst[::2]
lst.remove(2)
lst.pop(); lst.pop(0)
lst.sort(); lst.reverse()
lst.count(1); lst.index(2)
lst + other
[i*2 for i in lst]
\`\`\`

## Dict
\`\`\`python
d = {"a": 1, "b": 2}
d["a"]; d.get("x", 0)
d.keys(); d.values(); d.items()
d["c"] = 3; d.update({"d": 4})
del d["a"]; d.pop("b")
{k: v*2 for k, v in d.items()}
\`\`\`

## Set (unique, unordered)
\`\`\`python
s = {1, 2, 3}
s.add(4); s.remove(1)
s | other   # union
s & other   # intersection
s - other   # difference
s ^ other   # symmetric diff
\`\`\`

## Tuple (immutable)
\`\`\`python
t = (1, 2)
t[0]; t.count(1); t.index(2)
a, b = t   # unpacking
*rest, last = [1, 2, 3, 4]
\`\`\`

## collections Module
\`\`\`python
from collections import defaultdict, Counter, deque
dd = defaultdict(list)
cnt = Counter("hello")
dq = deque([1, 2]); dq.appendleft(0)
\`\`\`
`
  },
  {
    id: 'python-oop',
    title: 'Python OOP',
    topic: 'Python',
    content: `# Python OOP

## Class
\`\`\`python
class Person:
    def __init__(self, name: str):
        self.name = name
    def greet(self) -> str:
        return f"Hi, {self.name}"
\`\`\`

## Inheritance
\`\`\`python
class Employee(Person):
    def __init__(self, name, salary):
        super().__init__(name)
        self.salary = salary
\`\`\`

## Property & Descriptors
\`\`\`python
@property
def full_name(self):
    return f"{self.first} {self.last}"

@full_name.setter
def full_name(self, value):
    self.first, self.last = value.split()
\`\`\`

## Magic Methods
\`\`\`python
__str__  __repr__  __len__
__getitem__  __setitem__
__eq__  __lt__  __hash__
__enter__  __exit__  (context manager)
\`\`\`

## ABC (Abstract Base Class)
\`\`\`python
from abc import ABC, abstractmethod
class Drawable(ABC):
    @abstractmethod
    def draw(self): pass
\`\`\`
`
  },
  {
    id: 'python-decorators',
    title: 'Python Decorators & Context Managers',
    topic: 'Python',
    content: `# Decorators & Context Managers

## Decorator
\`\`\`python
def log(func):
    def wrapper(*args, **kwargs):
        print("Calling", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@log
def add(a, b): return a + b
\`\`\`

## Context Manager
\`\`\`python
with open("f.txt") as f:
    content = f.read()

class Managed:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc_val, tb):
        return False  # don't suppress
\`\`\`

## contextlib
\`\`\`python
from contextlib import contextmanager
@contextmanager
def managed():
    setup()
    try:
        yield
    finally:
        teardown()
\`\`\`

## functools
\`\`\`python
from functools import wraps, lru_cache, partial
@lru_cache(maxsize=128)
def fib(n): ...
f = partial(func, fixed_arg=1)
\`\`\`
`
  },
  {
    id: 'python-database',
    title: 'Python Database (sqlite3, psycopg2)',
    topic: 'Python',
    content: `# Python Database

## sqlite3 (built-in)
\`\`\`python
import sqlite3
conn = sqlite3.connect("app.db")
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.execute("SELECT * FROM t WHERE id = ?", (id,))
rows = cur.fetchall()
cur.execute("INSERT INTO t (c1) VALUES (?)", (v,))
conn.commit()
conn.close()
\`\`\`

## psycopg2 (PostgreSQL)
\`\`\`python
import psycopg2
conn = psycopg2.connect(dbname="app", user="u", password="p")
cur = conn.cursor()
cur.execute("SELECT * FROM t WHERE id = %s", (id,))
# Use %s for ALL param placeholders (NOT f-strings — SQL injection!)
conn.commit()
\`\`\`

## Connection Pooling
\`\`\`python
from psycopg2.pool import SimpleConnectionPool
pool = SimpleConnectionPool(1, 10, ...)
conn = pool.getconn()
\`\`\`
`
  },
  {
    id: 'python-sqlalchemy',
    title: 'SQLAlchemy ORM',
    topic: 'Python',
    content: `# SQLAlchemy ORM

## Model & Session
\`\`\`python
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import declarative_base, relationship, sessionmaker

Base = declarative_base()
class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True)
    name = Column(String(100))

Session = sessionmaker(bind=engine)
with Session() as s:
    s.add(obj)
    s.commit()
    s.query(Product).filter(Product.id == 1).first()
\`\`\`

## Relationships
\`\`\`python
back_populates = "orders"
relationship("Order", back_populates="items")
\`\`\`

## Flask-SQLAlchemy
\`\`\`python
db.init_app(app)
db.session.add(obj)
db.session.commit()
db.session.rollback()
\`\`\`

## FastAPI Depends
\`\`\`python
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/users")
def list(db: Session = Depends(get_db)):
    return db.query(User).all()
\`\`\`
`
  },
  {
    id: 'python-flask',
    title: 'Flask',
    topic: 'Python',
    content: `# Flask (WSGI)

## Basics
\`\`\`python
from flask import Flask, request, jsonify, redirect, url_for
app = Flask(__name__)

@app.route("/")
def index():
    return "Hello"

@app.route("/api/users", methods=["POST"])
def create():
    data = request.get_json()
    return jsonify(data), 201

@app.route("/user/<int:id>")
def user(id):
    return str(id)
\`\`\`

## Application Factory
\`\`\`python
def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    return app
\`\`\`

## Blueprints
\`\`\`python
bp = Blueprint("api", __name__, url_prefix="/api")
@bp.route("/users")
def list(): ...
app.register_blueprint(bp)
\`\`\`

## Request Context
\`\`\`python
request.args   # query params
request.form   # form data
request.files
request.headers
\`\`\`
`
  },
  {
    id: 'python-django',
    title: 'Django',
    topic: 'Python',
    content: `# Django

## Project & Apps
\`\`\`bash
django-admin startproject myproject
python manage.py startapp myapp
python manage.py migrate
python manage.py runserver
\`\`\`

## Model
\`\`\`python
class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    created = models.DateTimeField(auto_now_add=True)
    class Meta:
        ordering = ["-created"]
\`\`\`

## Views & URLs
\`\`\`python
def product_list(request):
    products = Product.objects.all()
    return render(request, "list.html", {"products": products})

path("products/", product_list)
path("product/<int:pk>/", product_detail)
\`\`\`

## Django REST Framework
\`\`\`python
class ProductViewSet(ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]
\`\`\`

## Admin
\`\`\`python
admin.site.register(Product)
\`\`\`
`
  },
  {
    id: 'python-fastapi',
    title: 'FastAPI',
    topic: 'Python',
    content: `# FastAPI (ASGI)

## Endpoints
\`\`\`python
from fastapi import FastAPI, Depends, HTTPException
app = FastAPI()

@app.get("/")
def root():
    return {"ok": True}

@app.post("/users", status_code=201)
def create(user: UserCreate):
    return user

@app.get("/users/{id}")
def get(id: int):
    return db.query(User).get(id)
\`\`\`

## Pydantic Models
\`\`\`python
class UserCreate(BaseModel):
    name: str
    email: EmailStr
\`\`\`

## Depends (DI)
\`\`\`python
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/users")
def list(db: Session = Depends(get_db)):
    return db.query(User).all()
\`\`\`

## Background Tasks
\`\`\`python
@app.post("/send")
def send(background_tasks: BackgroundTasks):
    background_tasks.add_task(send_email, "a@b.com")
\`\`\`
`
  },
  {
    id: 'python-celery',
    title: 'Celery (Async Tasks)',
    topic: 'Python',
    content: `# Celery

## Broker: Redis / RabbitMQ
\`\`\`python
app = Celery("app", broker="redis://localhost:6379/0")
\`\`\`

## Task
\`\`\`python
@app.task
def send_email(to, body):
    ...

send_email.delay("a@b.com", "Hi")
send_email.apply_async(args=[...], countdown=60)
\`\`\`

## Worker
\`\`\`bash
celery -A app worker -l info
celery -A app beat -l info   # periodic
\`\`\`

## Result Backend
\`\`\`python
result = send_email.delay(...)
result.get(timeout=10)
result.ready()
\`\`\`

## Chains & Groups
\`\`\`python
chain(task1.s(), task2.s(), task3.s())
group(task1.s(1), task2.s(2))
\`\`\`
`
  },
  {
    id: 'python-pytest',
    title: 'pytest',
    topic: 'Python',
    content: `# pytest

## Basic Test
\`\`\`python
def test_add():
    assert add(2, 3) == 5

def test_raises():
    with pytest.raises(ValueError):
        bad()
\`\`\`

## Fixtures
\`\`\`python
@pytest.fixture
def client():
    return app.test_client()

def test_get(client):
    r = client.get("/api/users")
    assert r.status_code == 200
\`\`\`

## Parametrize
\`\`\`python
@pytest.mark.parametrize("a,b,expected", [(1,2,3), (0,0,0)])
def test_add(a, b, expected):
    assert add(a, b) == expected
\`\`\`

## Mock
\`\`\`python
with patch("mymodule.external") as mock:
    mock.return_value = 42
    result = myfunc()
\`\`\`
`
  },
  {
    id: 'python-asyncio',
    title: 'asyncio',
    topic: 'Python',
    content: `# asyncio

## Basics
\`\`\`python
async def fetch():
    await asyncio.sleep(1)
    return "done"

asyncio.run(fetch())
\`\`\`

## Concurrent Tasks
\`\`\`python
await asyncio.gather(task1(), task2(), task3())
\`\`\`

## aiohttp
\`\`\`python
async with aiohttp.ClientSession() as s:
    async with s.get(url) as r:
        data = await r.json()
\`\`\`

## uvloop (faster event loop)
\`\`\`python
import uvloop
asyncio.set_event_loop_policy(uvloop.EventLoopPolicy())
\`\`\`
`
  }
];
