# Finance Data Processing & Access Control API

Clean, production-ready REST API for managing users, roles, and financial records using Node.js, Express, MongoDB, JWT, and a layered (controllers → services → models) architecture.

## Features
- JWT auth with role-based access (`viewer`, `analyst`, `admin`)
- User lifecycle: register, login, activate/deactivate, assign roles (admin only)
- Financial records with filtering, pagination, and soft delete
- Dashboard summaries: totals, category breakdowns, monthly summary, recent activity
- Input validation (express-validator), centralized error handling, consistent responses

## Tech Stack
Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, express-validator, dotenv, morgan, cors.

## Setup
1) Install dependencies  
`npm install`

2) Copy environment template and fill values  
`cp .env.example .env`

3) Run the server  
`npm run dev` (nodemon) or `npm start`

Default port: `4000` (configurable via `PORT`). Ensure MongoDB is running and reachable at `MONGO_URI`.

Local testing reference: verified at `http://localhost:4001` (set `PORT` accordingly).

### Optional: seed a default admin
```
npm run seed:admin
```
Credentials default to `admin@example.com` / `admin123` (override with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env`).

## Project Structure
```
src/
  config/         # database connection
  controllers/    # request handlers (thin)
  services/       # business logic
  models/         # Mongoose schemas
  routes/         # route definitions
  middleware/     # auth, role, validation, error handling
  utils/          # helpers (responses, errors, constants)
  validators/     # express-validator rule sets
server.js         # app bootstrap
```

## API Routes
Base path: `/api`

`GET /api` — quick index of endpoints + role requirements (no auth).

### Auth
- `POST /api/auth/register` – register user (defaults role to viewer unless provided)
- `POST /api/auth/login` – login and receive JWT

### Users (Admin only)
- `GET /api/users` – list users (pagination: `page`, `limit`)
- `PATCH /api/users/:id/role` – set role (`viewer|analyst|admin`)
- `PATCH /api/users/:id/status` – set status (`active|inactive`)

### Records
- `GET /api/records` – list (roles: analyst, admin); filters: `category`, `type`, `startDate`, `endDate`, `page`, `limit`
- `POST /api/records` – create (admin)
- `PATCH /api/records/:id` – update (admin)
- `DELETE /api/records/:id` – soft delete (admin)

### Dashboard (viewer, analyst, admin)
- `GET /api/dashboard` – totals, category totals, monthly summary, recent activity (last 5)

## Request/Response Notes
- Send `Authorization: Bearer <token>` for protected endpoints.
- Successful responses share shape:  
`{ success: true, message, data, meta? }`
- Errors: `{ success: false, message, details? }`

## Validation
Input is validated with `express-validator`; validation errors return HTTP 422 with details.

## Soft Delete
Records are marked `isDeleted=true` and `deletedAt` timestamp; they are excluded from queries and dashboard metrics.

## Pagination
Use `page` (default 1) and `limit` (default 10, max 100) on listing endpoints; metadata returned in `meta`.

## Running Tests
Tests are not included; recommended next step is to add integration tests with supertest & an in-memory MongoDB server.

## Next Steps
- Add refresh tokens & password reset
- Introduce request-level caching for dashboard aggregates
- Add audit logs for record/user changes

## Assignment fit (Zorvyn FinTech Backend)
- **User & Role Management**: create/login users, assign roles, toggle status; enforced via `authMiddleware` + `roleMiddleware`.
- **Financial Records**: CRUD with filtering, pagination, soft delete (`isDeleted`/`deletedAt`).
- **Dashboard Summaries**: totals, category totals, monthly summary, recent activity endpoint.
- **Access Control**: viewer/analyst/admin enforced per route; inactive users blocked.
- **Validation & Errors**: express-validator + centralized ApiError with HTTP codes.
- **Persistence**: MongoDB via Mongoose; indexes for date/category/type/deleted.
- **Quality extras**: seed script for admin, `/api` index, health check, structured success/error response shapes.
