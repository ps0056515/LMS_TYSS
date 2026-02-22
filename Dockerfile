# SkillForge Training Platform — Docker image for Alibaba Cloud
# Build: docker build -t skillforge .
# Run:   docker run -p 5000:5000 -e JWT_SECRET=xxx skillforge

# Stage 1: Build frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# Stage 2: Production
FROM node:20-alpine
WORKDIR /app

# Copy backend
COPY backend/package*.json ./
RUN npm ci --omit=dev

COPY backend/ ./

# Copy frontend build — server.js expects ../frontend/build from backend dir
COPY --from=frontend-build /app/frontend/build /frontend/build

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000

# SQLite needs writable data dir
RUN mkdir -p /app/data

CMD ["node", "server.js"]
