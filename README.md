# Student Management System – Rolling Deployment CI/CD

## Project Overview

A Student Management System built using HTML, CSS, JavaScript and Node.js, deployed on AWS EC2 using Docker and GitHub Actions.

This project demonstrates an automated CI/CD pipeline with **Rolling Deployment, Health Checks, Nginx Load Balancing and Automatic Rollback**.

## Architecture

```text
          Developer
              |
              v
         GitHub Repo
              |
              v
        GitHub Actions
              |
       +------+------+
       |             |
    npm test     Docker Build
       |             |
       +------+------+
              |
              v
         Docker Hub
              |
              v
       Self-hosted Runner
           (AWS EC2)
              |
              v
      Rolling Deploy Script
              |
       +------+------+
       |             |
   API Instance 1  API Instance 2
     Port 8081       Port 8082
       |             |
       +------+------+
              |
              v
       Nginx Load Balancer
              |
              v
         MySQL Database
```

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Frontend |
| Node.js | Backend |
| MySQL | Database |
| Docker | Containerization |
| Docker Hub | Image Registry |
| GitHub Actions | CI/CD Automation |
| AWS EC2 | Application Hosting |
| Nginx | Load Balancing |
| Bash | Deployment Automation |
| Git & GitHub | Version Control |

## Project Structure

```text
Rolling-deployment/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── test/
│
├── frontend/
│
└── README.md
```

## CI/CD Pipeline

The GitHub Actions workflow automates the deployment process.

1. Developer pushes code to the main branch.
2. GitHub Actions workflow starts.
3. Node.js dependencies are installed.
4. Automated backend tests execute.
5. Docker image is built.
6. Image is tagged using the Git commit SHA.
7. Docker image is pushed to Docker Hub.
8. Self-hosted EC2 runner executes the deployment script.
9. Rolling deployment starts.

## Rolling Deployment Strategy

Two backend instances run simultaneously:

| Instance | Internal Port |
|---|---:|
| student-api-1 | 8081 |
| student-api-2 | 8082 |

Nginx distributes incoming requests between the healthy backend instances.

During deployment:

1. One backend instance is temporarily removed from the Nginx upstream.
2. The other backend continues serving requests.
3. The new Docker image starts on the removed instance.
4. Health check validates the new instance.
5. If healthy, the instance is added back to Nginx.
6. The second instance is updated using the same process.

This reduces application downtime during deployment.

## Health Check

Backend health endpoint:

```text
GET /health
```

Version endpoint:

```text
GET /version
```

Example health response:

```json
{
  "status": "healthy"
}
```

## Automatic Rollback

Automatic rollback protects the application when a new deployment fails.

Rollback process:

1. New Docker image is deployed.
2. Health check is performed.
3. If the new application fails, the failed container is removed.
4. Previous Docker image is started again.
5. Previous version health is checked.
6. If healthy, the previous version is restored to service.

### Rollback Testing Results

A controlled failure simulation was performed in an isolated test environment.

| Test | Result |
|---|---|
| Previous image available | PASS |
| Intentional failure image created | PASS |
| New container failure detected | PASS |
| Automatic rollback triggered | PASS |
| Previous image restored | PASS |
| Previous image health check | PASS |
| Production containers unaffected | PASS |

Previous test image restored:

```text
dbcfb484aca818a9be97a39c094b1fbbecad7b37
```

Production image remained:

```text
e4613201e91e8b42ae39b1a21807a1f06f7e152e
```

## AWS Infrastructure

Application hosting:

- AWS EC2 Ubuntu instance
- Docker Engine
- Self-hosted GitHub Actions Runner
- Nginx
- MySQL database
- Docker network: student-net

## Useful Commands

Check running containers:

```bash
docker ps
```

Check backend health:

```bash
curl http://localhost:8081/health
curl http://localhost:8082/health
```

Check backend version:

```bash
curl http://localhost/version
```

Check Nginx configuration:

```bash
sudo nginx -t
```

Check deployment script syntax:

```bash
sudo bash -n /usr/local/sbin/rolling-deploy.sh
```

## Project Learning Outcomes

- CI/CD pipeline implementation
- Docker image building and tagging
- GitHub Actions automation
- AWS EC2 deployment
- Self-hosted runner configuration
- Nginx load balancing
- Rolling deployment strategy
- Backend health monitoring
- Automatic rollback implementation
- Zero-downtime deployment concepts

## Author

Mukesh Sable

**Project:** Student Management System – Rolling Deployment CI/CD

**Repository:** [GitHub – Rolling-deployment](https://github.com/Mukeshsable/Rolling-deployment)
