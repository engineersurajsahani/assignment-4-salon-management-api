Name: Rishi Thakker Roll No: 150096725068 Cohort : Sam Altman 

# Salon Management API

A REST API for managing **users, salons, and salon services** using **Node.js, Express.js, and Supabase**. It includes user registration/login with JWT authentication and CRUD operations for salons and services.

### Deployed API

**https://assignment-4-salon-management-api-yk1d.onrender.com**

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/register` | Register a new user | ❌ |
| POST | `/login` | Login and receive JWT token | ❌ |

### Salons

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/salons` | Get all salons | ❌ |
| GET | `/salons/:id` | Get salon by ID | ❌ |
| GET | `/salons/top` | Get top-rated salons | ❌ |
| GET | `/salons/city/:city` | Get salons by city | ❌ |
| POST | `/salons` | Create a salon | ✅ |
| PUT | `/salons/:id` | Update a salon | ✅ |
| DELETE | `/salons/:id` | Delete a salon | ✅ |

### Services

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/salons/:id/services` | Get services of a salon | ❌ |
| POST | `/salons/:id/services` | Add a service to a salon | ✅ |
| GET | `/services/available` | Get all available services | ❌ |
| PUT | `/services/:id` | Update a service | ✅ |
| DELETE | `/services/:id` | Delete a service | ✅ |

## Tech Stack

- Node.js
- Express.js
- Supabase
- JWT Authentication
- bcryptjs

## Authentication

After login, use the returned JWT token in the request header:

`token: YOUR_JWT_TOKEN`

Protected salon and service routes require authentication through JWT middleware.

The API also includes a simple request logger that logs the HTTP method and request path.
