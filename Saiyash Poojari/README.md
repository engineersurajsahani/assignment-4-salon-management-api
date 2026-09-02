# Salon Management API
https://saiyashpoojariassignment-4-salon.onrender.com (Render Link)

A RESTful Salon Management API built using Node.js, Express.js, and Supabase PostgreSQL.

## Project Overview

This project provides backend APIs for managing salons and salon services. It includes user authentication using JWT, CRUD operations, validation, middleware, and database integration with Supabase.

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Supabase
- JWT Authentication
- JavaScript
- REST API
- Postman
- cURL

## Project Structure

```text
Saiyash Poojari/
│
├── config/
│
├── controllers/
│   ├── authController.js
│   ├── salonController.js
│   └── serviceController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── logger.js
│   └── validation.js
│
├── models/
│   ├── salonModel.js
│   ├── serviceModel.js
│   └── userModel.js
│
├── routes/
│   ├── authRoutes.js
│   ├── salonRoutes.js
│   └── serviceRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
