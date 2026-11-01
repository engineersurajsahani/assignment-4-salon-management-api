# 💇 Salon Management API

A scalable RESTful API built with **Node.js**, **Express.js**, and **Supabase (PostgreSQL)** to manage salons, services, and user authentication with JWT security.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the Server](#running-the-server)
- [API Endpoints & Documentation](#-api-endpoints--documentation)
  - [Authentication](#1-authentication)
  - [Salons Management](#2-salons-management)
  - [Services Management](#3-services-management)
- [Database Schema](#-database-schema)
- [License](#-license)

---

## ✨ Features

- 🔐 **Authentication & Security**:
  - Secure user registration with **bcryptjs** password hashing.
  - JWT token generation upon login (1-hour expiration).
  - Reusable JWT authentication middleware for route protection.
- 🏬 **Salon Management (CRUD)**:
  - Create, view, update, and delete salon profiles.
  - Fields include salon name, city, address, and ratings.
- ✂️ **Salon Services Management (CRUD)**:
  - Add and manage salon-specific services.
  - Track service details including price, duration (mins), and real-time availability.
- 🗄️ **Supabase Database Integration**:
  - Direct integration with Supabase client for PostgreSQL operations.
  - Proper HTTP response codes and error handling.

---

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/) (v5)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & [bcryptjs](https://www.npmjs.com/package/bcryptjs)
- **Environment Handling**: [dotenv](https://www.npmjs.com/package/dotenv)
- **Development Tooling**: [nodemon](https://www.npmjs.com/package/nodemon)

---

## 📂 Project Architecture

```plaintext
assignment-4-salon-management-api/
├── Tejas_chavan_samaltman_150096725185/
│   ├── config/
│   │   └── supabase.js         # Supabase client setup
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT authentication verification middleware
│   ├── routes/
│   │   ├── authRoutes.js       # User register & login routes
│   │   └── salonRoutes.js      # Salon & service CRUD routes
│   ├── .env.example            # Environment variable template
│   ├── .gitignore              # Git ignore rules
│   ├── package.json            # Project dependencies & scripts
│   ├── README.md               # Project documentation
│   └── server.js               # Application entry point
└── Assignment 4.txt
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository and enter project directory**:
   ```bash
   git clone https://github.com/codedbytejas/assignment-4-salon-management-api.git
   cd assignment-4-salon-management-api/Tejas_chavan_samaltman_150096725185
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Environment Configuration

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=5050
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret_key
```

### Running the Server

- **Development Mode** (with auto-reload):
  ```bash
  npm run dev
  ```

- **Production Mode**:
  ```bash
  npm start
  ```

The server will start listening at `http://localhost:5050`.

---

## 📡 API Endpoints & Documentation

### Base URL: `http://localhost:5050/api`

---

### 1. Authentication

#### `POST /api/register`
Register a new user.
- **Request Body:**
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "message": "User registered successfully",
    "user": {
      "id": "uuid-here",
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
  ```

#### `POST /api/login`
Authenticate an existing user and receive a JWT token.
- **Request Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

---

### 2. Salons Management

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/salons` | Get a list of all registered salons |
| `GET` | `/api/salons/:id` | Fetch specific salon details by ID |
| `POST` | `/api/salons` | Create a new salon |
| `PUT` | `/api/salons/:id` | Update salon details by ID |
| `DELETE` | `/api/salons/:id` | Delete a salon by ID |

#### Create Salon Sample Request:
- **`POST /api/salons`**
  ```json
  {
    "name": "Luxe Hair & Spa",
    "city": "Mumbai",
    "address": "101 High Street, Bandra West",
    "rating": 4.8
  }
  ```

---

### 3. Services Management

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/services` | Get all available salon services |
| `GET` | `/api/services/:id` | Fetch service details by ID |
| `POST` | `/api/services` | Add a new service |
| `PUT` | `/api/services/:id` | Update an existing service |
| `DELETE` | `/api/services/:id` | Remove a service by ID |

#### Create Service Sample Request:
- **`POST /api/services`**
  ```json
  {
    "salonId": "salon-uuid-here",
    "serviceName": "Hair Styling & Spa",
    "price": 1200,
    "duration": 45,
    "isAvailable": true
  }
  ```

---

## 🗄️ Database Schema

### `users` table
- `id` (UUID / Primary Key)
- `username` (Text)
- `email` (Text, Unique)
- `password` (Hashed Text)
- `created_at` (Timestamp)

### `salons` table
- `id` (UUID / Primary Key)
- `name` (Text)
- `city` (Text)
- `address` (Text)
- `rating` (Numeric)
- `created_at` (Timestamp)

### `services` table
- `id` (UUID / Primary Key)
- `salonId` (UUID / Foreign Key -> salons.id)
- `serviceName` (Text)
- `price` (Numeric)
- `duration` (Integer, minutes)
- `isAvailable` (Boolean)
- `created_at` (Timestamp)

---

## 📄 License

This project is licensed under the ISC License.
