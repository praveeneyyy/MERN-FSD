# Excercise 3 — User and Request Models (Bank Loan Requests)

Bank Loan Requests API built on Exercise 02, adding the `Request` model (`1:M` relationship with `User`), strict request lifecycle state machine (`PENDING` → `APPROVED` / `REJECTED` / `CANCELLED`), owner-only editing/cancellation, admin review decisions, safe `populate`, and cascade user deletion.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`, set `MONGO_URI=mongodb://127.0.0.1:27017/mern_fsd_bank_requests`, and generate a new `JWT_SECRET`.
3. Create the single `ADMIN` (then remove `ADMIN_PASSWORD` from `.env`):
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
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Authenticated |
| GET | `/api/auth/me` | Authenticated |
| POST | `/api/requests` | `USER` |
| GET | `/api/requests/my` | `USER` |
| GET | `/api/requests` | `ADMIN` |
| GET | `/api/requests/:id` | Owner or `ADMIN` |
| PATCH | `/api/requests/:id` | Owner (`PENDING` only) |
| PATCH | `/api/requests/:id/cancel` | Owner (`PENDING` only) |
| PATCH | `/api/requests/:id/status` | `ADMIN` (`PENDING` only) |
| GET | `/api/users` | `ADMIN` |
| GET | `/api/users/:id` | `ADMIN` |
| GET | `/api/users/:id/requests` | `ADMIN` |
| DELETE | `/api/users/:id` | `ADMIN` (non-`ADMIN` only; cascades requests) |

## Verification
- Use a disposable MongoDB database. Seed the admin from the CLI before testing admin login. Registration does not authenticate a user: log in as the required role and keep its session cookie for protected requests.
- The Postman collection provides example requests; its entries are not a claim that the external evaluator passed.
- Postman collection exported at `MERN-FSD Bank Requests.postman_collection.json`.
