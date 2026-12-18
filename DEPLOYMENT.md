# MtaaMove Deployment Guide

This document describes how to deploy MtaaMove, a Digital Public Transport Information and Management System for Kenya.

## 1. Deployment Architecture

MtaaMove uses separate hosting services for its frontend and backend.

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://mtaa-move.vercel.app |
| Backend API | Render | https://mtaa-move.onrender.com |
| Database | Neon PostgreSQL | Managed PostgreSQL database |

## 2. Frontend Deployment — Vercel

The frontend is built with React, TypeScript, and Vite.

**Configuration:**
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`

**Environment variable:**

| Variable | Description |
|---|---|
| `VITE_BACKEND_URL` | Public URL of the deployed backend API |

Production value:

```env
VITE_BACKEND_URL=https://mtaa-move.onrender.com
```

To deploy:
1. Connect the GitHub repository to Vercel.
2. Set the root directory to `frontend`.
3. Configure the build command and output directory.
4. Add the production environment variable.
5. Deploy the application.

## 3. Backend Deployment — Render

The backend uses NestJS, TypeScript, Prisma ORM, and PostgreSQL.

**Configuration:**
- Root directory: `api`
- Build command: `npm install && npm run build`
- Start command: `node dist/src/main.js`

**Environment variables:**

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `DIRECT_URL` | Direct PostgreSQL connection string |
| `JWT_SECRET` | Secret used for JWT authentication |
| `NODE_ENV` | Set to `production` |
| `FRONTEND_URL` | Deployed frontend URL |
| `PORT` | Port assigned by the hosting platform, when required |

Do not commit actual database connection strings or JWT secrets to the repository.

To deploy:
1. Connect the GitHub repository to Render.
2. Create a Web Service.
3. Set the root directory to `api`.
4. Configure the build and start commands.
5. Add the required environment variables through the Render dashboard.
6. Deploy and check the service logs.

## 4. Database Deployment — Neon

MtaaMove uses PostgreSQL hosted on Neon.

The Prisma schema is located at:

`api/prisma/schema.prisma`

Database migrations are stored in:

`api/prisma/migrations/`

Configure the database connection variables in the backend hosting environment. Apply migrations using the project's Prisma migration workflow before deploying schema changes.

## 5. Cross-Origin Resource Sharing (CORS)

The backend must allow requests from the deployed frontend.

Set:

`FRONTEND_URL=https://mtaa-move.vercel.app`

The frontend must use the deployed backend URL through `VITE_BACKEND_URL`.

## 6. Deployment Verification

After deployment, verify:

- The frontend loads at https://mtaa-move.vercel.app.
- The backend responds at https://mtaa-move.onrender.com.
- User registration and login work.
- Authenticated frontend requests can reach the backend.
- Database-backed application features work.

**Hosting note:** Render free-tier services may sleep after periods of inactivity. The first request after inactivity may take longer while the service starts.

## 7. Security Notes

- Never commit `.env` files containing real credentials.
- Use hosting-platform environment settings for production secrets.
- Keep `.env.example` files limited to placeholder values.
- Use a strong, unique JWT secret in production.
- Restrict CORS to trusted frontend origins.
