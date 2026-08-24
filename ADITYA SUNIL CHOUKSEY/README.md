# Salon Management API

Assignment 4 — a RESTful API for **Salons**, **Services** and **User Authentication**, built on
Node.js + Express with **Supabase (PostgreSQL)** as the database, **bcryptjs** for password hashing
and **JWT** for protected routes.

---

## Tech stack

| Purpose | Package |
| --- | --- |
| HTTP server | `express` |
| Database | Supabase (PostgreSQL) via `@supabase/supabase-js` |
| Password hashing | `bcryptjs` |
| Authentication | `jsonwebtoken` |
| Environment config | `dotenv` |
| CORS | `cors` |

---

## Project structure

```
Assignment_4/
├── server.js                     # entry point: env check, DB check, listen, graceful shutdown
├── app.js                        # express app: middleware and route mounting
├── schema.sql                    # Supabase tables, indexes and RLS — run this first
├── seed.js                       # optional sample salons + services
├── postman_collection.json       # importable Postman collection
├── config/
│   └── supabase.js               # Supabase client + startup connection check
├── models/                       # all Supabase queries live here
│   ├── User.js
│   ├── Salon.js
│   └── Service.js
├── controllers/                  # validation + business rules + responses
│   ├── authController.js
│   ├── salonController.js
│   └── serviceController.js
├── routes/
│   ├── auth.js
│   ├── salons.js
│   └── services.js
├── middleware/
│   ├── authMiddleware.js         # verifies "Authorization: Bearer <token>"
│   ├── loggingMiddleware.js      # logs method, path, timestamp
│   └── errorMiddleware.js        # 404 handler + central error handler
└── utils/
    ├── ApiError.js               # error carrying an HTTP status
    ├── asyncHandler.js           # forwards async rejections to the error handler
    ├── validate.js               # shared field validators
    ├── dbError.js                # maps Postgres error codes to HTTP statuses
    └── response.js               # single response shape
```

---

## Setup

### 1. Install

```bash
npm install
```

### 2. Create the Supabase tables

Open your Supabase project → **SQL Editor** → **New query** → paste the contents of
[`schema.sql`](./schema.sql) → **Run**. It creates `users`, `salons` and `services` with UUID
primary keys, the salon → services foreign key (`on delete cascade`), rating/price check
constraints and indexes on `rating`, `city`, `salon_id` and `is_available`.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Then fill in `.env`:

| Variable | Where to get it |
| --- | --- |
| `SUPABASE_URL` | Supabase → Project Settings → Data API → Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API Keys → `service_role` |
| `JWT_SECRET` | Any long random string — `openssl rand -hex 32` |
| `JWT_EXPIRES_IN` | Token lifetime, defaults to `24h` |
| `PORT` | Defaults to `5000` |
| `CORS_ORIGIN` | Defaults to `*` |

`.env` is gitignored. The `service_role` key bypasses Row Level Security, so it must stay on the
server and never reach a browser.

### 4. (Optional) seed sample data

```bash
npm run seed
```

Inserts 6 salons across Pune, Mumbai and Bangalore with 12 services between them.

### 5. Run

```bash
npm start     # node server.js
npm run dev   # node --watch server.js
```

The server refuses to start if `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` or `JWT_SECRET` is
missing, and it pings Supabase once at boot so a bad key or a missing table fails immediately
rather than on the first request.

---

## Entities

**Salon** — `id` (UUID), `name`, `city`, `address`, `rating` (0–5)

**Service** — `id` (UUID), `salonId` (FK → salon), `serviceName`, `price`, `duration` (e.g. `"40 min"`), `isAvailable`

**User** — `id` (UUID), `username`, `email`, `password` (bcrypt hash, never returned by the API)

> Database columns are snake_case (`salon_id`, `service_name`, `is_available`) as is the Postgres
> convention; the models translate them to the camelCase names above, so the JSON API matches the
> spec exactly.

---

## API endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/register` | — | Register a user; password hashed with bcrypt, returns user + JWT |
| POST | `/login` | — | Log in with email + password, returns user + JWT |
| GET | `/me` | JWT | Current user for the supplied token |
| GET | `/` | — | Welcome route (`"Welcome to Salon APIs"`) |
| GET | `/health` | — | Uptime check |
| GET | `/salons` | — | All salons; `?page`, `?limit`, `?city`, `?minRating` |
| GET | `/salons/top` | — | Top 5 salons by rating (`?limit` to change the count) |
| GET | `/salons/city/:city` | — | Salons in a city, highest rated first |
| GET | `/salons/:id` | — | One salon |
| POST | `/salons` | JWT | Create a salon |
| PUT | `/salons/:id` | JWT | Update a salon (send only the fields you want changed) |
| DELETE | `/salons/:id` | JWT | Delete a salon; its services cascade |
| GET | `/salons/:id/services` | — | Services of a salon; `?isAvailable=true\|false` |
| POST | `/salons/:id/services` | JWT | Add a service to a salon |
| GET | `/services/available` | — | Available services across all salons; `?city`, `?maxPrice` |
| GET | `/services/:id` | — | One service |
| PUT | `/services/:id` | JWT | Update a service |
| DELETE | `/services/:id` | JWT | Delete a service |

`/salons/top`, `/salons/city/:city` and `/services/available` are registered **before** the
`/:id` routes so the id parameter does not swallow them.

---

## Authentication flow

1. `POST /register` → the password is hashed with bcrypt (10 salt rounds) and stored in Supabase.
2. `POST /login` → the submitted password is compared against the stored hash.
3. On success the server signs a JWT with `JWT_SECRET` containing `userId`, `username` and `email`.
4. Protected routes require the header `Authorization: Bearer <token>`.
5. `authMiddleware` verifies the token before the controller runs; an expired or malformed token
   returns `401`.

An unknown email and a wrong password both return the same `401 Invalid credentials`, so the API
does not reveal which accounts exist.

---

## Response format

Success:

```json
{
  "data": { "...": "..." },
  "message": "Salon created successfully",
  "status": 201
}
```

Error:

```json
{
  "error": "Salon not found",
  "status": 404
}
```

### Status codes

| Code | When |
| --- | --- |
| `200` | Successful read, update or delete |
| `201` | Resource created (`/register`, `POST /salons`, `POST /salons/:id/services`) |
| `400` | Missing/invalid field, non-UUID path parameter, empty update body, malformed JSON |
| `401` | Missing, malformed or expired token; invalid login credentials |
| `404` | Unknown route, or salon/service/user not found |
| `409` | Email or username already registered |
| `500` | Unexpected error or an unreachable/misconfigured database |

---

## Validation

Every write is validated in the controller before it reaches Supabase:

- **register** — `username` 3–50 chars and limited to letters, numbers, `.`, `_`, `-`; valid email
  format; password at least 6 characters; email and username must be unique.
- **salon** — `name` (2–100), `city`, `address` (5–255) required; `rating` numeric within 0–5.
- **service** — `serviceName` (2–100) and `price` (≥ 0) required; `duration` must start with a
  number, e.g. `"40 min"`; `isAvailable` must be a boolean, defaults to `true`.
- **path parameters** — `:id` must be a UUID, otherwise `400` rather than a database error.
- **strings** are trimmed and inner whitespace collapsed before being stored.
- On `PUT`, only the supplied fields are updated; a body with no usable field returns `400`.

All Supabase calls use `async/await` and go through a single `unwrap()` helper that converts
Postgres error codes (`23505` duplicate, `23503` foreign key, `22P02` bad type, …) into the right
HTTP status.

---

## Example requests

```bash
# Register
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"aditya","email":"aditya@example.com","password":"secret123"}'

# Login and capture the token
TOKEN=$(curl -s -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"aditya@example.com","password":"secret123"}' \
  | node -pe "JSON.parse(require('fs').readFileSync(0)).data.token")

# Create a salon
curl -X POST http://localhost:5000/salons \
  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Glow Beauty Lounge","city":"Pune","address":"12 FC Road","rating":4.8}'

# Add a service to it
curl -X POST http://localhost:5000/salons/<SALON_ID>/services \
  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"serviceName":"Haircut & Styling","price":700,"duration":"40 min","isAvailable":true}'

# Public reads
curl http://localhost:5000/salons/top
curl http://localhost:5000/salons/city/Pune
curl "http://localhost:5000/services/available?city=Pune&maxPrice=1000"
```

---

## Testing with Postman

Import `postman_collection.json`. Set `baseUrl` if the server is not on port 5000, then run
**Register** or **Login** first — both save the JWT into the `token` collection variable that every
protected request uses. **Create Salon** and **Create Service** save `salonId` and `serviceId` for
the requests that follow, so the folders can be run top to bottom. The collection also includes the
failure cases: missing token (401), missing fields (400), unknown id (404) and a bad `duration`.

---

## Request logging

Every request is logged twice — once on arrival and once when the response is sent:

```
[2026-08-24T09:15:02.114Z] POST /salons
[2026-08-24T09:15:02.114Z] POST /salons -> 201 (86ms)
```
