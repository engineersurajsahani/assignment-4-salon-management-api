# Salon Management API

A RESTful API for managing salon records, built with **Node.js**, **Express**, and **Supabase**.

## Project Structure

```text
Ayush-Kumar-Singh/
├── config/
│   └── db.js              # Supabase client setup
├── middleware/
│   └── auth.js            # JWT verification middleware
├── controllers/
│   ├── authController.js  # register / login logic
│   └── salonController.js # salon CRUD logic
├── routes/
│   ├── authRoutes.js
│   └── salonRoutes.js
├── server.js               # app entry point
├── package.json
└── .env.example
```

## Setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your own Supabase project URL/key and a JWT secret.
   ```bash
   cp .env.example .env
   ```
3. Start the server
   ```bash
   npm start
   ```

## Endpoints

| Method | Route          | Auth required | Description             |
|--------|----------------|:--------------:|--------------------------|
| POST   | /register      | No             | Create a user account   |
| POST   | /login         | No             | Log in, returns a JWT   |
| GET    | /salons        | No             | List all salons         |
| GET    | /salons/:id    | No             | Get one salon           |
| POST   | /salons        | Yes            | Create a salon          |
| PUT    | /salons/:id    | Yes            | Update a salon          |
| DELETE | /salons/:id    | Yes            | Delete a salon          |

Protected routes require an `Authorization: Bearer <token>` header using the token returned from `/login`.

## Author

**Ayush Kumar Singh**

## Deployed Link
https://assignment-4-salon-management-api-cue3.onrender.com
