
# 🚀 Blue‑Green Deployment with Node.js, Nginx & Docker (Zero Downtime)

This project demonstrates a **production‑grade Blue‑Green Deployment** setup using **Node.js**, **Nginx (Reverse Proxy)**, and **Docker Compose**, deployed on AWS EC2 with **zero downtime** during version switches.

---

## 📌 Problem Statement

In real-world production environments, updating applications must **not impact users**.  
Blue‑Green Deployment solves this by running **two identical environments**:

- **Blue (current production version)**
- **Green (new version)**

Traffic is switched instantly using **Nginx**, ensuring:

✔ No downtime  
✔ No connection drops  
✔ Instant rollback capability  

---

## 🧠 Concepts Demonstrated

- Blue‑Green Deployment Strategy  
- Nginx Reverse Proxy  
- Dockerized Node.js apps  
- Zero‑downtime configuration reload  
- DevOps Deployment Workflow  
- AWS EC2 Hosting  

---

## 🏗️ Architecture Overview

```
User Browser
      │
      ▼
EC2 Public IP :80
      │
      ▼
Nginx Reverse Proxy
      │
      ├── Blue App (v1)
      └── Green App (v2)
```

Only **one environment** receives traffic at any moment.  
Traffic switching is done **only at Nginx level**, without restarting applications.

---

## 📁 Project Structure

```
blue-green-node-deployment/
├── app-blue/
│   ├── app.js
│   ├── package.json
│   ├── Dockerfile
│   └── views/
│       └── index.ejs
├── app-green/
│   ├── app.js
│   ├── package.json
│   ├── Dockerfile
│   └── views/
│       └── index.ejs
├── nginx/
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd blue-green-node-deployment
```

---

### 2️⃣ Start All Services

```bash
docker-compose up -d --build
```

This will:

- Build Blue & Green Node.js containers  
- Start Nginx reverse proxy  
- Create Docker network  
- Run everything in background  

---

### 3️⃣ Access the Application

Open in browser:

```
http://<EC2_PUBLIC_IP>
```

You should see the **Blue Version (v1)** running.

---

## 🔄 Zero‑Downtime Deployment (Traffic Switch)

### Step 1: Modify Nginx Configuration

Edit `nginx/nginx.conf`

**Switching from Blue → Green**

```nginx
#server blue:3000;
server green:3000;
```

**(Original)**

```nginx
server blue:3000;
#server green:3000;
```

---

### Step 2: Reload Nginx (No Downtime)

```bash
docker exec nginx nginx -s reload
```

✔ No container restarts  
✔ No downtime  
✔ Instant traffic switch  

---

## ⏪ Rollback Strategy

To revert to the previous version:

1. Change config back to Blue:
   ```nginx
   server blue:3000;
   #server green:3000;
   ```
2. Reload Nginx:
   ```bash
   docker exec nginx nginx -s reload
   ```

Rollback takes **seconds**.

---

## 🧪 Useful Commands

### Check Running Containers

```bash
docker ps
```

### View Logs

```bash
docker logs nginx
docker logs blue
docker logs green
```

### Stop All Services

```bash
docker-compose down
```

---

## 🏁 Outcome

By the end of this project, you achieve:

- Production-like deployment workflow  
- Zero downtime releases  
- Fast rollback mechanism  
- Dockerized micro environments  
- Strong DevOps portfolio project  

---

## 📌 Future Enhancements

- Health checks before switching traffic  
- Canary Deployments  
- CI/CD with GitHub Actions  
- HTTPS (Let’s Encrypt)  
- Monitoring & Centralized Logging  

---

## 🙌 Author

**Vishal Khairnar**  
DevOps & Cloud Enthusiast

---
