# Day 3: Frontend Technologies - VueJS

## Lesson: Vue.js Fundamentals

**Duration:** 45 min  
**Difficulty:** beginner

---

**Description:**  
Build reactive UIs with Vue: single-file components, reactivity, composables, and Vue Router.

---

**Key points:**
- Create single-file components (.vue) with template, script, style
- Use ref and reactive for state
- Handle lifecycle with onMounted, onUnmounted
- Use Vue Router for navigation
- Share logic with composables

---

**Summary:**  
Vue is approachable: template syntax, reactivity out of the box. Composition API for logic reuse.

---

**Pitfalls to avoid:**
- Mutating props—use events or v-model
- Forgetting key in v-for for list stability
- Using Options API and Composition API inconsistently in one project

---

**Code example:**
```vue
<script setup>
import { ref, onMounted } from 'vue'
const products = ref([])
onMounted(async () => {
  products.value = await fetch('/api/products').then(r => r.json())
})
</script>
<template>
  <ul>
    <li v-for="p in products" :key="p.id">{{ p.name }}</li>
  </ul>
</template>
```

---

**Exercise:**  
Build a Vue app with a product list and detail view. Use Vue Router for navigation.

---

**Resources (optional):**
- https://vuejs.org/
- https://vuejs.org/guide/
