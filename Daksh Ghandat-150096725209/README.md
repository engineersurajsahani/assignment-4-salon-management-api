# Salon Management API

A complete REST API for managing salons, their services and user accounts, built with **Node.js**, **Express.js** and **Supabase PostgreSQL**. Users can register and log in (JWT authentication), browse salons publicly, and create/update/delete salons and services with a valid token.

## Objective

To build a secure, well-structured backend REST API that demonstrates:

- CRUD operations on a PostgreSQL database hosted on Supabase
- User registration and login with bcrypt password hashing
- JWT-based route protection
- Input validation, sanitization and consistent error handling
- Clean separation of concerns (routes / controllers / models / middleware / utils / config)

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework for building the REST API |
| Supabase (PostgreSQL) | Cloud database |
| @supabase/supabase-js | Official client to talk to Supabase |
| bcryptjs | Hashing passwords securely |
| jsonwebtoken (JWT) | Generating and verifying auth tokens |
| dotenv | Loading environment variables from `.env` |
| Postman | Testing the API endpoints |
| nodemon | Auto-restarting the server during development |

## Features

- Register a new user (password stored as a bcrypt hash, never returned in responses)
- Login with email + password and receive a JWT
- Public endpoints: view all salons, one salon, top 5 salons, salons by city, salon services, available services
- Protected endpoints (JWT required): create/update/delete salons and services
- Validation of every input (email format, UUID format, rating range, price, etc.)
- Request logger that prints `[timestamp] METHOD /path` for every request
- Consistent JSON responses with proper HTTP status codes

## Project Structure

```
salon-management-api/
│
├── controllers/
│   ├── authController.js      # register + login logic
│   ├── salonController.js     # request/response logic for salons
│   └── serviceController.js   # request/response logic for services
│
├── middleware/
│   ├── authMiddleware.js      # verifies JWT, attaches req.user
│   └── loggerMiddleware.js    # logs method, path, timestamp
│
├── models/
│   ├── userModel.js           # Supabase queries for users
│   ├── salonModel.js          # Supabase queries for salons
│   └── serviceModel.js        # Supabase queries for services
│
├── routes/
│   ├── authRoutes.js          # POST /register, POST /login
│   ├── salonRoutes.js         # all /salons... endpoints
│   └── serviceRoutes.js       # all /services... endpoints
│
├── config/
│   └── supabase.js            # creates the shared Supabase client
│
├── utils/
│   └── validation.js          # validators + string sanitizers
│
├── .env                       # real secrets (NOT committed)
├── .env.example               # template with empty values
├── .gitignore                 # ignores node_modules and .env
├── package.json
├── server.js                  # app entry point
└── README.md
```

## Supabase Database Setup

1. Go to [https://supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor** from the left sidebar and click **New query**.
3. Paste and run the SQL below:

```sql
-- users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- salons table
CREATE TABLE salons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  rating NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "salonId" UUID NOT NULL REFERENCES salons(id) ON DELETE CASCADE,
  "serviceName" TEXT NOT NULL,
  price NUMERIC NOT NULL,
  duration TEXT,
  "isAvailable" BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

4. Get your credentials: **Project Settings → API**.
   - Copy the **Project URL** → this is `SUPABASE_URL`
   - Copy the **service_role secret key** → this is `SUPABASE_KEY`
5. Leave Row Level Security (RLS) disabled for these tables for this assignment — the backend connects with the service role key.

> Note: `id` columns are `UUID` generated automatically by PostgreSQL (`gen_random_uuid()`), so the API never sends an id when creating rows.

## Environment Variable Setup

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```
2. Fill in your own values:
   ```
   PORT=5000
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_KEY=your-service-role-key
   JWT_SECRET=any-long-random-string
   ```
3. Never commit `.env` — it is already listed in `.gitignore`. Use any long random string for `JWT_SECRET` (for example generated with `openssl rand -hex 32`).

## Installation Steps

```bash
cd salon-management-api
npm install
```

## How to Run

```bash
# production start
npm start

# development start (auto-restart with nodemon)
npm run dev
```

The server starts on `http://localhost:5000` (or the `PORT` from `.env`). You should see:

```
Salon Management API is running on http://localhost:5000
```

## API Endpoints

| # | Method | Endpoint | Description | Access |
|---|--------|----------|-------------|--------|
| 1 | GET | `/` | Welcome message | Public |
| 2 | POST | `/register` | Create a new user account | Public |
| 3 | POST | `/login` | Log in and receive a JWT | Public |
| 4 | GET | `/salons` | Get all salons | Public |
| 5 | GET | `/salons/:id` | Get one salon by UUID | Public |
| 6 | POST | `/salons` | Create a salon | JWT required |
| 7 | PUT | `/salons/:id` | Update a salon | JWT required |
| 8 | DELETE | `/salons/:id` | Delete a salon | JWT required |
| 9 | GET | `/salons/top` | Top 5 salons by rating | Public |
| 10 | GET | `/salons/city/:city` | Salons in a given city | Public |
| 11 | GET | `/salons/:id/services` | All services of a salon | Public |
| 12 | POST | `/salons/:id/services` | Add a service to a salon | JWT required |
| 13 | PUT | `/services/:id` | Update a service | JWT required |
| 14 | DELETE | `/services/:id` | Delete a service | JWT required |
| 15 | GET | `/services/available` | Only services where isAvailable = true | Public |

## Authentication Explanation

1. **Register:** the password is hashed with `bcryptjs` (`bcrypt.hash(password, 10)`) and only the hash is stored in the `users` table. The response never contains the password or hash.
2. **Login:** the server finds the user by email, then uses `bcrypt.compare(password, hash)` to check the password. If it matches, a JWT is signed with `jsonwebtoken` using `process.env.JWT_SECRET`, containing `{ id, email }`.
3. **Protected routes:** the client must send the header `Authorization: Bearer <JWT_TOKEN>`. The `authMiddleware` verifies the token; if valid, the decoded payload is attached to `req.user` and the request continues. If the token is missing/invalid/expired, the API responds with **401**.

## Postman Testing Instructions

### One-time setup

1. Start the server: `npm run dev`
2. In Postman create a new Collection called **Salon Management API**.
3. In the collection, go to the **Variables** tab and add:
   - `base_url` = `http://localhost:5000`
4. For every request below, set the URL as shown and use the **Body → raw → JSON** option where a body is needed.
5. For **protected** requests, open the **Authorization** tab, choose **Bearer Token**, and paste the token you received from `/login` (or simply add the header manually):
   ```
   Authorization: Bearer <JWT_TOKEN>
   ```

---

### 1. GET / (welcome)

- Method: `GET`, URL: `{{base_url}}/`
- Response `200`:
```json
{ "message": "Welcome to Salon APIs" }
```

### 2. POST /register

- Method: `POST`, URL: `{{base_url}}/register`
- Headers: `Content-Type: application/json`
- Body:
```json
{
  "username": "daksh",
  "email": "daksh@example.com",
  "password": "password123"
}
```
- Response `201`:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "0b8b2f5e-9c1a-4a7e-8f2b-6f1c2d3e4a5b",
    "username": "daksh",
    "email": "daksh@example.com"
  }
}
```
- Sending the same email again returns `400`:
```json
{ "success": false, "message": "Email is already registered" }
```

### 3. POST /login

- Method: `POST`, URL: `{{base_url}}/login`
- Body:
```json
{
  "email": "daksh@example.com",
  "password": "password123"
}
```
- Response `200`:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "0b8b2f5e-9c1a-4a7e-8f2b-6f1c2d3e4a5b",
      "username": "daksh",
      "email": "daksh@example.com"
    }
  }
}
```
- Copy the `token` value — you need it for every protected endpoint below.
- Wrong password returns `401`:
```json
{ "success": false, "message": "Invalid email or password" }
```

### 4. GET /salons

- Method: `GET`, URL: `{{base_url}}/salons`
- Response `200`:
```json
{
  "success": true,
  "count": 2,
  "data": [
    { "id": "...", "name": "Style Studio", "city": "Mumbai", "address": "Main Road", "rating": 4.5 },
    { "id": "...", "name": "Glow Salon", "city": "Pune", "address": "MG Road", "rating": 4.0 }
  ]
}
```

### 5. GET /salons/:id

- Method: `GET`, URL: `{{base_url}}/salons/<paste-a-salon-id-from-step-4>`
- Response `200`: single salon object inside `data`.
- Unknown UUID returns `404`:
```json
{ "success": false, "message": "Salon not found" }
```
- Malformed id returns `400`:
```json
{ "success": false, "message": "Invalid salon id format" }
```

### 6. POST /salons  🔒 protected

- Method: `POST`, URL: `{{base_url}}/salons`
- Authorization: **Bearer Token** (from login)
- Body:
```json
{
  "name": "Style Studio",
  "city": "Mumbai",
  "address": "Main Road",
  "rating": 4.5
}
```
- Response `201`:
```json
{
  "success": true,
  "message": "Salon created successfully",
  "data": { "id": "...", "name": "Style Studio", "city": "Mumbai", "address": "Main Road", "rating": 4.5 }
}
```
- Without a token you get `401`:
```json
{ "success": false, "message": "Access denied. No token provided." }
```

### 7. PUT /salons/:id  🔒 protected

- Method: `PUT`, URL: `{{base_url}}/salons/<salon-id>`
- Authorization: Bearer Token
- Body (send only the fields you want to change):
```json
{
  "rating": 4.8,
  "city": "Navi Mumbai"
}
```
- Response `200`: updated salon object with `"message": "Salon updated successfully"`.

### 8. DELETE /salons/:id  🔒 protected

- Method: `DELETE`, URL: `{{base_url}}/salons/<salon-id>`
- Authorization: Bearer Token
- Response `200`:
```json
{ "success": true, "message": "Salon deleted successfully" }
```
- Repeating it with the same id returns `404`:
```json
{ "success": false, "message": "Salon not found" }
```

### 9. GET /salons/top

- Method: `GET`, URL: `{{base_url}}/salons/top`
- Returns the top 5 salons ordered by rating (highest first), same shape as step 4.

### 10. GET /salons/city/:city

- Method: `GET`, URL: `{{base_url}}/salons/city/Mumbai`
- Case-insensitive match. Response `200` with matching salons.

### 11. GET /salons/:id/services

- Method: `GET`, URL: `{{base_url}}/salons/<salon-id>/services`
- Response `200`:
```json
{
  "success": true,
  "count": 1,
  "data": [
    { "id": "...", "salonId": "...", "serviceName": "Haircut", "price": 500, "duration": "40 min", "isAvailable": true }
  ]
}
```

### 12. POST /salons/:id/services  🔒 protected

- Method: `POST`, URL: `{{base_url}}/salons/<salon-id>/services`
- Authorization: Bearer Token
- Body:
```json
{
  "serviceName": "Haircut",
  "price": 500,
  "duration": "40 min",
  "isAvailable": true
}
```
- Response `201`:
```json
{
  "success": true,
  "message": "Service created successfully",
  "data": { "id": "...", "salonId": "...", "serviceName": "Haircut", "price": 500, "duration": "40 min", "isAvailable": true }
}
```
- If the salon does not exist you get `404`:
```json
{ "success": false, "message": "Salon not found" }
```

### 13. PUT /services/:id  🔒 protected

- Method: `PUT`, URL: `{{base_url}}/services/<service-id>`
- Authorization: Bearer Token
- Body (partial update allowed):
```json
{
  "price": 600,
  "isAvailable": false
}
```
- Response `200`: updated service object. Unknown id → `404`.

### 14. DELETE /services/:id  🔒 protected

- Method: `DELETE`, URL: `{{base_url}}/services/<service-id>`
- Authorization: Bearer Token
- Response `200`:
```json
{ "success": true, "message": "Service deleted successfully" }
```
- Unknown id → `404`:
```json
{ "success": false, "message": "Service not found" }
```

### 15. GET /services/available

- Method: `GET`, URL: `{{base_url}}/services/available`
- Returns only services where `isAvailable` is `true`.

---

## Example Request Bodies Summary

Register:
```json
{ "username": "daksh", "email": "daksh@example.com", "password": "password123" }
```

Create salon:
```json
{ "name": "Style Studio", "city": "Mumbai", "address": "Main Road", "rating": 4.5 }
```

Add service:
```json
{ "serviceName": "Haircut", "price": 500, "duration": "40 min", "isAvailable": true }
```

## HTTP Status Codes

| Code | Meaning | When it is used here |
|------|---------|----------------------|
| 200 | OK | Successful GET / PUT / DELETE |
| 201 | Created | Successful register, salon or service creation |
| 400 | Bad Request | Validation errors, duplicate email, malformed JSON/UUID |
| 401 | Unauthorized | Missing/invalid JWT, wrong login credentials |
| 404 | Not Found | Salon/service/route does not exist |
| 500 | Internal Server Error | Unexpected database/server failure |

## Error Handling

- Every Supabase call returns `{ data, error }`; each controller checks `error` before responding.
- Database error details are logged to the server console but **never** sent to the client — clients only get safe messages like `"Failed to fetch salons"`.
- All responses follow one consistent shape:
  ```json
  { "success": false, "message": "Salon not found" }
  ```
  ```json
  { "success": true, "data": [] }
  ```
- Invalid JSON bodies are caught by the central error handler in `server.js` and answered with `400`.
- Any unexpected thrown error is caught by the final error-handling middleware and answered with `500`.

## Author

**Daksh Ghandat**
College assignment — Salon Management API (Node.js · Express · Supabase · JWT)
