# Salon Management API

Assignment 4 — Ashutosh Pawar (150096725130)

A salon management REST API built with Express and Supabase (hosted Postgres), with JWT
authentication on all write routes. Salons own services through a foreign key. A simple
HTML frontend in `frontend/` uses the API.

## Live demo

- Frontend (Vercel): https://salon-webapp-ten.vercel.app
- API (Render): https://assignment-4-salon-management-api-8c88.onrender.com

The API runs on Render's free tier, so the first request after a period of inactivity
can take up to a minute while the server wakes up.

## Tech stack

- Express 5
- Supabase (Postgres) via `@supabase/supabase-js`
- jsonwebtoken for auth tokens
- bcryptjs for password hashing
- dotenv for config
- cors so the frontend can call the API from another domain
- Frontend: plain HTML + JavaScript, SweetAlert2 for alerts (no build step)

## Project structure

```
Ashutosh_Pawar_150096725130/
├── config/
│   └── db.js                     # supabase client
├── models/
│   ├── unwrap.js                 # turns { data, error } into data or a thrown Error
│   ├── Users.js                  # user queries
│   ├── Salons.js                 # salon queries
│   └── Services.js               # service queries, salon_id foreign key
├── controllers/
│   ├── authController.js         # register, login
│   ├── salonController.js        # salon CRUD + top rated + by city
│   └── serviceController.js      # service CRUD + available
├── routes/
│   ├── authRoutes.js             # /register, /login
│   ├── salonRoutes.js            # /salons
│   └── serviceRoutes.js          # /services
├── middleware/
│   ├── auth.js                   # Bearer token check
│   └── logger.js                 # request logger
├── frontend/
│   ├── config.js                 # API URL + shared fetch helper
│   ├── index.html                # home: register / login
│   ├── register.html
│   ├── login.html                # stores the JWT in localStorage
│   ├── salons.html               # list, filter by city, top 5, delete
│   ├── salon-form.html           # add / edit a salon
│   ├── services.html             # a salon's services
│   └── available-services.html   # all available services
├── schema.sql                    # table definitions for the Supabase SQL editor
├── requests.http                 # sample requests
├── .env.example                  # environment template
└── server.js                     # app entry, port 4000
```

## Setup

Requires Node.js and a Supabase project (free tier is enough).

1. Create the project, open the SQL editor and run `schema.sql`.
2. Copy the project URL and the anon key from Project Settings → API.

```bash
npm install
cp .env.example .env      # then fill in SUPABASE_URL and SUPABASE_KEY
npm start                 # or: npm run dev
```

Server runs at `http://localhost:4000`.

**Frontend:** open `frontend/index.html` in the browser, or serve the folder
(e.g. `npx serve frontend`). When opened locally it talks to `http://localhost:4000`,
otherwise to the Render URL set in `frontend/config.js`.

Unlike Mongoose there is no connection to open — the Supabase client just holds the
project URL and key, and every query goes out as an HTTP request.

## Deployment

- **API** on Render: root directory `Ashutosh_Pawar_150096725130`, build `npm install`,
  start `npm start`. Set `SUPABASE_URL`, `SUPABASE_KEY` (publishable / anon key) and
  `JWT_SECRET`. Render provides `PORT`.
- **Frontend** on Vercel: the `frontend/` folder deployed as static files.

### Environment variables

| Variable | Notes |
|---|---|
| `SUPABASE_URL` | project URL, `https://<ref>.supabase.co` |
| `SUPABASE_KEY` | anon key from Project Settings → API |
| `JWT_SECRET` | secret used to sign tokens |
| `PORT` | port the server listens on, defaults to `4000` |

## Data models

Columns are `snake_case` because Postgres lowercases any identifier that is not quoted,
so `"serviceName"` would come back as `servicename`. The JSON bodies stay `camelCase`
and the controllers map between the two.

**users**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | primary key, generated |
| `username` | text | required |
| `email` | text | required, unique |
| `password` | text | required, bcrypt hash — never selected back out |
| `created_at` | timestamptz | defaults to now |

**salons**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | primary key, generated |
| `name` | text | required |
| `city` | text | required |
| `address` | text | optional |
| `rating` | numeric | 0 to 5 |
| `created_at` | timestamptz | defaults to now |

**services**

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | primary key, generated |
| `salon_id` | uuid | required, foreign key referencing `salons` |
| `service_name` | text | required |
| `price` | numeric | required, cannot be negative |
| `duration` | text | optional, e.g. `40 min` |
| `is_available` | boolean | defaults to `true` |
| `created_at` | timestamptz | defaults to now |

`services.salon_id` is `on delete cascade`, so deleting a salon deletes its services.

## Authentication

Register, then log in to get a token. Send it on protected routes as:

```
Authorization: Bearer <token>
```

Tokens expire after 1 hour. A missing, invalid or expired token returns `401`.

## Endpoints

**Auth**

| Method | Route | Token | Description |
|---|---|---|---|
| POST | `/register` | no | create an account |
| POST | `/login` | no | log in, returns a JWT |

**Salons**

| Method | Route | Token | Description |
|---|---|---|---|
| GET | `/salons` | no | list all salons |
| GET | `/salons/top` | no | top 5 salons by rating |
| GET | `/salons/city/:city` | no | salons in a city, case insensitive |
| GET | `/salons/:id` | no | get one salon |
| POST | `/salons` | yes | create a salon |
| PUT | `/salons/:id` | yes | update a salon |
| DELETE | `/salons/:id` | yes | delete a salon and its services |

**Services**

| Method | Route | Token | Description |
|---|---|---|---|
| GET | `/salons/:id/services` | no | list a salon's services |
| POST | `/salons/:id/services` | yes | add a service to a salon |
| GET | `/services/available` | no | all services that are available |
| PUT | `/services/:id` | yes | update a service |
| DELETE | `/services/:id` | yes | delete a service |

`/salons/top` and `/services/available` are declared before `/:id`, otherwise `top` and
`available` get read as ids and Postgres rejects them as malformed uuids.

`PUT` only sends the fields present in the body, so updating just `{ rating }` does not
wipe the rest of the row.

## Status codes

| Code | When |
|---|---|
| 200 | successful read, update or delete |
| 201 | resource created |
| 400 | missing or invalid field, or nothing to update |
| 401 | bad credentials, or a missing/invalid/expired token |
| 404 | resource not found, or unknown route |
| 500 | server error |

## Testing the API

`requests.http` has ready-made requests for every endpoint above, chained so the login
token and the created ids feed into the later requests. It runs in any HTTP client editor
plugin (kulala.nvim, REST Client, IntelliJ HTTP client).

Every request is logged to the console as `[timestamp] METHOD /path` by
`middleware/logger.js`.
