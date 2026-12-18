# MtaaMove

**Digital Public Transport Information and Management System for Kenya**

MtaaMove is a web-based platform designed to improve access to public transport information and support the management of public transport operations in Kenya. It brings passengers and public transport operators into one system for accessing route information, reporting fares, managing transport resources, and submitting complaints.

## Live Application

| Component | Link |
|---|---|
| Frontend application | https://mtaa-move.vercel.app |
| Backend API | https://mtaa-move.onrender.com |
| Source code | https://github.com/Pan-koz/Mtaa-move |

> **Hosting note:** The backend is hosted on Render's free tier and may take some time to respond after periods of inactivity.

## Application Screenshots

### Landing Page
![MtaaMove landing page](docs/screenshots/landing-page.png)

### Routes and Fare Information
![MtaaMove routes and fare information](docs/screenshots/routes-and-fares.png)

### System Admin Dashboard
![MtaaMove system admin dashboard](docs/screenshots/admin-dashboard.png)

## Project Objectives

- Improve access to public transport route and SACCO information.
- Give passengers a way to report fares and transport-related complaints.
- Support SACCO administrators in managing vehicles and drivers.
- Provide system administrators with tools for overseeing platform information.
- Improve transparency and accessibility of public transport information.

## Key Features

### Passenger functionality
- User registration and login.
- Browse available routes and SACCO information.
- View route information and stages.
- Submit fare reports.
- View submitted fare reports.
- Submit and track complaints.

### SACCO administration
- Manage SACCO information.
- Register and manage vehicles.
- Register and manage drivers.
- View and manage complaints associated with transport operations.

### System administration
- System administrator access.
- Manage SACCO records and route information.
- Access administrative information and analytics.

*Available functionality depends on the authenticated user's role and the permissions implemented in the application.*

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Data fetching | TanStack React Query |
| Forms and validation | React Hook Form, Zod |
| Backend | NestJS 12, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma 7 |
| Authentication | JWT, Passport, bcryptjs |
| Request validation | class-validator, class-transformer |
| Backend testing | Vitest, Supertest |
| Backend linting | Oxlint |
| Frontend linting | ESLint |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| Database hosting | Neon |

## System Architecture

MtaaMove follows a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend communicates with the NestJS backend through HTTP REST API requests.
3. The backend processes requests, applies application logic, and interacts with PostgreSQL through Prisma.
4. PostgreSQL stores user, SACCO, vehicle, driver, route, fare-report, and complaint information.

```text
                    USERS
                      |
                      v
             REACT FRONTEND
                (Vercel)
                      |
                 REST API
                      |
                      v
              NESTJS BACKEND
                (Render)
                      |
                 PRISMA ORM
                      |
                      v
              POSTGRESQL DB
                  (Neon)
```

## Database Design

The database uses PostgreSQL and Prisma ORM.

The schema defines nine relational models:

| Model | Purpose |
|---|---|
| User | Stores user accounts and roles |
| Sacco | Stores public transport SACCO information |
| Vehicle | Stores vehicle details and status |
| Driver | Stores driver information |
| Route | Stores transport route information |
| SaccoRoute | Links SACCOs to routes |
| Stage | Stores ordered stages along a route |
| FareReport | Stores passenger-submitted fare reports |
| Complaint | Stores passenger complaints |

### Enums

The schema defines four enums:

- `UserRole`: PASSENGER, SACCO_ADMIN, SYSTEM_ADMIN
- `VehicleStatus`: ACTIVE, INACTIVE, UNDER_MAINTENANCE
- `ComplaintType`: OVERCHARGING, MISCONDUCT, SAFETY, OTHER
- `ComplaintStatus`: PENDING, UNDER_REVIEW, RESOLVED, REJECTED

The schema uses UUID primary keys, foreign-key relationships, unique constraints, and indexes to support relational integrity and common queries.

## Backend API Overview

The backend exposes REST endpoints through NestJS controllers.

| Resource | Method | Endpoint | Purpose |
|---|---|---|---|
| Authentication | POST | `/auth/register` | Register a user |
| Authentication | POST | `/auth/login` | Authenticate a user |
| Authentication | POST | `/auth/create-sacco-admin` | Create a SACCO administrator |
| Authentication | GET | `/auth/profile` | Retrieve authenticated profile |
| SACCOs | GET | `/saccos/directory` | Public SACCO directory |
| SACCOs | POST | `/saccos` | Create a SACCO |
| SACCOs | GET | `/saccos` | List SACCOs |
| SACCOs | GET | `/saccos/:id` | Retrieve a SACCO |
| SACCOs | PATCH | `/saccos/:id` | Update a SACCO |
| Routes | GET | `/routes` | List routes |
| Routes | GET | `/routes/:id` | Retrieve route details |
| Routes | POST | `/routes` | Create a route |
| Routes | PATCH | `/routes/:id` | Update a route |
| Routes | POST | `/routes/:id/stages` | Add a route stage |
| Vehicles | POST | `/vehicles` | Register a vehicle |
| Vehicles | GET | `/vehicles` | List vehicles |
| Vehicles | GET | `/vehicles/:id` | Retrieve a vehicle |
| Vehicles | PATCH | `/vehicles/:id` | Update a vehicle |
| Drivers | POST | `/drivers` | Register a driver |
| Drivers | GET | `/drivers` | List drivers |
| Drivers | GET | `/drivers/:id` | Retrieve a driver |
| Drivers | PATCH | `/drivers/:id` | Update a driver |
| Fare reports | GET | `/fare-reports` | List fare reports |
| Fare reports | POST | `/fare-reports` | Submit a fare report |
| Fare reports | GET | `/fare-reports/route/:routeId` | Retrieve reports for a route |
| Fare reports | GET | `/fare-reports/my-reports` | Retrieve a user's reports |
| Complaints | POST | `/complaints` | Submit a complaint |
| Complaints | GET | `/complaints/my-complaints` | Retrieve a user's complaints |
| Complaints | GET | `/complaints` | List complaints |
| Complaints | PATCH | `/complaints/:id/status` | Update complaint status |

Authenticated endpoints require the appropriate authentication and authorization where implemented.

## Project Structure

```text
Mtaa-move/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   ├── complaints/
│   │   ├── drivers/
│   │   ├── fare-reports/
│   │   ├── prisma/
│   │   ├── routes/
│   │   ├── saccos/
│   │   ├── users/
│   │   ├── vehicles/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   └── types/
│   ├── .env.example
│   └── package.json
├── CONTRIBUTIONS.md
├── DEPLOYMENT.md
└── README.md
```

## Local Development Setup

### Prerequisites

Install the following:

- Node.js and npm
- PostgreSQL database or a Neon PostgreSQL database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Pan-koz/Mtaa-move.git
cd Mtaa-move
```

### 2. Configure the backend

```bash
cd api
npm install
```

Create a local environment file based on the example:

```bash
cp .env.example .env
```

Configure the following variables in `api/.env`:

```env
DATABASE_URL="your-postgresql-connection-string"
DIRECT_URL="your-direct-postgresql-connection-string"
JWT_SECRET="your-long-random-secret"
PORT=3000
```

Replace the example values with your own local configuration. Do not commit `.env`.

Generate the Prisma client and apply the existing migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

Start the backend in development mode:

```bash
npm run start:dev
```

The backend runs on `http://localhost:3000` unless configured otherwise.

### 3. Configure the frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create the frontend environment file:

```bash
cp .env.example .env
```

Configure:

```env
VITE_BACKEND_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal.

## Testing and Quality Checks

### Backend

Run unit tests:

```bash
cd api
npm test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Run linting:

```bash
npm run lint
```

Build the backend:

```bash
npm run build
```

### Frontend

Run linting:

```bash
cd frontend
npm run lint
```

Build the frontend:

```bash
npm run build
```

### Current verification results

The following checks have been run successfully during project preparation:

| Check | Result |
|---|---|
| Backend build | Passed |
| Backend lint | Passed — zero warnings and errors |
| Backend unit tests | Passed — 9 tests |
| Backend E2E tests | Passed — 1 root-endpoint test |
| Frontend build | Passed |
| Frontend lint | Passed |

**Testing scope:** The current backend unit tests primarily verify service and controller instantiation with mocks. The existing E2E test checks the root endpoint. These results do not represent comprehensive business-logic, authorization, or full user-journey coverage. The frontend currently has no dedicated automated test script.

## Environment Variables and Security

- Keep real credentials in local `.env` files or hosting-platform environment settings.
- Never commit database connection strings or JWT secrets.
- Use `.env.example` files as configuration templates.
- Use a strong, unique JWT secret in production.
- Configure CORS to allow only trusted frontend origins.

## Deployment

The frontend is deployed on Vercel, the backend on Render, and the PostgreSQL database on Neon.

For deployment configuration and instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

## Team Contributions

MtaaMove was developed by:

- **Salim Panyako** — Backend development.
- **Caroline Onyango** — Frontend development.

See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for the contribution breakdown.

## Project Status

MtaaMove has a deployed frontend and backend with database integration and core application workflows.

Further improvements include expanding automated test coverage, strengthening end-to-end verification, and continuing to improve the platform's usability and operational capabilities.
