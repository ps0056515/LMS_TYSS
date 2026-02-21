/**
 * DevOps cheat sheets — Docker, Kubernetes, CI/CD.
 */
export default [
  {
    id: 'docker-basics',
    title: 'Docker Basics',
    topic: 'DevOps',
    content: `# Docker Basics

## Images & Containers
\`\`\`bash
docker build -t myapp:v1 .
docker run -p 8080:80 myapp:v1
docker run -d --name web myapp
docker ps
docker logs web
docker exec -it web sh
\`\`\`

## Dockerfile
\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]
\`\`\`

## Volumes
\`\`\`bash
docker volume create myvol
docker run -v myvol:/data myapp
docker run -v /host/path:/container/path myapp
\`\`\`

## Compose
\`\`\`yaml
services:
  web:
    build: .
    ports: ["8080:80"]
  db:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: secret
\`\`\`
\`\`\`bash
docker compose up -d
\`\`\`
`
  },
  {
    id: 'kubernetes-basics',
    title: 'Kubernetes Basics',
    topic: 'DevOps',
    content: `# Kubernetes Basics

## Core Objects
| Object | Purpose |
|--------|---------|
| Pod | Smallest deployable unit (1+ containers) |
| Deployment | Manages ReplicaSet, rolling updates |
| Service | Stable network to pods |
| ConfigMap | Non-secret config |
| Secret | Sensitive data |
| Ingress | HTTP routing from outside |

## Commands
\`\`\`bash
kubectl get pods
kubectl get svc
kubectl apply -f deployment.yaml
kubectl describe pod <name>
kubectl logs <pod>
kubectl exec -it <pod> -- sh
kubectl port-forward svc/web 8080:80
\`\`\`

## Deployment YAML
\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels: { app: web }
  template:
    metadata: { labels: { app: web } }
    spec:
      containers:
      - name: web
        image: myapp:v1
        ports: [ { containerPort: 80 } ]
\`\`\`
`
  },
  {
    id: 'cicd-github-actions',
    title: 'CI/CD (GitHub Actions)',
    topic: 'DevOps',
    content: `# GitHub Actions

## Workflow File (.github/workflows/ci.yml)
\`\`\`yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm test
      - run: npm run build
\`\`\`

## Triggers
- push, pull_request
- schedule (cron)
- workflow_dispatch (manual)

## Secrets
\`\`\`yaml
env:
  API_KEY: \${{ secrets.API_KEY }}
\`\`\`
`
  },
  {
    id: 'terraform-basics',
    title: 'Terraform Basics',
    topic: 'DevOps',
    content: `# Terraform (IaC)

## Commands
\`\`\`bash
terraform init
terraform plan
terraform apply
terraform destroy
terraform state list
\`\`\`

## Example (AWS)
\`\`\`hcl
provider "aws" {
  region = "ap-south-1"
}
resource "aws_instance" "web" {
  ami           = "ami-xxx"
  instance_type = "t2.micro"
  tags = {
    Name = "web"
  }
}
output "public_ip" {
  value = aws_instance.web.public_ip
}
\`\`\`

## State
- Remote state: S3 + DynamoDB (locking)
- Workspaces for env separation
`
  }
];
