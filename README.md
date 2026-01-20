---
 
🚀 Blue-Green Deployment with Node.js, Nginx & Docker (Zero Downtime)
 
This project demonstrates a production-style Blue-Green Deployment strategy using Node.js, Nginx (Reverse Proxy), and Docker Compose, deployed on an AWS EC2 instance with zero downtime traffic switching.
 
 
---
 
📌 Problem Statement
 
In production environments, deploying a new version of an application should not interrupt users.
This project solves that by implementing Blue-Green Deployment, allowing instant traffic switching and rollback without service downtime.
 
 
---
 
🧠 Concepts Demonstrated
 
Blue-Green Deployment Strategy
 
Nginx as Reverse Proxy
 
Docker container networking
 
Zero-downtime configuration reload
 
Real-world DevOps deployment workflow
 
 
 
---
```
🏗️ Architecture Overview
 
User Browser
↓
EC2 Public IP :80
↓
Nginx (Reverse Proxy)
↓
Blue App (v1) OR Green App (v2)
 
Only one application version receives traffic at a time.
Traffic switching happens at the Nginx level, not by restarting applications.
``` 
 
---
```
📁 Project Structure
 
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
 
🚀 How to Run the Project
 
1️⃣ Clone Repository

```
git clone <your-repo-url>
cd blue-green-node-deployment

```
 
---
 
2️⃣ Start All Services

``` 
docker-compose up -d --build

```
 
This command:
 
Builds Blue and Green Node.js applications
 
Starts Nginx reverse proxy
 
Creates a private Docker network
 
Runs all services in detached mode
 
 
 
---
 
3️⃣ Access Application
 
Open in browser:

``` 
http://<EC2_PUBLIC_IP>

```
 
You should see the BLUE version (v1) running.
 
 
---
 
🔄 Zero-Downtime Deployment (Traffic Switch)
 
Step 1: Update Nginx Configuration
 
Edit the file:
 
nginx/nginx.conf
 
Change from:

``` 
server blue:3000;
 
#server green:3000;

```
 
To:

```
#server blue:3000;
 
server green:3000;

```
 
---
 
Step 2: Reload Nginx (No Downtime)

``` 
docker exec nginx nginx -s reload

``` 
 
---
 
✅ Result
 
Traffic instantly switches to GREEN version (v2)
 
No container restarts
 
No broken connections
 
Zero downtime deployment
 
 
 
---
 
⏪ Rollback Strategy
 
To rollback:
 
1. Switch Nginx config back to Blue
 
 
2. Reload Nginx again
 
 
 
Rollback completes in seconds.
 
 
---
 
🧪 Useful Commands
 
Check running containers:

``` 
docker ps

``` 

View logs:

``` 
docker logs nginx
docker logs blue
docker logs green

```

Stop all services:

``` 
docker-compose down

``` 
 
---
 
🏁 Outcome
 
Production-like deployment workflow
 
Zero downtime application releases
 
Simple and cost-effective solution
 
Strong DevOps portfolio project
 
 
 
---
 
📌 Future Enhancements
 
Health checks before traffic switching
 
Canary deployment
 
CI/CD using GitHub Actions
 
HTTPS with Let’s Encrypt
 
Monitoring and centralized logging
 
 
 
---
 
🙌 Author
 
Vishal Khairnar

 
---
