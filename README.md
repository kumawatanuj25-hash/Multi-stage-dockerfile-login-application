# Multi-Stage Docker Build – Login Application

A containerized login application with separate frontend and backend services, built using **Docker multi-stage builds**.

This project focuses on creating optimized Docker images by separating build-time dependencies from the final runtime environment.

## Project Overview

The application consists of two independent services:

- **Frontend:** Serves the login application through an Express server.
- **Backend:** Handles API requests, authentication, JWT-based authorization, and data persistence.

Each service has its own Dockerfile and can be built and run independently. Docker Compose is not used.

## Technologies Used

- Node.js
- Express.js
- Docker
- Docker Multi-Stage Builds
- JWT Authentication

## Project Structure

```text
dockerday2/
│
├── client/
│   ├── Dockerfile
│   └── ...
│
├── server/
│   ├── Dockerfile
│   ├── data/
│   └── ...
│
└── screenshots/
```

## Docker Implementation

Both frontend and backend use multi-stage Dockerfiles.

**Key concepts implemented:**

- Separate build and runtime stages.
- Reduced unnecessary dependencies in the final image.
- Independent containerization of frontend and backend.
- Environment variable configuration.
- Persistent backend data using Docker volumes.

## Build Docker Images

Run these commands from the project root:

```bash
docker build -t dockerday2-server:latest ./server

docker build -t dockerday2-client:latest ./client
```

## Run Containers

**1. Start the backend:**

```bash
docker run -d \
  --name app-server \
  -p 5000:5000 \
  --env-file ./server/.env \
  -v "${PWD}/server/data:/app/data" \
  dockerday2-server:latest
```

**2. Start the frontend:**

```bash
docker run -d \
  --name app-client \
  -p 8080:8080 \
  --env-file ./client/.env \
  dockerday2-client:latest
```

## Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:8080 |
| Backend Health Check | http://localhost:5000/api/health |

## Screenshots

Add screenshots of the application and Docker implementation below.

### Application

<img width="1600" height="860" alt="WhatsApp Image 2026-12-21 at 3 37 30 PM" src="https://github.com/user-attachments/assets/710fd96e-6132-489b-a163-d39ca21cfca6" />
Login
#######


### Backend Health Check

<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 3 39 33 PM" src="https://github.com/user-attachments/assets/9907bcfe-855f-4d2c-9d34-4cde7250d332" />


#### ITEMS #####
<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 3 40 02 PM" src="https://github.com/user-attachments/assets/daa0eebc-0222-4de4-a568-ca01876370ed" />

## Learning Outcomes

- Understanding Docker multi-stage builds.
- Writing separate Dockerfiles for frontend and backend.
- Building and running independent containers.
- Managing environment variables and persistent volumes.
- Understanding containerized application deployment.

---

**Project Focus:** Docker Multi-Stage Builds | Containerization | Frontend & Backend Deployment

Pipeline test - 12/22/2026 17:55:04
