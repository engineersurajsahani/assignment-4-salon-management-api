# Salon Management API

A RESTful Salon Management API built using Node.js, Express.js, Supabase, JWT Authentication, and bcryptjs.

This project was developed as part of Assignment 4: Salon Management API.

## Project Overview

The Salon Management API provides backend functionality for managing salons, salon services, and user authentication.

The API uses Supabase as the database and provides secure authentication using bcryptjs for password hashing and JWT for authorization.

## Technologies Used

- Node.js
- Express.js
- Supabase
- @supabase/supabase-js
- bcryptjs
- JSON Web Token (JWT)
- dotenv
- CORS
- Nodemon

## Features

- User registration
- Secure password hashing using bcrypt
- User login with JWT authentication
- Protected API routes
- Salon management
- Salon service management
- Top-rated salons
- Filter salons by city
- Filter available services
- Request logging middleware
- Input validation
- Proper HTTP status codes
- Error handling
- Supabase database integration
- RESTful API structure

## Database Structure

### Users

| Field | Type | Description |
|---|---|---|
| id | UUID | Unique user ID |
| username | String | User name |
| email | String | User email |
| password | String | Bcrypt hashed password |

### Salons

| Field | Type | Description |
|---|---|---|
| id | UUID | Unique salon ID |
| name | String | Salon name |
| city | String | Salon city |
| address | String | Salon address |
| rating | Number | Salon rating |

### Services

| Field | Type | Description |
|---|---|---|
| id | UUID | Unique service ID |
| salonId | UUID | Foreign key referencing salon |
| serviceName | String | Name of the service |
| price | Number | Service price |
| duration | String | Service duration |
| isAvailable | Boolean | Service availability |

## Authentication

The API uses JWT-based authentication.

### Registration Flow

1. User registers using `/register`.
2. Password is hashed using bcrypt.
3. Hashed password is stored in Supabase.
4. User information is returned without exposing the password.

### Login Flow

1. User logs in using `/login`.
2. Backend finds the user by email.
3. Password is verified using bcrypt.
4. A JWT token is generated after successful authentication.
5. The JWT token is used to access protected routes.

Protected routes use:

```text
Authorization: Bearer <token>
```

## API Endpoints

### Welcome

**GET /**

Returns a welcome message.

Response:

```json
{
  "message": "Welcome to Salon APIs"
}
```

### Authentication

**POST /register**

Registers a new user.

Request body:

```json
{
  "username": "Pallavi",
  "email": "pallavi@gmail.com",
  "password": "123456"
}
```

**POST /login**

Logs in an existing user and returns a JWT token.

Request body:

```json
{
  "email": "pallavi@gmail.com",
  "password": "123456"
}
```

### Salon Endpoints

**GET /salons**

Returns all salons.

**GET /salons/:id**

Returns a salon using its UUID.

**POST /salons**

Creates a new salon.

JWT authentication is required.

Request body:

```json
{
  "name": "Glow Beauty Salon",
  "city": "Mumbai",
  "address": "Andheri West, Mumbai",
  "rating": 4.5
}
```

**PUT /salons/:id**

Updates an existing salon.

JWT authentication is required.

**DELETE /salons/:id**

Deletes a salon.

JWT authentication is required.

### Service Endpoints

**GET /salons/:id/services**

Returns all services belonging to a specific salon.

**POST /salons/:id/services**

Adds a service to a salon.

JWT authentication is required.

Request body:

```json
{
  "serviceName": "Haircut",
  "price": 500,
  "duration": "40 min",
  "isAvailable": true
}
```

**PUT /services/:id**

Updates service details.

JWT authentication is required.

**DELETE /services/:id**

Deletes a service.

JWT authentication is required.

### Additional Endpoints

**GET /salons/top**

Returns the top 5 salons based on rating.

**GET /salons/city/:city**

Returns salons filtered by city.

Example:

```text
GET /salons/city/Mumbai
```

**GET /services/available**

Returns all services where `isAvailable` is true.

## Project Structure

```text
Pallavi_sarovar_SamAltman4/
└── Salon_api/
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
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── server.js
```

## Environment Variables

Create a `.env` file inside the `Salon_api` folder.

```env
PORT=5000
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SECRET_KEY
JWT_SECRET=YOUR_JWT_SECRET
```

The `.env` file contains sensitive credentials and should never be uploaded to GitHub.

The `.gitignore` file contains:

```text
node_modules/
.env
```

## Installation

Clone the repository:

```bash
git clone https://github.com/pallavi-676/assignment-4-salon-management-api.git
```

Navigate to the API folder:

```bash
cd assignment-4-salon-management-api/Pallavi_sarovar_SamAltman4/Salon_api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and add the required Supabase and JWT credentials.

## Running the API

Start the server:

```bash
npm start
```

For development using Nodemon:

```bash
npm run dev
```

The API runs on:

```text
http://127.0.0.1:5000
```

Test the welcome route:

```text
GET http://127.0.0.1:5000/
```

Expected response:

```json
{
  "message": "Welcome to Salon APIs"
}
```

## Middleware

### Authentication Middleware

The authentication middleware verifies JWT tokens before allowing access to protected routes.

### Logger Middleware

The logger middleware records the HTTP method, request path, and timestamp for incoming requests.

Example:

```text
GET /salons/9aad662c-a7ce-454d-b3dc-bd0277dda5ce/services
```

## Validation and Error Handling

The API includes validation for required fields and invalid values.

Validation includes:

- Required username, email, and password
- Password validation
- Salon name, city, and address validation
- Rating validation
- Service name validation
- Price validation
- JWT validation
- Authorization validation
- Database error handling

The API uses appropriate HTTP status codes including:

- 200 OK
- 201 Created
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

## Security

The project follows basic backend security practices:

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- JWT secrets are stored in environment variables.
- Supabase credentials are stored in `.env`.
- `.env` is excluded using `.gitignore`.
- Protected routes require a valid Bearer token.

## Assignment Requirements Covered

- Node.js and Express.js backend
- Supabase database integration
- User registration
- User login
- bcrypt password hashing
- JWT authentication
- Protected routes
- Salon management APIs
- Service management APIs
- Salon-service relationship
- Top 5 salons by rating
- City-based salon filtering
- Available services filtering
- Request logging middleware
- Async/await for Supabase operations
- Input validation
- Proper HTTP status codes
- Error handling
- Separate routes, controllers, models, and middleware
- Environment variable configuration
- RESTful API structure

## Author

**Pallavi Sarovar**

B.Tech Computer Science Engineering Student

## Assignment

**Assignment 4 — Salon Management API**

Built using Node.js, Express.js, Supabase, bcryptjs, and JWT Authentication.
