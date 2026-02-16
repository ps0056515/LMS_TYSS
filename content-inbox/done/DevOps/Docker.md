# Day 2: DevOps - Docker

## Lesson: Containerization with Docker

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Package applications with Docker: Dockerfile, images, containers, volumes, and networks.

---

**Key points:**
- Write a Dockerfile with multi-stage builds
- Build and run containers (docker build, docker run)
- Use volumes for persistent data
- Compose multi-container apps with docker-compose
- Understand layers and image optimization

---

**Summary:**  
Docker containers are portable and reproducible. Dockerfile defines the image; compose orchestrates multiple services.

---

**Pitfalls to avoid:**
- Running as root in production
- Not using .dockerignore—slow builds
- Storing secrets in images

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
