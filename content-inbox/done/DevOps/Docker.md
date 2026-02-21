# Day 2: DevOps - Docker

## Lesson: Containerization with Docker

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Scenario:**  
Developers say "it works on my machine." QA finds bugs that don't reproduce locally. You need the same runtime everywhere: dev, CI, staging, prod. Docker packages your app and its dependencies into a portable image so anyone who runs the container gets identical behavior.

---

**Description:**  
Docker containers are lightweight, isolated runtimes. Unlike VMs, they share the host kernel and start in seconds. A Dockerfile defines how to build an image; docker-compose orchestrates multiple containers (app, database, cache) as one stack.

Multi-stage builds keep production images small by building in one stage and copying only artifacts to the final image. Volumes persist data across container restarts. Networks isolate containers and allow them to communicate. Layers are cached—order your Dockerfile so the least-changing steps come first.

---

**Key points:**
- Write a Dockerfile with multi-stage builds: build stage compiles/bundles; final stage copies only what's needed. Reduces image size and attack surface.
- Build and run containers: docker build -t myapp . and docker run -p 3000:3000 myapp. Use -d for detached, --rm to remove after exit.
- Use volumes for persistent data. Named volumes survive container removal; bind mounts map host paths.
- Compose multi-container apps with docker-compose. Define services, networks, volumes in a YAML file; one command starts the stack.
- Understand layers and image optimization. Each instruction adds a layer; combine RUN commands where possible; put COPY of package files before source code to leverage cache.

---

**Summary:**  
Docker containers are portable and reproducible. Dockerfile defines the image; docker-compose orchestrates services. Use multi-stage builds, volumes for data, and .dockerignore to speed builds.

---

**Industry context:**  
Docker is the default for cloud-native apps. Kubernetes runs containers at scale. AWS ECS, Azure Container Apps, and GCP Cloud Run all run Docker images.

---

**Pitfalls to avoid:**
- Running as root in production—create a non-root user in the Dockerfile and switch before CMD.
- Not using .dockerignore—uploads unnecessary files, invalidates cache, slows builds.
- Storing secrets in images—use env vars, secrets managers, or Docker secrets. Never bake API keys into layers.

---

**Progressive levels:**
- Level 1: Dockerize a simple Node or Python app; run it locally.
- Level 2: Add a database in docker-compose; connect app to DB; use volumes for data.
- Level 3: Multi-stage build, non-root user, health checks, and optimized layer order.

---

**Code example:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

---

**Exercise:**  
Dockerize a Node.js or Python app. Add a database service in docker-compose and connect the app to it.

---

**Resources (optional):**
- https://docs.docker.com/
- https://docs.docker.com/compose/
