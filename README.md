
# Student Management System

## Project Overview

A simple Student Management System using HTML, CSS, JavaScript and Node.js.

## Project Structure

- frontend: Frontend application
- backend: Node.js API
- backend/test: Backend health tests

## Requirements

- Node.js 18+
- npm
- Docker

## Backend Setup

```bash
cd backend
npm install
```

## Run Tests

```bash
npm test
```

## Start Backend

```bash
npm start
```

Backend URL:

http://localhost:5000

Health Check:

http://localhost:5000/health

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Health check |
| GET | /api/students | Get students |
| POST | /api/students | Add student |
| DELETE | /api/students/:id | Delete student |

## Note

This starter project currently uses in-memory storage.
