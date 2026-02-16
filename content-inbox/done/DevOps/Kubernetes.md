# Day 3: DevOps - Kubernetes

## Lesson: Kubernetes Orchestration

**Duration:** 55 min  
**Difficulty:** advanced

---

**Description:**  
Deploy and scale applications on Kubernetes: Pods, Deployments, Services, and Ingress.

---

**Key points:**
- Define Pods, Deployments, and Services
- Use ConfigMaps and Secrets
- Scale with replicas and HPA
- Expose services with Ingress
- Use kubectl for common operations

---

**Summary:**  
Kubernetes manages container orchestration at scale. Declarative YAML; k8s reconciles desired state.

---

**Pitfalls to avoid:**
- Running single-replica in production without PDB
- Hardcoding config in image—use ConfigMaps
- Not setting resource limits

---

**Code example:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 3
  selector:
    matchLabels: { app: myapp }
  template:
    spec:
      containers:
      - name: app
        image: myapp:latest
        ports: [{ containerPort: 3000 }]
```

---

**Exercise:**  
Deploy an app to a local cluster (minikube/kind). Add a Service and access it. Scale to 3 replicas.

---

**Resources (optional):**
- https://kubernetes.io/docs/
- https://kubernetes.io/docs/tutorials/
