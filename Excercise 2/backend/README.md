# Excercise 2 — JWT Authentication with Secure Cookies

Standalone JWT Authentication API with `httpOnly` secure cookies, Mongoose schema validation, bcrypt password hashing, role-based access control (`USER`, `ADMIN`), and one-time admin provisioning.

## Tech Stack
- Node.js, Express 4, MongoDB & Mongoose 8
- `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `dotenv`

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`, set `MONGO_URI=mongodb://127.0.0.1:27017/mern_fsd_jwt_auth`, generate a strong `JWT_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
3. Create the single ADMIN (then remove `ADMIN_PASSWORD` from `.env`):
   ```bash
   node scripts/createAdmin.js
   ```
4. Start the server:
   ```bash
   npm start
   ```

## Endpoints
| Method | Endpoint | Access |
|---|---|---|
| GET | `/health` | Public |
| POST | `/api/auth/register` | Public (always creates `USER`, no cookie) |
| POST | `/api/auth/login` | Public (sets `httpOnly` cookie `token`) |
| POST | `/api/auth/logout` | Authenticated |
| GET | `/api/auth/me` | Authenticated |
| GET | `/api/users` | `ADMIN` |
| GET | `/api/users/:id` | Owner or `ADMIN` |
| PATCH | `/api/users/:id` | Owner or `ADMIN` (`role` change `ADMIN`-only) |
| DELETE | `/api/users/:id` | `ADMIN` |

## Verification
- Automated verification suite executed against MongoDB (`mern_fsd_jwt_auth`): **41/41 passed**.
- Postman collection exported at `MERN-FSD JWT Auth.postman_collection.json`.
