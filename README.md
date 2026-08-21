# Salon Management API

A RESTful Salon Management API built using Node.js, Express.js, Supabase, JWT Authentication, and Bcrypt.

The API provides functionality for managing salons, salon services, user registration and login, authentication, filtering, and CRUD operations.

## 🚀 Live Deployed Link:
https://salon-management-api-th4f.onrender.com/

## 🚀 Features

- User registration and login
- Password hashing using Bcrypt
- JWT-based authentication
- Protected API routes
- Salon CRUD operations
- Salon service management
- Search salons by city
- Get top 5 salons by rating
- Get available services
- Request validation
- Centralized error handling
- Request logging
- Supabase PostgreSQL database
- RESTful API architecture
- Deployment-ready for Render

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| Supabase | PostgreSQL database |
| bcryptjs | Password hashing |
| JSON Web Token | Authentication |
| dotenv | Environment variables |
| CORS | Cross-origin requests |
| Nodemon | Development server |

## 📁 Project Structure

    JUI_TAWDE_SAM_ALTMAN/
    │
    ├── config/
    │   └── supabase.js
    │
    ├── controllers/
    │   ├── authController.js
    │   ├── salonController.js
    │   └── serviceController.js
    │
    ├── middleware/
    │   ├── authMiddleware.js
    │   ├── errorHandler.js
    │   └── logger.js
    │
    ├── models/
    │   ├── userModel.js
    │   ├── salonModel.js
    │   └── serviceModel.js
    │
    ├── routes/
    │   ├── authRoutes.js
    │   ├── salonRoutes.js
    │   └── serviceRoutes.js
    │
    ├── .env
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── server.js

## ⚙️ Installation & Setup

### 1. Clone the Repository

    git clone <YOUR-GITHUB-REPOSITORY-URL>

Navigate into the project:

    cd JUI_TAWDE_SAM_ALTMAN

### 2. Install Dependencies

    npm install

## 🗄️ Supabase Setup

This project uses Supabase as the PostgreSQL database.

### 1. Create a Supabase Project

Go to:

https://supabase.com/

Create a new Supabase project.

### 2. Create Database Tables

Open:

Supabase Dashboard → SQL Editor → New Query

Run the following SQL:

    create table if not exists users (
        id uuid primary key default gen_random_uuid(),
        username text not null,
        email text unique not null,
        password text not null
    );

    create table if not exists salons (
        id uuid primary key default gen_random_uuid(),
        name text not null,
        city text not null,
        address text not null,
        rating numeric(2,1) default 0
    );

    create table if not exists services (
        id uuid primary key default gen_random_uuid(),
        "salonId" uuid not null,
        "serviceName" text not null,
        price numeric not null,
        duration text not null,
        "isAvailable" boolean default true,

        constraint fk_salon
            foreign key ("salonId")
            references salons(id)
            on delete cascade
    );

## 🔐 Environment Variables

Create a `.env` file in the project root:

    PORT=5000

    SUPABASE_URL=your_supabase_project_url
    SUPABASE_KEY=your_supabase_server_key

    JWT_SECRET=your_secret_key

Example:

    PORT=5000

    SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
    SUPABASE_KEY=your_supabase_key

    JWT_SECRET=salon_management_secret_key

IMPORTANT: Never commit `.env` to GitHub.

Your `.gitignore` should contain:

    node_modules/
    .env
    .DS_Store
    npm-debug.log*

## ▶️ Running the Application

### Development Mode

    npm run dev

### Production Mode

    npm start

The API runs locally on:

    http://localhost:5000

# 🧪 API Endpoints

## Base URL

    http://localhost:5000

# 🔑 Authentication

## Register User

    POST /register

### Request Body

    {
        "username": "jui",
        "email": "jui@example.com",
        "password": "123456"
    }

### Response

    {
        "message": "User registered successfully",
        "user": {
            "id": "user-id",
            "username": "jui",
            "email": "jui@example.com"
        }
    }

Passwords are securely hashed using Bcrypt before being stored.

## Login

    POST /login

### Request Body

    {
        "email": "jui@example.com",
        "password": "123456"
    }

### Response

    {
        "message": "Login successful",
        "token": "JWT_TOKEN",
        "user": {
            "id": "user-id",
            "username": "jui",
            "email": "jui@example.com"
        }
    }

The returned JWT token must be used for protected routes.

# 💇 Salon Endpoints

## Get All Salons

    GET /salons

Returns all salons.

## Get Salon by ID

    GET /salons/:id

Example:

    GET /salons/123e4567-e89b-12d3-a456-426614174000

## Create Salon

    POST /salons

### Authentication

Requires:

    Authorization: Bearer <JWT_TOKEN>

### Request Body

    {
        "name": "Luxury Glow Salon",
        "city": "Mumbai",
        "address": "Kharghar, Navi Mumbai",
        "rating": 4.8
    }

## Update Salon

    PUT /salons/:id

### Authentication

Requires JWT.

### Request Body

    {
        "name": "Luxury Glow Premium Salon",
        "rating": 4.9
    }

## Delete Salon

    DELETE /salons/:id

### Authentication

Requires JWT.

# ⭐ Additional Salon Endpoints

## Get Top 5 Salons

    GET /salons/top

Returns the five highest-rated salons.

## Get Salons by City

    GET /salons/city/:city

Example:

    GET /salons/city/Mumbai

# 💆 Service Endpoints

## Get Services of a Salon

    GET /salons/:id/services

Example:

    GET /salons/123e4567-e89b-12d3-a456-426614174000/services

## Create Service

    POST /salons/:id/services

### Authentication

Requires JWT.

### Request Body

    {
        "serviceName": "Hair Spa",
        "price": 1200,
        "duration": "40 min",
        "isAvailable": true
    }

## Update Service

    PUT /services/:id

### Authentication

Requires JWT.

### Request Body

    {
        "price": 1500,
        "isAvailable": true
    }

## Delete Service

    DELETE /services/:id

### Authentication

Requires JWT.

## Get Available Services

    GET /services/available

Returns services where `isAvailable` is true.

# 🔒 Authentication for Protected Routes

For protected endpoints, add the following header:

    Authorization: Bearer YOUR_JWT_TOKEN

Example:

    Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

Protected endpoints include:

    POST   /salons
    PUT    /salons/:id
    DELETE /salons/:id

    POST   /salons/:id/services

    PUT    /services/:id
    DELETE /services/:id

# 📊 HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Bad request / validation error |
| 401 | Unauthorized / invalid JWT |
| 404 | Resource not found |
| 500 | Internal server error |

# 🧪 Testing with Postman

The API can be tested using Postman.

Recommended testing order:

### 1. Register

    POST /register

### 2. Login

    POST /login

Copy the JWT token from the response.

### 3. Get Salons

    GET /salons

### 4. Create Salon

    POST /salons

Add:

    Authorization: Bearer <TOKEN>

### 5. Get Salon Services

    GET /salons/:id/services

### 6. Create Service

    POST /salons/:id/services

Add JWT authentication.

### 7. Update/Delete

Test the corresponding PUT and DELETE endpoints.

# 📝 Request Logging

Every incoming request is logged with:

- Timestamp
- HTTP method
- Request path

Example:

    [2026-08-21T10:30:15.000Z] GET /salons

# 🚨 Error Handling

The API includes centralized error handling and validation.

Examples of handled errors:

- Missing required fields
- Invalid rating
- Invalid price
- Invalid JWT
- Expired JWT
- Duplicate email
- Salon not found
- Service not found
- Invalid request routes

# ☁️ Deployment on Render

The API can be deployed using Render.

## Build Command

    npm install

## Start Command

    npm start

## Environment Variables

Add the following variables in Render:

    SUPABASE_URL
    SUPABASE_KEY
    JWT_SECRET

Render automatically provides the `PORT` environment variable.

The server uses:

    const PORT = process.env.PORT || 5000;

# 🌐 Production API

After deployment, replace the local URL:

    http://localhost:5000

with your Render URL:

    https://your-salon-api.onrender.com

Example:

    https://your-salon-api.onrender.com/salons

# 🔐 Security

The application follows basic backend security practices:

- Passwords are hashed using Bcrypt
- JWT authentication protects write operations
- Sensitive environment variables are stored in `.env`
- `.env` is excluded from Git
- Input validation is implemented
- Authentication errors return appropriate status codes

# 👩‍💻 Author

**Jui Sudhir Tawde**

B.Tech Computer Science Engineering

ITM Skills University

# 📌 Project Summary

The Salon Management API provides a complete backend solution for managing salons and their services. It demonstrates RESTful API development using Node.js and Express, database management using Supabase, secure authentication using JWT and Bcrypt, request validation, error handling, and deployment using Render.
