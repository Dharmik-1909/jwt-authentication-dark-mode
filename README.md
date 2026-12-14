# JWT-Based Login + Profile REST API

A full-stack authentication project. Users register, log in to receive a signed JWT, and view their own profile through a protected REST endpoint.

**Stack:** React (Vite), React Router, Axios, Node.js, Express, MongoDB Atlas, Mongoose, bcrypt, jsonwebtoken

## Screenshots

### Register
![Register page](docs/screenshots/register.png)

### Login
![Login page](docs/screenshots/login.png)

### Profile
![Profile page](docs/screenshots/profile.png)

## Features

- Registration with backend validation and duplicate-email rejection (409)
- Passwords hashed with bcrypt; the hash is never returned in any response
- Login returns a signed, expiring JWT; wrong email and wrong password give the same generic 401
- Auth middleware verifies the Bearer token and rejects missing, invalid or expired tokens (401)
- Protected `GET /api/auth/profile` returns only the logged-in user's id, name, email and createdAt
- React pages for register, login and profile, with shared AuthContext, protected routes and logout
- Rate limiting on register and login, CORS limited to the frontend origin

## Project structure

```
jwt-authentication/
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── middleware/auth.js
│   ├── models/User.js
│   ├── routes/authRoutes.js
│   ├── .env.example
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/ (Navbar, ProtectedRoute)
│       ├── context/AuthContext.jsx
│       ├── pages/ (Register, Login, Profile)
│       └── services/api.js
├── postman/collection.json
└── docs/screenshots/
```

## Setup

Requires Node.js 18+ and a MongoDB database (Atlas or local).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # on Windows: copy .env.example .env
```

Edit `backend/.env`:

| Variable | Description |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | MongoDB connection string, ending in `/authentication_db` |
| `JWT_SECRET` | Long random string used to sign tokens |
| `JWT_EXPIRES_IN` | Token lifetime, for example `1h` |
| `CLIENT_ORIGIN` | Frontend URL, `http://localhost:5173` |

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the API:

```bash
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## API

Base URL: `http://localhost:5000`

| Method | Endpoint | Access | Success |
|---|---|---|---|
| POST | `/api/auth/register` | Public | 201 |
| POST | `/api/auth/login` | Public | 200 + token |
| GET | `/api/auth/profile` | Protected | 200 |

**Register**

```json
{ "name": "Example User", "email": "user@example.com", "password": "password123" }
```

**Login**

```json
{ "email": "user@example.com", "password": "password123" }
```

**Profile**

```
GET /api/auth/profile
Authorization: Bearer <JWT_TOKEN>
```

| Status | Meaning |
|---|---|
| 200 / 201 | Success / user created |
| 400 | Validation failure |
| 401 | Missing, invalid or expired token; invalid credentials |
| 409 | Email already registered |
| 429 | Too many requests |
| 500 | Internal server error |

## Testing with Postman

Import `postman/collection.json` and run the requests in order. The login request saves the token automatically for the profile requests.

| Test | Expected |
|---|---|
| Register with valid details | 201 |
| Register with an existing email | 409 |
| Register with invalid data | 400 |
| Login with correct password | 200 + token |
| Login with wrong password | 401 |
| Profile with valid token | 200 |
| Profile with no token | 401 |
| Profile with invalid or expired token | 401 |

## Security notes

- Passwords are stored only as bcrypt hashes; secrets live in `.env`, which is git-ignored.
- Logout clears the token on the client only. A copied token stays valid until it expires, because token revocation is outside Version 1.0.
- The token is kept in `sessionStorage`, which scripts injected through XSS can read. For production, use HttpOnly cookies with CSRF protection and serve everything over HTTPS.

## Not included in Version 1.0

Social login, email verification, password reset, two-factor authentication, admin roles, and refresh tokens or server-side token revocation.
