# 💇 Salon Management REST API — Assignment 4

A secure RESTful API for managing salons and user authentication built with **Node.js**, **Express.js**, **Supabase (PostgreSQL)**, and **JSON Web Tokens (JWT)**.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Environment Variables](#-environment-variables)
- [Getting Started](#-getting-started)
- [Authentication Workflow](#-authentication-workflow)
- [API Documentation](#-api-documentation)
  - [Public Endpoints](#1-public-endpoints)
  - [Authentication Endpoints](#2-authentication-endpoints)
  - [Salon Endpoints (CRUD)](#3-salon-endpoints-crud)
- [Status Codes & Error Handling](#-status-codes--error-handling)
- [Testing with cURL](#-testing-with-curl)

---

## 📖 Overview

This backend application provides complete CRUD (Create, Read, Update, Delete) functionality for managing salon listings, along with user registration and secure token-based authentication (JWT).

### ✨ Key Features
- **User Authentication**: Password hashing with `bcryptjs` and session tokens with `jsonwebtoken`.
- **Protected Routes**: Middleware-based route protection for write/update/delete operations.
- **Database Integration**: Cloud PostgreSQL database integration via `@supabase/supabase-js`.
- **Request Logging**: Built-in middleware logging timestamp, HTTP method, and requested endpoints.
- **RESTful Design**: Standard HTTP status codes and structured JSON response payloads.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime Environment |
| **Express.js (v5)** | Web Application Framework |
| **Supabase** | Cloud Database (PostgreSQL) |
| **JWT (`jsonwebtoken`)** | Token-based Authentication |
| **`bcryptjs`** | Password Hashing |
| **`dotenv`** | Environment Configuration |

---

## 📁 Project Structure

```text
salonapi/
├── config/
│   └── db.js              # Supabase client configuration
├── model/
│   └── salon.js           # Salon database queries & operations
├── router/
│   └── salonrouter.js     # Salon CRUD route handlers & JWT middleware
├── .env                   # Environment variables (secret)
├── package.json           # Project manifest & dependencies
├── package-lock.json      # Dependency lock file
├── README.md              # Project documentation
└── server.js              # Main application entry point & auth routes
```

---

## 🗄 Database Schema

The application connects to Supabase PostgreSQL with two primary tables:

### 1. `users` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` / `int` | Primary Key | Unique user identifier |
| `username` | `text` | Required | User display name |
| `email` | `text` | Unique, Required | User email address |
| `password` | `text` | Required | Bcrypt-hashed password |
| `created_at` | `timestamp` | Default `now()` | Registration timestamp |

### 2. `salons` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` / `int` | Primary Key | Unique salon identifier |
| `name` | `text` | Required | Salon business name |
| `city` | `text` | Required | City location |
| `address` | `text` | Required | Full physical address |
| `rating` | `numeric` | Required | Rating (e.g., 4.5) |
| `created_at` | `timestamp` | Default `now()` | Creation timestamp |

---

## ⚙️ Environment Variables

Create a `.env` file in the `salonapi` directory:

```env
PORT=4000
JWT_SECRET=your_jwt_secret_key_here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key_here
```

---

## 🚀 Getting Started

### 1. Navigate to Project Directory
```bash
cd "Pratik Swain Assignment 4/salonapi"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server
```bash
node server.js
```
The server will start listening on `http://localhost:4000` (or the configured `PORT`).

---

## 🔐 Authentication Workflow

1. **Register**: Send a `POST` request to `/register` with `username`, `email`, and `password`.
2. **Login**: Send a `POST` request to `/login` with `email` and `password`.
3. **Receive Token**: The API returns a signed JWT token valid for 1 hour.
4. **Authorize Requests**: For protected routes (`POST`, `PUT`, `DELETE` on `/salons`), include the token in the `Authorization` header:
   ```http
   Authorization: Bearer <your_jwt_token>
   ```

---

## 📡 API Documentation

### Base URL
```
http://localhost:4000
```

---

### 1. Public Endpoints

#### `GET /` — Welcome / Health Check
- **Access**: Public
- **Response** (`200 OK`):
```json
{
  "message": "Welcome to Salon APIs"
}
```

---

### 2. Authentication Endpoints

#### `POST /register` — User Registration
- **Access**: Public
- **Request Body**:
```json
{
  "username": "Pratik Swain",
  "email": "pratik@example.com",
  "password": "password123"
}
```
- **Success Response** (`201 Created`):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "a1b2c3d4-...",
    "username": "Pratik Swain",
    "email": "pratik@example.com"
  }
}
```
- **Error Response** (`400 Bad Request`):
```json
{
  "message": "Username, email and password are required"
}
```

---

#### `POST /login` — User Login
- **Access**: Public
- **Request Body**:
```json
{
  "email": "pratik@example.com",
  "password": "password123"
}
```
- **Success Response** (`200 OK`):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
- **Error Response** (`401 Unauthorized`):
```json
{
  "message": "Invalid email or password"
}
```

---

### 3. Salon Endpoints (CRUD)

#### `GET /salons` — Get All Salons
- **Access**: Public
- **Response** (`200 OK`):
```json
[
  {
    "id": 1,
    "name": "Urban Style Studio",
    "city": "Bhubaneswar",
    "address": "Saheed Nagar, Plot 123",
    "rating": 4.8
  },
  {
    "id": 2,
    "name": "Glamour Lounge",
    "city": "Cuttack",
    "address": "Badambadi Main Road",
    "rating": 4.5
  }
]
```

---

#### `GET /salons/:id` — Get Salon by ID
- **Access**: Public
- **URL Parameter**: `id` (Salon ID)
- **Success Response** (`200 OK`):
```json
{
  "id": 1,
  "name": "Urban Style Studio",
  "city": "Bhubaneswar",
  "address": "Saheed Nagar, Plot 123",
  "rating": 4.8
}
```
- **Error Response** (`404 Not Found`):
```json
{
  "message": "Salon not found"
}
```

---

#### `POST /salons` — Create New Salon
- **Access**: 🔒 Protected (Requires Bearer Token)
- **Headers**:
  - `Authorization: Bearer <TOKEN>`
  - `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "Elegance Hair & Spa",
  "city": "Bhubaneswar",
  "address": "Patia, Infocity Road",
  "rating": 4.9
}
```
- **Success Response** (`201 Created`):
```json
{
  "message": "Salon created successfully",
  "salon": [
    {
      "id": 3,
      "name": "Elegance Hair & Spa",
      "city": "Bhubaneswar",
      "address": "Patia, Infocity Road",
      "rating": 4.9
    }
  ]
}
```
- **Error Response** (`400 Bad Request`):
```json
{
  "message": "All fields are required"
}
```
- **Error Response** (`401 Unauthorized`):
```json
{
  "message": "Token required"
}
```

---

#### `PUT /salons/:id` — Update Salon
- **Access**: 🔒 Protected (Requires Bearer Token)
- **Headers**:
  - `Authorization: Bearer <TOKEN>`
  - `Content-Type: application/json`
- **URL Parameter**: `id` (Salon ID)
- **Request Body**:
```json
{
  "name": "Elegance Luxury Spa",
  "city": "Bhubaneswar",
  "address": "Patia, Infocity Road",
  "rating": 5.0
}
```
- **Success Response** (`200 OK`):
```json
{
  "message": "Salon updated successfully",
  "salon": [
    {
      "id": 3,
      "name": "Elegance Luxury Spa",
      "city": "Bhubaneswar",
      "address": "Patia, Infocity Road",
      "rating": 5.0
    }
  ]
}
```

---

#### `DELETE /salons/:id` — Delete Salon
- **Access**: 🔒 Protected (Requires Bearer Token)
- **Headers**:
  - `Authorization: Bearer <TOKEN>`
- **URL Parameter**: `id` (Salon ID)
- **Success Response** (`200 OK`):
```json
{
  "message": "Salon deleted successfully"
}
```
- **Error Response** (`401 Unauthorized`):
```json
{
  "message": "Invalid token"
}
```

---

## 🚦 Status Codes & Error Handling

| HTTP Status Code | Meaning | When It Is Used |
|---|---|---|
| `200 OK` | Success | Successful GET, PUT, DELETE, and Login operations |
| `201 Created` | Created | Successful POST operations (User Registration, Create Salon) |
| `400 Bad Request` | Client Error | Missing required fields or failed registration validation |
| `401 Unauthorized` | Auth Error | Missing token, invalid token, or wrong login credentials |
| `404 Not Found` | Not Found | Requested salon ID does not exist |
| `500 Internal Server Error` | Server Error | Database or unhandled server exceptions |

---

## 🧪 Testing with cURL

### 1. Register a user:
```bash
curl -X POST http://localhost:4000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"Pratik","email":"pratik@test.com","password":"mypassword"}'
```

### 2. Login:
```bash
curl -X POST http://localhost:4000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"pratik@test.com","password":"mypassword"}'
```

### 3. Get all salons:
```bash
curl -X GET http://localhost:4000/salons
```

### 4. Create a salon with token:
```bash
curl -X POST http://localhost:4000/salons \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"name":"Stylers","city":"Bhubaneswar","address":"Chandrasekharpur","rating":4.7}'
```

Deploy Link:-https://assignment-4-salon-management-api-8rg4.onrender.com/
