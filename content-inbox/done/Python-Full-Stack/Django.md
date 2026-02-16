# Day 1: Python Full Stack - Django

## Lesson: Django Web Framework

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Learn Django: MVT (Model-View-Template), ORM, admin, routing, and forms. Build a simple CRUD application.

---

**Key points:**
- Create a Django project with startproject and startapp
- Define models, run migrations (makemigrations, migrate)
- Map URLs to views, render templates
- Use Django ORM for queries (filter, get, create)
- Set up Django admin for model management

---

**Summary:**  
Django is batteries-included: ORM, admin, auth, forms. MVT separates data (Model), logic (View), and presentation (Template).

---

**Pitfalls to avoid:**
- Putting business logic in templates
- Not using migrations—always use makemigrations/migrate
- Exposing debug=True in production

---

**Code example:**
```python
# models.py
class Product(models.Model):
    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)

# views.py
def product_list(request):
    products = Product.objects.all()
    return render(request, 'products/list.html', {'products': products})
```

---

**Exercise:**  
Create a Django app with a Product model, list and detail views, and register it in the admin.

---

**Resources (optional):**
- https://docs.djangoproject.com/
- https://www.djangoproject.com/start/
