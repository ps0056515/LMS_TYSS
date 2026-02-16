# Day 5: Python Full Stack - Background Jobs (Celery / RQ)

## Lesson: Celery and RQ for Background Tasks

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Offload long-running or periodic tasks with Celery or RQ. Configure brokers (Redis/RabbitMQ), define tasks, and run workers.

---

**Key points:**
- Define Celery tasks with @app.task
- Queue tasks with .delay() or .apply_async()
- Run Celery workers and configure a broker (Redis)
- Schedule periodic tasks with Celery Beat
- Compare Celery vs RQ for simplicity vs features

---

**Summary:**  
Celery and RQ run tasks asynchronously. Use for emails, reports, data processing—not blocking the web request.

---

**Pitfalls to avoid:**
- Passing non-serializable objects to tasks—use IDs
- Not handling task failures and retries
- Running workers without a process manager (Supervisor, systemd)

---

**Code example:**
```python
from celery import Celery
app = Celery('tasks', broker='redis://localhost:6379/0')

@app.task
def send_email(to, subject, body):
    # send email
    pass

# In view:
send_email.delay('user@example.com', 'Hi', 'Hello')
```

---

**Exercise:**  
Create a Celery task that processes a list of IDs (e.g., generate reports). Call it from a Flask/FastAPI endpoint and verify it runs in the worker.

---

**Resources (optional):**
- https://docs.celeryq.dev/
- https://python-rq.org/
