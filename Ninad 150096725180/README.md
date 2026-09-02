# Salon Management API (Assignment 4)

A RESTful API built using **Node.js**, **Express.js**, **Supabase**, **bcryptjs**, and **jsonwebtoken (JWT)** for managing salons, services, and user authentication. Tested using **Thunder Client**.

---

## 🚀 Technologies Used

- **Node.js & Express.js** → Backend Web Framework
- **Supabase (`@supabase/supabase-js`)** → Database System
- **bcryptjs** → Password Hashing
- **jsonwebtoken (JWT)** → User Authentication & Protected Routes
- **cors** → Cross-Origin Resource Sharing
- **Thunder Client** → API Testing in VS Code

---

## 📁 Project Structure

```text
.
├── config/
│   └── db.js                              # Supabase Client Configuration
├── middleware/
│   └── auth.js                            # JWT Authentication Middleware
├── models/
│   ├── User.js                            # User Database Model
│   ├── Salon.js                           # Salon Database Model
│   └── Service.js                         # Service Database Model
├── router/
│   ├── authRouter.js                      # Authentication Routes (/register, /login)
│   ├── salonRouter.js                     # Salon Management Routes (/salons)
│   └── serviceRouter.js                   # Service Management Routes (/services)
├── .gitignore                             # Git Ignore Rules
├── package.json                           # Dependencies & Scripts
├── server.js                              # Application Entrypoint & Server Setup
└── thunder-collection_SalonManagementAPI.json  # Thunder Client Collection
```

---

## 🔗 API Endpoints Summary

### 1. Authentication Routes
| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | No | Register a new user with hashed password |
| `POST` | `/login` | No | Login using email & password, returns JWT token |

### 2. General Routes
| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | No | Welcome route (`{"message": "Welcome to Salon APIs"}`) |

### 3. Salon Management Routes
| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/salons` | No | Get all salons |
| `GET` | `/salons/top` | No | Get top 5 salons ordered by rating |
| `GET` | `/salons/city/:city` | No | Filter salons by city name |
| `GET` | `/salons/:id` | No | Get a single salon by ID |
| `POST` | `/salons` | **Yes (Bearer JWT)** | Add a new salon |
| `PUT` | `/salons/:id` | **Yes (Bearer JWT)** | Update salon details |
| `DELETE` | `/salons/:id` | **Yes (Bearer JWT)** | Delete a salon |

### 4. Service Management Routes
| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/salons/:id/services` | No | Get all services for a specific salon |
| `POST` | `/salons/:id/services` | **Yes (Bearer JWT)** | Add a new service to a salon |
| `GET` | `/services/available` | No | Get all available services (`isAvailable: true`) |
| `PUT` | `/services/:id` | **Yes (Bearer JWT)** | Update service details |
| `DELETE` | `/services/:id` | **Yes (Bearer JWT)** | Delete a service |

---

## ⚙️ Setup & Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/ninad2008/Ninad-Salon---Manangement---Assignment.git
   cd Ninad-Salon---Manangement---Assignment
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Server**:
   ```bash
   npm start
   ```
   The server will start on port `4000`:
   ```text
   Server is running on port 4000
   ```

---

## 🧪 Testing with Thunder Client

A pre-configured Thunder Client collection is included in the project:
`thunder-collection_SalonManagementAPI.json`

### Steps to Import:
1. Open **VS Code** and navigate to the **Thunder Client** extension tab.
2. Click on **Collections** → **Import**.
3. Select `thunder-collection_SalonManagementAPI.json`.
4. Run requests for all public and protected routes!

https://ninad-assignment-4-salon-management-api-2gga.onrender.com
