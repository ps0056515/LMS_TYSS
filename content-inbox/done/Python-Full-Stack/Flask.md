# Day 2: Python Full Stack - Flask

## Lesson: Flask Microframework

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Build web applications with Flask: routing, templates (Jinja2), request handling, and extensions.

---

**Key points:**
- Set up a Flask app with routes and view functions
- Use Jinja2 templates for rendering
- Handle GET/POST, query params, and JSON
- Use Flask extensions (SQLAlchemy, Flask-Login)
- Structure a larger Flask application (blueprints)

---

**Summary:**  
Flask is minimal and flexible. Add only what you need. Blueprints organize larger apps.

---

**Pitfalls to avoid:**
- Putting all routes in one file as the app grows
- Not using environment variables for config
- Hardcoding secrets

---

**Code example:**
```python
from flask import Flask, render_template, request
app = Flask(__name__)

@app.route('/products')
def products():
    return render_template('products.html', products=Product.query.all())

@app.route('/api/products', methods=['POST'])
def create_product():
    data = request.get_json()
    p = Product(**data)
    db.session.add(p)
    db.session.commit()
    return p.to_dict(), 201
```

---

**Exercise:**  
Build a Flask app with two routes—one renders HTML, one returns JSON. Add a form that POSTs data.

---

**Resources (optional):**
- https://flask.palletsprojects.com/
- https://flask.palletsprojects.com/en/3.0.x/patterns/
