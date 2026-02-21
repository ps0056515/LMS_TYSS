/**
 * Python Full Stack Advanced — DB connectivity, SQLAlchemy, Flask, Django, FastAPI, Microservices
 * Skill path: Python Full Stack
 * Prerequisite: Python fundamentals, basic FastAPI (days 20–21)
 */
const pythonFullStackAdvancedCurriculum = [
  {
    day: 30,
    week: 6,
    title: 'Database Connectivity & psycopg2',
    skillPath: 'Python Full Stack',
    technology: 'Python - Database',
    moduleOverview: 'Connect Python to PostgreSQL (or MySQL) using drivers. Raw SQL execution, connection pooling, and parameterized queries—the foundation before ORMs.',
    lessons: [
      {
        id: '30-1',
        title: 'psycopg2 & Database Drivers',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your FastAPI app needs to store and retrieve data. Before using an ORM, you should understand raw database connectivity. psycopg2 connects Python to PostgreSQL—and parameterized queries prevent SQL injection.',
        description: 'Connect Python to PostgreSQL with psycopg2',
        descriptionLong: 'psycopg2 is the standard PostgreSQL adapter for Python. Use connection objects, cursors, execute() for queries, and fetchone()/fetchall(). Always use parameterized queries to avoid SQL injection.',
        summary: 'psycopg2 connects Python to PostgreSQL. Use cursors for execute/fetch. Parameterize with %s to prevent SQL injection.',
        exercise: 'Create a script that connects to PostgreSQL, inserts a product, and fetches all products with price > 100.',
        keyPoints: [
          'psycopg2.connect() and connection context manager',
          'Cursor for execute(), fetchone(), fetchall()',
          'Parameterized queries with %s placeholders',
          'Connection pooling with psycopg2.pool'
        ],
        codeExample: `import psycopg2
from psycopg2 import pool

conn = psycopg2.connect(
    host="localhost", dbname="mydb",
    user="user", password="pass"
)
cur = conn.cursor()
cur.execute("SELECT * FROM products WHERE price > %s", (100,))
rows = cur.fetchall()
cur.close()
conn.close()`,
        whiteboardDiagram: `PYTHON → DATABASE FLOW (psycopg2)
─────────────────────────────────────────────

  Python App              psycopg2            PostgreSQL
  ┌─────────────┐        ┌──────────┐        ┌──────────┐
  │ connect()  │───────►│ Connection│───────►│  :5432   │
  │ cursor()   │        │ Cursor   │        │  mydb    │
  │ execute()  │        │ fetchall │        └──────────┘
  │ fetchall() │◄───────│ %s params│
  └─────────────┘        └──────────┘
  Always use %s placeholders — never f-strings in SQL!`,
        resources: [
          { title: 'psycopg2 Documentation', url: 'https://www.psycopg.org/docs/' },
          { title: 'Real Python Databases', url: 'https://realpython.com/tutorials/databases/' }
        ],
        quiz: [
          { q: 'Why use %s in execute() instead of f-strings?', options: ['SQL injection prevention', 'Faster', 'Required', 'Style'], correct: 0 },
          { q: 'Cursor fetchall() returns?', options: ['List of tuples', 'Single row', 'Connection', 'Cursor'], correct: 0 }
        ]
      },
      {
        id: '30-2',
        title: 'MySQL Connector & SQLite',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        scenario: 'Your team uses MySQL in production, but you want to run tests without a server. SQLite is built-in and file-based—perfect for dev and CI. The same cursor pattern works across drivers.',
        description: 'Alternative drivers and SQLite for development',
        descriptionLong: 'mysql-connector-python for MySQL. sqlite3 is built-in—no install, file-based. Same cursor pattern: execute, fetch. Use for prototyping and tests.',
        summary: 'mysql-connector for MySQL; sqlite3 is built-in. Same cursor pattern across drivers. SQLite for dev/tests.',
        exercise: 'Create a SQLite DB with a products table. Insert 3 rows and query them using sqlite3.',
        codeExample: `import sqlite3
conn = sqlite3.connect("app.db")
cur = conn.cursor()
cur.execute("SELECT * FROM products WHERE price > ?", (100,))
rows = cur.fetchall()
conn.close()`,
        keyPoints: [
          'mysql-connector-python for MySQL',
          'sqlite3 built-in module',
          'Same cursor pattern across drivers',
          'When to use SQLite vs PostgreSQL/MySQL'
        ],
        whiteboardDiagram: `PYTHON DB DRIVERS
─────────────────────────────────────────────

  sqlite3 (built-in)     psycopg2           mysql-connector
  File: app.db          localhost:5432     localhost:3306
  No server needed       PostgreSQL         MySQL
  Good for: dev, tests  Good for: prod     Good for: prod
  Same pattern: connect → cursor → execute → fetch`,
        resources: [
          { title: 'MySQL Connector', url: 'https://dev.mysql.com/doc/connector-python/en/' },
          { title: 'SQLite Python', url: 'https://docs.python.org/3/library/sqlite3.html' }
        ],
        quiz: [
          { q: 'sqlite3 requires?', options: ['External server', 'No install, built-in', 'PostgreSQL', 'Redis'], correct: 1 },
          { q: 'Same pattern across drivers means?', options: ['Different APIs', 'connect, cursor, execute, fetch', 'No cursors', 'Async only'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 31,
    week: 6,
    title: 'SQLAlchemy ORM',
    skillPath: 'Python Full Stack',
    technology: 'Python - SQLAlchemy',
    moduleOverview: 'SQLAlchemy is the dominant Python ORM. Map Python classes to tables, define relationships, and use the Session for queries. Same conceptual model as Hibernate/JPA.',
    lessons: [
      {
        id: '31-1',
        title: 'SQLAlchemy Core & ORM Basics',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Tables, models, and CRUD with SQLAlchemy',
        descriptionLong: 'SQLAlchemy has two layers: Core (raw SQL construction) and ORM (object mapping). Define models with declarative_base(), Column, relationship. Use Session to add, commit, query.',
        summary: 'SQLAlchemy ORM maps classes to tables. Session.add(), commit(), query(). filter() and filter_by() for queries.',
        exercise: 'Create Product and Category models. Use Session to insert and query. Try filter_by(name="Widget").first().',
        keyPoints: [
          'declarative_base(), Column, Integer, String, ForeignKey',
          'Session and session.add(), commit(), query()',
          'filter(), filter_by(), first(), all()',
          'Lazy vs eager loading'
        ],
        codeExample: `from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker

Base = declarative_base()
class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    price = Column(Integer)

engine = create_engine("sqlite:///app.db")
Session = sessionmaker(bind=engine)
with Session() as s:
    p = Product(name="Widget", price=999)
    s.add(p)
    s.commit()`,
        whiteboardDiagram: `SQLAlchemy ORM FLOW
─────────────────────────────────────────────

  Python Class              Session               DB
  ┌─────────────┐          ┌──────────┐          ┌──────────┐
  │ Product     │          │ add(p)   │          │ INSERT   │
  │ name, price │─────────►│ commit() │─────────►│ products │
  └─────────────┘          │ query()  │◄─────────│ SELECT   │
                          └──────────┘          └──────────┘
  Objects ↔ Rows — no raw SQL in application code`,
        resources: [
          { title: 'SQLAlchemy ORM', url: 'https://docs.sqlalchemy.org/en/20/orm/' },
          { title: 'Baeldung SQLAlchemy', url: 'https://www.baeldung.com/python-sqlalchemy-orm' },
          { title: 'Real Python SQLAlchemy', url: 'https://realpython.com/python-sqlite-sqlalchemy/' }
        ],
        quiz: [
          { q: 'SQLAlchemy ORM maps?', options: ['Python classes to tables', 'Tables to JSON', 'APIs to DB', 'Frontend to backend'], correct: 0 },
          { q: 'Session.commit() does?', options: ['Persists changes to DB', 'Closes connection', 'Rolls back', 'Clears cache'], correct: 0 }
        ]
      },
      {
        id: '31-2',
        title: 'Relationships & Migrations',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'OneToMany, ManyToOne, and Alembic migrations',
        descriptionLong: 'relationship() defines OneToMany, ManyToOne. back_populates for bi-directional. Alembic generates migration scripts from model changes.',
        summary: 'relationship() and back_populates model relations. Alembic versions schema changes. upgrade/downgrade for migrations.',
        exercise: 'Add a Category model with OneToMany to Product. Create an Alembic migration for the new table.',
        codeExample: `class Category(Base):
    __tablename__ = "categories"
    id = Column(Integer, primary_key=True)
    name = Column(String(50))
    products = relationship("Product", back_populates="category")

class Product(Base):
    category_id = Column(Integer, ForeignKey("categories.id"))
    category = relationship("Category", back_populates="products")`,
        keyPoints: [
          'relationship(), back_populates, backref',
          'OneToMany, ManyToOne, ManyToMany',
          'Alembic for schema migrations',
          'Upgrade and downgrade scripts'
        ],
        whiteboardDiagram: `ALEMBIC MIGRATIONS
─────────────────────────────────────────────

  Model change ──► alembic revision -m "add column"
                        │
                        ▼
                  Migration script
                  upgrade() / downgrade()
                        │
                        ▼
                  alembic upgrade head
  Versioned schema — rollback with downgrade`,
        resources: [
          { title: 'SQLAlchemy Relationships', url: 'https://docs.sqlalchemy.org/en/20/orm/basic_relationships.html' },
          { title: 'Alembic', url: 'https://alembic.sqlalchemy.org/' }
        ],
        quiz: [
          { q: 'back_populates does?', options: ['Creates table', 'Bidirectionally links relationships', 'Deletes rows', 'Runs migration'], correct: 1 },
          { q: 'alembic upgrade head?', options: ['Creates migration', 'Applies pending migrations', 'Rolls back', 'Shows status'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 32,
    week: 6,
    title: 'Flask Framework',
    skillPath: 'Python Full Stack',
    technology: 'Python - Flask',
    moduleOverview: 'Flask is a minimal, explicit web framework. Routes, templates, request/response, and extensions. The Python equivalent of a lightweight Spring.',
    lessons: [
      {
        id: '32-1',
        title: 'Flask Basics & Routing',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Flask app, routes, and request handling',
        descriptionLong: 'Flask is WSGI-based. Create app = Flask(__name__). Use @app.route for paths, request for form/JSON. Render templates with Jinja2.',
        summary: 'Flask: @app.route, request, render_template. Blueprints for modular apps. Jinja2 for templates.',
        exercise: 'Create a Flask app with routes / and /users/<id>. Return JSON for /users/1. Add a Blueprint for /api/ routes.',
        keyPoints: [
          'Flask(__name__), @app.route, methods',
          'request.args, request.form, request.json',
          'Jinja2 templates, render_template',
          'Blueprint for modular apps'
        ],
        codeExample: `from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route("/")
def home():
    return {"message": "Hello"}

@app.route("/users/<int:user_id>")
def get_user(user_id):
    return jsonify({"user_id": user_id})`,
        whiteboardDiagram: `FLASK REQUEST FLOW
─────────────────────────────────────────────

  HTTP Request        Flask App            Response
  ┌──────────┐        ┌─────────────┐       ┌──────────┐
  │ GET /    │───────►│ @app.route  │──────►│ JSON/HTML│
  │ POST /x  │        │ def view(): │       └──────────┘
  └──────────┘        └─────────────┘
  WSGI app — sync by default. Blueprints for modular routing.`,
        resources: [
          { title: 'Flask Documentation', url: 'https://flask.palletsprojects.com/' },
          { title: 'Real Python Flask', url: 'https://realpython.com/tutorials/flask/' }
        ],
        quiz: [
          { q: 'Flask uses?', options: ['WSGI', 'ASGI only', 'Neither', 'Both'], correct: 0 },
          { q: 'request.json gets?', options: ['JSON request body', 'Query params', 'Headers', 'Cookies'], correct: 0 }
        ]
      },
      {
        id: '32-2',
        title: 'Flask-SQLAlchemy & Extensions',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Integrate SQLAlchemy and common extensions',
        descriptionLong: 'Flask-SQLAlchemy binds SQLAlchemy to the app. Use db.session. Add Flask-Login, Flask-JWT, or Flask-RESTful for APIs. Keep it explicit.',
        summary: 'Flask-SQLAlchemy binds ORM to app. Application factory pattern for multiple instances. Config via env vars.',
        exercise: 'Add Flask-SQLAlchemy to a Flask app. Create a Product model and a route that returns all products from the DB.',
        codeExample: `from flask_sqlalchemy import SQLAlchemy
db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///app.db"
    db.init_app(app)
    return app`,
        keyPoints: [
          'Flask-SQLAlchemy, db.session',
          'Application factory pattern',
          'Config and env vars',
          'Common extensions (CORS, migrate)'
        ],
        whiteboardDiagram: `FLASK APPLICATION FACTORY
─────────────────────────────────────────────

  def create_app():
      app = Flask(__name__)
      db.init_app(app)    # Bind SQLAlchemy
      app.register_blueprint(api_bp)
      return app
  Multiple app instances for testing; config per env`,
        resources: [
          { title: 'Flask-SQLAlchemy', url: 'https://flask-sqlalchemy.palletsprojects.com/' }
        ],
        quiz: [
          { q: 'Application factory returns?', options: ['Config', 'Flask app instance', 'DB connection', 'Blueprint'], correct: 1 },
          { q: 'db.init_app(app) does?', options: ['Runs migrations', 'Binds db to app', 'Creates tables', 'Starts server'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 33,
    week: 6,
    title: 'Django Framework',
    skillPath: 'Python Full Stack',
    technology: 'Python - Django',
    moduleOverview: 'Django is batteries-included: ORM, admin, auth, migrations, and templating out of the box. Like Spring Boot for Python—convention over configuration.',
    lessons: [
      {
        id: '33-1',
        title: 'Django Project & Apps',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'django-admin startproject, apps, and structure',
        descriptionLong: 'A Django project contains apps. Each app has models, views, urls. runserver for dev. Migrations with makemigrations and migrate.',
        summary: 'Django: project + apps. models.py, views.py, urls.py. migrate and makemigrations. ORM with Model subclasses.',
        exercise: 'Create a Django project and app. Add a Product model. Run makemigrations and migrate. Create a simple view that lists products.',
        keyPoints: [
          'django-admin startproject, startapp',
          'settings.py, urls.py, views.py',
          'Django ORM: Model, CharField, ForeignKey',
          'migrate, makemigrations'
        ],
        codeExample: `# models.py
from django.db import models
class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)`,
        whiteboardDiagram: `DJANGO MVT (Model-View-Template)
─────────────────────────────────────────────

  Request ──► URL Router ──► View ──► Model (ORM)
                │            │           │
                │            └───────────► Template (Jinja2)
                │
                └──► Response (HTML/JSON)
  Batteries included: admin, auth, migrations, forms`,
        resources: [
          { title: 'Django Documentation', url: 'https://docs.djangoproject.com/' },
          { title: 'Django Tutorial', url: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/' },
          { title: 'Real Python Django', url: 'https://realpython.com/tutorials/django/' }
        ],
        quiz: [
          { q: 'Django is?', options: ['Batteries-included framework', 'Minimal framework', 'Frontend only', 'Database only'], correct: 0 },
          { q: 'Django ORM uses?', options: ['Model subclasses', 'Raw SQL only', 'JSON', 'No models'], correct: 0 }
        ]
      },
      {
        id: '33-2',
        title: 'Django REST Framework',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Build REST APIs with Django REST Framework',
        descriptionLong: 'DRF adds serializers, ViewSets, and routers. Get CRUD APIs with minimal code. Integrates with Django auth and permissions.',
        summary: 'DRF: ModelSerializer, ViewSet, Router. CRUD with minimal code. Permissions and auth built in.',
        exercise: 'Create a ProductSerializer and ProductViewSet. Register with DefaultRouter. Verify GET /products/ and POST /products/ work.',
        codeExample: `from rest_framework import viewsets
from rest_framework.decorators import action

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer`,
        keyPoints: [
          'Serializer, ModelSerializer',
          'ViewSet, ModelViewSet',
          'Router for URL wiring',
          'Permissions and authentication'
        ],
        whiteboardDiagram: `DRF ViewSet → ROUTER → URLS
─────────────────────────────────────────────

  ProductViewSet          Router             URLs
  (ModelViewSet)    ───►   products/    ───►  GET    /products/
  list, create,            resource            POST   /products/
  retrieve, update,                             GET    /products/1/
  destroy                                       PUT    /products/1/
                                                 DELETE /products/1/
  CRUD with ~10 lines of code`,
        resources: [
          { title: 'Django REST Framework', url: 'https://www.django-rest-framework.org/' }
        ],
        quiz: [
          { q: 'ModelViewSet provides?', options: ['Templates only', 'CRUD endpoints', 'Migrations', 'Auth'], correct: 1 },
          { q: 'Router generates?', options: ['Models', 'URL patterns for ViewSet', 'Serializers', 'Migrations'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 34,
    week: 6,
    title: 'FastAPI Production & Async',
    skillPath: 'Python Full Stack',
    technology: 'Python - FastAPI',
    moduleOverview: 'FastAPI production patterns: async/await, dependency injection, SQLAlchemy integration, and deployment. Build scalable APIs.',
    lessons: [
      {
        id: '34-1',
        title: 'FastAPI + SQLAlchemy & Depends',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Integrate SQLAlchemy with FastAPI',
        descriptionLong: 'Use Depends() for database session injection. Create SessionLocal, yield in dependency. Async with asyncpg for true async DB (optional).',
        summary: 'Depends(get_db) injects Session. yield pattern ensures close. Pydantic for request/response. Service layer for CRUD.',
        exercise: 'Implement get_db dependency. Add a GET /products endpoint that uses Depends(get_db) and returns all products.',
        keyPoints: [
          'Depends() for session injection',
          'get_db dependency, yield pattern',
          'Pydantic schemas for request/response',
          'CRUD service layer'
        ],
        codeExample: `from fastapi import Depends
from sqlalchemy.orm import Session

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/products")
def list_products(db: Session = Depends(get_db)):
    return db.query(Product).all()`,
        whiteboardDiagram: `FASTAPI + SQLAlchemy DEPENDENCY INJECTION
─────────────────────────────────────────────

  Request ──► get_db() yields Session
                    │
                    ▼
              Endpoint(db: Session = Depends(get_db))
                    │
                    ▼
              db.query(Product).all() → JSON response
  Each request gets own session; auto-close on exit`,
        resources: [
          { title: 'FastAPI SQL Databases', url: 'https://fastapi.tiangolo.com/tutorial/sql-databases/' }
        ],
        quiz: [
          { q: 'Depends(get_db) provides?', options: ['Config', 'Database session per request', 'Auth', 'Cache'], correct: 1 },
          { q: 'yield in get_db ensures?', options: ['Fast response', 'Session is closed after request', 'Async', 'Caching'], correct: 1 }
        ]
      },
      {
        id: '34-2',
        title: 'Async Endpoints & Deployment',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Async patterns and production deployment',
        descriptionLong: 'async def for I/O-bound endpoints. Uvicorn as ASGI server. Docker, Gunicorn + Uvicorn workers for production.',
        summary: 'async def for I/O-bound. Uvicorn is ASGI server. Docker + Gunicorn workers for production.',
        exercise: 'Convert a sync GET endpoint to async. Run with uvicorn main:app --reload. Add a Dockerfile with uvicorn CMD.',
        codeExample: `# Async endpoint
@app.get("/items")
async def list_items():
    result = await db.fetch("SELECT * FROM items")
    return result

# Run: uvicorn main:app --host 0.0.0.0 --port 8000`,
        keyPoints: [
          'async def for non-blocking I/O',
          'Uvicorn ASGI server',
          'Docker and environment config',
          'Health checks and logging'
        ],
        whiteboardDiagram: `FASTAPI + UVICORN DEPLOYMENT
─────────────────────────────────────────────

  uvicorn main:app --workers 4
       │
       ▼
  ASGI server (async)
  Multiple workers for concurrency
  Docker: CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]`,
        resources: [
          { title: 'FastAPI Deployment', url: 'https://fastapi.tiangolo.com/deployment/' }
        ],
        quiz: [
          { q: 'Uvicorn is?', options: ['WSGI server', 'ASGI server', 'Database', 'ORM'], correct: 1 },
          { q: 'async def helps with?', options: ['CPU-bound', 'I/O-bound concurrency', 'Sync only', 'Static files'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 35,
    week: 6,
    title: 'Python Microservices',
    skillPath: 'Python Full Stack',
    technology: 'Python - Microservices',
    moduleOverview: 'Microservices with Python: FastAPI/Flask services, inter-service communication, message queues with Celery, and containerization.',
    lessons: [
      {
        id: '35-1',
        title: 'Microservices Concepts with Python',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Service decomposition and API design',
        descriptionLong: 'Same microservices concepts: small services, API contracts, database per service. Python services with FastAPI or Flask. Docker per service.',
        summary: 'Small services, own DB each. FastAPI/Flask. httpx for service calls. Docker Compose for local.',
        exercise: 'Create two FastAPI services. Have service A call service B via httpx. Run both with docker-compose.',
        codeExample: `# service_a/main.py
import httpx
@app.get("/order/{id}")
async def get_order(id: int):
    async with httpx.AsyncClient() as client:
        r = await client.get(f"http://service-b:8001/products/{id}")
    return {"product": r.json(), "order_id": id}`,
        keyPoints: [
          'Service boundaries and API design',
          'FastAPI/Flask as service runtimes',
          'httpx or aiohttp for service-to-service calls',
          'Docker Compose for local multi-service'
        ],
        whiteboardDiagram: `PYTHON MICROSERVICES
─────────────────────────────────────────────

  [API Gateway / Kong]     [Eureka / Consul]
         │                        │
  ┌──────┴──────┐          ┌─────┴─────┐
  │ FastAPI A   │  httpx   │ FastAPI B │
  │ (users)     │◄────────►│ (orders)  │
  └─────────────┘          └───────────┘
  Each service: own container, DB, deploy`,
        resources: [
          { title: 'Microservices.io', url: 'https://microservices.io/patterns/' }
        ],
        quiz: [
          { q: 'Database per service means?', options: ['Shared DB', 'Each service owns its data', 'No DB', 'One DB for all'], correct: 1 },
          { q: 'httpx is used for?', options: ['Templates', 'Service-to-service HTTP', 'Database', 'Auth'], correct: 1 }
        ]
      },
      {
        id: '35-2',
        title: 'Celery & Message Queues',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'intermediate',
        description: 'Background tasks and async messaging',
        descriptionLong: 'Celery uses Redis or RabbitMQ as broker. Offload heavy tasks (emails, reports) from request cycle. Task queues for reliability.',
        summary: 'Celery + Redis/RabbitMQ for background tasks. @app.task, delay(). Request returns fast; worker runs async.',
        exercise: 'Add Celery to a Flask app. Create a send_email task. Trigger it with delay() and verify it runs in a worker.',
        codeExample: `from celery import Celery
app = Celery('tasks', broker='redis://localhost:6379')

@app.task
def send_email(to, subject, body):
    # send email
    pass

# Call: send_email.delay("user@example.com", "Hi", "Hello")`,
        keyPoints: [
          'Celery worker and broker (Redis/RabbitMQ)',
          '@app.task decorator',
          'delay() and apply_async()',
          'When to use message queues'
        ],
        whiteboardDiagram: `CELERY TASK QUEUE
─────────────────────────────────────────────

  Flask/FastAPI          Redis/RabbitMQ        Celery Worker
  ┌──────────┐          ┌──────────┐          ┌──────────┐
  │ send_email│─────────►│  Queue   │─────────►│ @task    │
  │ .delay()  │          │  (broker) │          │ def send │
  └──────────┘          └──────────┘          └──────────┘
  Request returns immediately; task runs async in worker`,
        resources: [
          { title: 'Celery', url: 'https://docs.celeryq.dev/' },
          { title: 'Redis', url: 'https://redis.io/' }
        ],
        quiz: [
          { q: 'Celery broker is?', options: ['Database', 'Redis or RabbitMQ', 'File', 'HTTP'], correct: 1 },
          { q: 'delay() does?', options: ['Blocks', 'Queues task, returns async', 'Runs sync', 'Deletes task'], correct: 1 }
        ]
      }
    ]
  }
];

module.exports = { pythonFullStackAdvancedCurriculum };
