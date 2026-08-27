# Salon Management API

A RESTful API for managing **Salons**, **Services**, and **User Authentication**.

The project is built using **Node.js**, **Express.js**, **Supabase**, **JWT Authentication**, and **bcryptjs**.

## Deployed API

**Live URL:**

`https://assignment-4-salon-management-api.onrender.com/`

Example:

(https://assignment-4-salon-management-api.onrender.com/)

---

# Features

* User Registration
* User Login
* Password hashing using bcrypt
* JWT Authentication
* Protected API routes
* Salon CRUD operations
* Service CRUD operations
* Get top 5 salons by rating
* Filter salons by city
* Get available services
* Request logging middleware
* Input validation
* Error handling
* Supabase PostgreSQL database
* RESTful API architecture

---

# Technologies Used

* Node.js
* Express.js
* Supabase
* PostgreSQL
* bcryptjs
* jsonwebtoken
* dotenv
* nodemon
* Postman

---

# Project Structure

```text
salon-management-api/
│
├── controllers/
│   ├── authController.js
│   ├── salonController.js
│   └── serviceController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── loggerMiddleware.js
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
└── server.js
```

---

# Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Go to the project directory:

```bash
cd salon-management-api
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory:

```env
PORT=4000

SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_api_key

JWT_SECRET=your_secret_key
```

> Important: Do not upload your `.env` file or JWT secret to GitHub.

---

# Running the Project

For normal execution:

```bash
npm start
```

For development using Nodemon:

```bash
npm run dev
```

You can also directly run:

```bash
node server.js
```

The local server will run at:

```text
http://localhost:4000
```

---

# Authentication

Protected routes require a JWT token.

After logging in, copy the token and send it in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# API Endpoints

## 1. Welcome Route

### GET /

Returns a welcome message.

**Endpoint:**

```text
GET / 
```

Example:

```text
http://localhost:4000/
```

Response:

```json
{
    "message": "Welcome to Salon APIs"
}
```

---

# Authentication Endpoints

## 2. Register User

### POST /register

Registers a new user.

**Endpoint:**

```text
POST /register
```

Request Body:

```json
{
    "username": "Shankar",
    "email": "shankar@example.com",
    "password": "123456"
}
```

Success Response:

```json
{
    "message": "User registered successfully",
    "user": {
        "id": "user-uuid",
        "username": "Shankar",
        "email": "shankar@example.com"
    }
}
```

Status Code:

```text
201 Created
```

---

## 3. Login User

### POST /login

Logs in a user and generates a JWT token.

**Endpoint:**

```text
POST /login
```

Request Body:

```json
{
    "email": "shankar@example.com",
    "password": "123456"
}
```

Success Response:

```json
{
    "message": "Login successful",
    "token": "your-jwt-token"
}
```

Status Code:

```text
200 OK
```

---

# Salon Endpoints

## 4. Get All Salons

### GET /salons

Returns all salons.

```text
GET /salons
```

Example:

```text
http://localhost:4000/salons
```

Status Code:

```text
200 OK
```

---

## 5. Get Top 5 Salons

### GET /salons/top

Returns the top 5 salons ordered by rating.

```text
GET /salons/top
```

Status Code:

```text
200 OK
```

---

## 6. Get Salons by City

### GET /salons/city/:city

Returns salons from a specific city.

Example:

```text
GET /salons/city/Mumbai
```

Status Code:

```text
200 OK
```

---

## 7. Get Salon by ID

### GET /salons/:id

Returns a specific salon.

Example:

```text
GET /salons/your-salon-id
```

Status Code:

```text
200 OK
```

If the salon does not exist:

```json
{
    "message": "Salon not found"
}
```

Status Code:

```text
404 Not Found
```

---

## 8. Create Salon

### POST /salons

Creates a new salon.

**Authentication Required:** Yes

Header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Request Body:

```json
{
    "name": "Style Studio",
    "city": "Mumbai",
    "address": "Andheri West",
    "rating": 4.5
}
```

Status Code:

```text
201 Created
```

---

## 9. Update Salon

### PUT /salons/:id

Updates an existing salon.

**Authentication Required:** Yes

Example:

```text
PUT /salons/your-salon-id
```

Request Body:

```json
{
    "name": "Updated Salon",
    "city": "Thane",
    "address": "Kolshet Road",
    "rating": 4.8
}
```

Status Code:

```text
200 OK
```

---

## 10. Delete Salon

### DELETE /salons/:id

Deletes a salon.

**Authentication Required:** Yes

Example:

```text
DELETE /salons/your-salon-id
```

Status Code:

```text
200 OK
```

Response:

```json
{
    "message": "Salon deleted successfully"
}
```

---

# Service Endpoints

## 11. Get All Services of a Salon

### GET /salons/:id/services

Returns all services belonging to a salon.

Example:

```text
GET /salons/your-salon-id/services
```

Status Code:

```text
200 OK
```

---

## 12. Add Service

### POST /salons/:id/services

Adds a new service to a salon.

**Authentication Required:** Yes

Header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Request Body:

```json
{
    "serviceName": "Haircut",
    "price": 500,
    "duration": "40 min",
    "isAvailable": true
}
```

Status Code:

```text
201 Created
```

---

## 13. Get Available Services

### GET /services/available

Returns all currently available services.

```text
GET /services/available
```

Status Code:

```text
200 OK
```

---

## 14. Update Service

### PUT /services/:id

Updates a service.

**Authentication Required:** Yes

Example:

```text
PUT /services/your-service-id
```

Request Body:

```json
{
    "serviceName": "Premium Haircut",
    "price": 700,
    "duration": "60 min",
    "isAvailable": true
}
```

Status Code:

```text
200 OK
```

---

## 15. Delete Service

### DELETE /services/:id

Deletes a service.

**Authentication Required:** Yes

Example:

```text
DELETE /services/your-service-id
```

Status Code:

```text
200 OK
```

Response:

```json
{
    "message": "Service deleted successfully"
}
```

---

# Complete API Endpoint Summary

| Method | Endpoint               | Authentication | Description             |
| ------ | ---------------------- | -------------- | ----------------------- |
| GET    | `/`                    | No             | Welcome route           |
| POST   | `/register`            | No             | Register a new user     |
| POST   | `/login`               | No             | Login and generate JWT  |
| GET    | `/salons`              | No             | Get all salons          |
| GET    | `/salons/top`          | No             | Get top 5 salons        |
| GET    | `/salons/city/:city`   | No             | Get salons by city      |
| GET    | `/salons/:id`          | No             | Get salon by ID         |
| POST   | `/salons`              | Yes            | Create a salon          |
| PUT    | `/salons/:id`          | Yes            | Update a salon          |
| DELETE | `/salons/:id`          | Yes            | Delete a salon          |
| GET    | `/salons/:id/services` | No             | Get services of a salon |
| POST   | `/salons/:id/services` | Yes            | Add a service           |
| GET    | `/services/available`  | No             | Get available services  |
| PUT    | `/services/:id`        | Yes            | Update a service        |
| DELETE | `/services/:id`        | Yes            | Delete a service        |

---

# HTTP Status Codes

The API uses appropriate HTTP status codes:

| Status Code | Meaning                         |
| ----------- | ------------------------------- |
| `200`       | Request successful              |
| `201`       | Resource created successfully   |
| `400`       | Bad request or validation error |
| `401`       | Unauthorized or invalid token   |
| `404`       | Resource not found              |
| `500`       | Internal server error           |

---

# Database Structure

## Users

```text
id
username
email
password
created_at
```

Passwords are securely hashed using **bcryptjs** before being stored in Supabase.

---

## Salons

```text
id
name
city
address
rating
```

---

## Services

```text
id
salon_id
service_name
price
duration
is_available
```

Relationship:

```text
Salon
  │
  ├── Service 1
  ├── Service 2
  └── Service 3
```

One salon can have multiple services.

The `salon_id` field is a foreign key referencing the `salons` table.

---

# JWT Authentication Flow

```text
User Registers
      ↓
Password is hashed using bcrypt
      ↓
User is stored in Supabase
      ↓
User logs in
      ↓
Password is verified
      ↓
JWT token is generated
      ↓
User sends token in Authorization header
      ↓
Middleware verifies token
      ↓
Access to protected routes
```

---

# Request Logger

Every request is logged with:

* HTTP Method
* Request Path
* Timestamp

Example:

```text
[2026-08-24T10:30:00.000Z] GET /salons
```

---

# Deployment

The application is deployed using Render.

**Deployment URL:**

`[YOUR_RENDER_DEPLOYED_LINK](https://assignment-4-salon-management-api.onrender.com/)`

The environment variables are securely configured in Render and are not exposed in the GitHub repository.

---

# Testing

All API endpoints can be tested using:

* Postman
* Thunder Client
* curl

Example:

```bash
curl [YOUR_RENDER_DEPLOYED_LINK](https://assignment-4-salon-management-api.onrender.com/)/salons
```

---

# Author

**Shankar Mupanna**

B.Tech CSE – AI & ML

ITM Skills University

---

# License

This project was created for educational purposes as part of **Assignment 4: Salon Management API**.
