# Day 1: DevOps - Kubernetes Production

## Lesson: Deployments, HPA, Secrets, and Probes

**Duration:** 55 min
**Difficulty:** advanced

---

**Description:**
Run production workloads on Kubernetes. Configure Deployments for rolling updates, HorizontalPodAutoscaler for scaling, Secrets and ConfigMaps for configuration, and liveness/readiness probes for self-healing.

---

**Key points:**
- Deployment manages ReplicaSets; use rolling update strategy
- HPA scales pods based on CPU or custom metrics
- Store sensitive data in Secrets; mount as env or volume
- Liveness: restart if unhealthy; readiness: exclude from Service until ready

---

**Summary:**
Deployments declare desired state. HPA adjusts replicas dynamically. Probes let K8s know when a pod is ready or alive. Never put secrets in images or plain YAML in git.

---

**Pitfalls to avoid:**
- Readiness and liveness pointing to same endpoint
- Not setting resource requests/limits—scheduling and scaling suffer
- Storing secrets in ConfigMaps
- Aggressive liveness probe killing during slow startup

---

**Code example:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-server
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
      - name: api
        image: myapp:1.0
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 5
```

---

**Exercise:**
Deploy a stateless API with 2 replicas. Add HPA (min 2, max 10, target CPU 70%). Create a Secret for DB credentials and mount as env. Add liveness on /health and readiness on /ready.

---

**Quiz:**
- Q: Deployment manages what? | ReplicaSets and desired pod state* | Nodes | Services
- Q: HPA scales based on what? | CPU, memory, or custom metrics* | Time only | Manual
- Q: Liveness probe failure causes what? | Pod restart* | Scale down | Log
- Q: Readiness probe failure causes what? | Pod removed from Service endpoints* | Restart | Warning
- Q: Why use resource requests? | Scheduler placement and baseline guarantee* | Speed | Cost only
- Q: Secrets should be stored where? | etcd (encrypted) or external secret manager* | In image | Git
- Q: rolling update does what? | Gradually replace old pods with new* | Instant replace | Rollback only
- Q: initialDelaySeconds prevents what? | Killing pod before app is ready* | Slow probes | Timeouts

---

**Resources:**
- https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/
- https://kubernetes.io/docs/concepts/configuration/secret/
