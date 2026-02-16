# Day 2: Frontend Technologies - Angular

## Lesson: Angular Framework

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Build SPA applications with Angular: components, templates, services, dependency injection, and routing.

---

**Key points:**
- Create components with @Component and templates
- Use services and dependency injection
- Handle forms (template-driven and reactive)
- Configure routing and lazy loading
- Use RxJS for async data streams

---

**Summary:**  
Angular is a full framework with CLI, DI, and RxJS. Strong typing and structure for large teams.

---

**Pitfalls to avoid:**
- Forgetting to unsubscribe from Observables—memory leaks
- Using NgModel without FormsModule
- Mixing template-driven and reactive forms inconsistently

---

**Code example:**
```typescript
@Component({
  selector: 'app-product-list',
  template: `<div *ngFor="let p of products">{{ p.name }}</div>`
})
export class ProductListComponent {
  products$ = this.service.getProducts();
  constructor(private service: ProductService) {}
}
```

---

**Exercise:**  
Create an Angular component that displays a list from a service. Add routing between two views.

---

**Resources (optional):**
- https://angular.io/
- https://angular.io/tutorial
