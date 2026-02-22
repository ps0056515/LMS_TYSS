# Deploy Training Platform to Alibaba Cloud

Get a public URL for your SkillForge training platform on Alibaba Cloud. Two options:

| Option | Best for | Complexity |
|--------|----------|------------|
| **A. ECS + Manual** | Quick start, full control | Medium |
| **B. Docker** | Clean, repeatable, works with Container Service | Low |

---

## Prerequisites

- Alibaba Cloud account
- ECS instance with **public IP** (Ubuntu 22.04 or Alibaba Cloud Linux 3 recommended)
- Security group: allow **port 22 (SSH)** and **port 5000** (or your chosen port)

---

## Option A: ECS Manual Deployment

### 1. Create ECS Instance

1. Log in to [Alibaba Cloud Console](https://ecs.console.aliyun.com/)
2. Create ECS instance:
   - Region: Choose nearest to your users (e.g. India)
   - OS: **Ubuntu 22.04** or **Alibaba Cloud Linux 3**
   - Instance type: 2 vCPU, 4 GiB RAM minimum
   - Assign **Public IP** or **Elastic IP**
3. Security group: Add inbound rules:
   - Port 22 (SSH)
   - Port 5000 (HTTP)
   - Later: Port 443 for HTTPS

### 2. Connect via SSH

```bash
ssh root@YOUR_PUBLIC_IP
# Or: ssh ubuntu@YOUR_PUBLIC_IP  (if using ubuntu user)
```

### 3. Install Node.js (NVM)

```bash
# Git
apt update && apt install -y git

# NVM
git clone https://gitee.com/mirrors/nvm.git ~/.nvm
cd ~/.nvm && git checkout `git describe --abbrev=0 --tags`
echo ". ~/.nvm/nvm.sh" >> ~/.bashrc
source ~/.bashrc

# Node.js 20 LTS
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node
nvm install 20
nvm use 20
```

### 4. Clone and Deploy

```bash
cd /opt  # or /home/ubuntu
git clone https://github.com/YOUR_USERNAME/training-platformv0.1.git
cd training-platformv0.1
```

### 5. Configure Environment

```bash
cd backend
cp .env.example .env   # if you have one
# Edit .env with your secrets (ANTHROPIC_API_KEY, JWT_SECRET, etc.)
nano .env
```

Required env vars:
```
PORT=5000
JWT_SECRET=your-secure-random-string
ANTHROPIC_API_KEY=your-key-if-using-ai
```

### 6. Build Frontend and Start

```bash
cd /opt/training-platformv0.1/frontend
npm ci
npm run build

cd /opt/training-platformv0.1/backend
npm ci --omit=dev
npm start
```

### 7. Run as Service (pm2)

```bash
npm install -g pm2
cd /opt/training-platformv0.1/backend
pm2 start server.js --name skillforge
pm2 save
pm2 startup  # Run the command it outputs
```

### 8. Open Port in Security Group

In Alibaba Cloud Console → ECS → Security Groups → Your instance's SG:

- Add inbound rule: **Custom TCP**, Port **5000**, Source **0.0.0.0/0** (or restrict for security)

### 9. Test

Open `http://YOUR_PUBLIC_IP:5000` in a browser.

---

## Option B: Docker Deployment

### 1. Build and Run Locally (Test)

```powershell
# From project root
docker build -t skillforge .
docker run -p 5000:5000 -e JWT_SECRET=your-secret -e ANTHROPIC_API_KEY=your-key skillforge
```

### 2. Push to Alibaba Container Registry (ACR)

```bash
# Log in to ACR (Alibaba Cloud Console → Container Registry)
docker login --username=YOUR_ACR_USER registry.cn-HANGZHOU.aliyuncs.com

# Tag and push (replace with your ACR namespace/repo)
docker tag skillforge registry.cn-HANGZHOU.aliyuncs.com/YOUR_NAMESPACE/skillforge:latest
docker push registry.cn-HANGZHOU.aliyuncs.com/YOUR_NAMESPACE/skillforge:latest
```

### 3. Deploy on ECS with Docker

```bash
# On your ECS instance
docker pull registry.cn-HANGZHOU.aliyuncs.com/YOUR_NAMESPACE/skillforge:latest
docker run -d -p 5000:5000 --name skillforge \
  -e JWT_SECRET=your-secret \
  -e ANTHROPIC_API_KEY=your-key \
  --restart unless-stopped \
  registry.cn-HANGZHOU.aliyuncs.com/YOUR_NAMESPACE/skillforge:latest
```

### 4. Or use Alibaba Container Service (ACK)

Create a Deployment and Service in Kubernetes, pulling from your ACR.

---

## HTTPS (Recommended for Production)

### Option 1: Nginx + Let's Encrypt

```bash
apt install -y nginx certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com
```

Configure Nginx to proxy to `http://localhost:5000`.

### Option 2: Alibaba Cloud SSL Certificate

1. Buy or apply for free SSL cert in Alibaba Cloud
2. Install on ECS or use **Application Load Balancer (SLB)** with HTTPS termination

---

## Quick Reference

| Item | Value |
|------|-------|
| **App port** | 5000 |
| **Health check** | `http://YOUR_IP:5000/health` |
| **API base** | `http://YOUR_IP:5000/api` |
| **Secrets** | Never commit `.env`; use env vars on server |

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Can't access from browser | Check security group allows port 5000 |
| App stops after SSH exit | Use `pm2` or `docker run -d` |
| Frontend 404 | Ensure `frontend/build` exists; backend serves it |
| Database errors | SQLite file in `backend/data/`; ensure writable |
