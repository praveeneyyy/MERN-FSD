# MERN-FSD — Full Stack Development Repository

MERN full-stack repository implementing the **T.I.M.E MERN Full Stack Development** exercises. Each exercise has its own folder with a separate frontend and/or backend project as required.

---

## Repository Structure

```text
MERN-FSD/
├── Excercise 1/
│   └── backend/                          # Exercise 01: User Management (CRUD, schema, validation)
├── Excercise 2/
│   └── backend/                          # Exercise 02: JWT Authentication with Secure httpOnly Cookies
│       ├── config/db.js
│       ├── controller/                   # authController.js, userController.js
│       ├── middleware/                   # authMiddleware.js, errorMiddleware.js
│       ├── model/userSchema.js
│       ├── routes/                       # authRoute.js, userRoute.js
│       ├── scripts/createAdmin.js
│       ├── service/                      # authServices.js, userServices.js
│       ├── utils/generateToken.js
│       ├── MERN-FSD JWT Auth.postman_collection.json
│       ├── README.md
│       ├── .env.example
│       ├── .gitignore
│       ├── index.js
│       └── package.json
├── Excercise 3/
│   └── backend/                          # Exercise 03: User & Request Models (Bank Loan Requests)
│       ├── config/db.js
│       ├── controller/                   # authController.js, userController.js, requestController.js
│       ├── middleware/                   # authMiddleware.js, errorMiddleware.js
│       ├── model/                        # userSchema.js, requestSchema.js
│       ├── routes/                       # authRoute.js, userRoute.js, requestRoute.js
│       ├── scripts/createAdmin.js
│       ├── service/                      # authServices.js, userServices.js, requestServices.js
│       ├── utils/generateToken.js
│       ├── MERN-FSD Bank Requests.postman_collection.json
│       ├── README.md
│       ├── .env.example
│       ├── .gitignore
│       ├── index.js
│       └── package.json
├── Excercise 4/
│   └── frontend/                         # Exercise 04: React authentication (Exercise 03 API)
├── Excercise 5/
│   ├── backend/                          # Exercise 05: Standalone loan request API
│   ├── frontend/                         # Exercise 05: React loan request workflow
│   └── README.md
└── README.md
```

---

## Exercises Overview

| Exercise | Path | MongoDB Database | Core Concepts | Verified Tests |
|---|---|---|---|---|
| **Exercise 01** | `Excercise 1/backend/` | `user_crud_dev` | Express 5, Mongoose schema validation, Argon2id, User CRUD | — |
| **Exercise 02** | [Excercise 2/backend](Excercise%202/backend/README.md) | `mern_fsd_jwt_auth` | JWT in `httpOnly` cookie, `cookie-parser`, bcrypt `pre("save")` hook, RBAC (`USER`, `ADMIN`), one-time `createAdmin.js` | **41 / 41 passed** |
| **Exercise 03** | [Excercise 3/backend](Excercise%203/backend/README.md) | `mern_fsd_bank_requests` | `1:M` User → Request referencing & safe `populate`, lifecycle state machine, owner-only edit/cancel, cascade user delete | **42 / 42 passed** |
| **Exercise 04** | [Excercise 4/frontend](Excercise%204/frontend/README.md) | Uses Exercise 03 database | React registration, login, session restore, dashboard, route guards | Not verified here |
| **Exercise 05** | [Excercise 5](Excercise%205/README.md) | `mern_fsd_request_workflow` | Full-stack loan request lifecycle, draft privacy, soft deletion, role-based decisions | Not verified here |

---

## Architecture & Data Model

### Exercise 02 — JWT Authentication with Secure Cookies
- **Stateless JWT in `httpOnly` Cookie:** On `POST /api/auth/login`, the server signs `{ id }` with `JWT_SECRET` (`JWT_EXPIRES_IN=1d`) and sets cookie `token` with `{ httpOnly: true, sameSite: "strict", secure: NODE_ENV === "production", maxAge: 86400000 }`. Tokens are never returned in the JSON response body.
- **Password Security:** Plaintext passwords are validated before hashing (`8+` chars, uppercase, lowercase, special character) and hashed via `bcryptjs` inside a Mongoose `pre("save")` hook. `password` has `select: false` and is only selected during login.
- **Least-Privilege Registration:** `POST /api/auth/register` ignores any client-supplied `role`, always creates `USER`, and issues no login cookie.
- **Single Admin Provisioning:** `scripts/createAdmin.js` creates at most one `ADMIN` user from `.env` and exits cleanly if an `ADMIN` already exists.
- **Middleware Pipeline:**
  - `protect` reads `req.cookies.token`, verifies signature and expiry, loads the current user from MongoDB (so role changes and deletions take effect immediately), and attaches `req.user`.
  - `authorizeRoles(...roles)` enforces role-based access (`403` on mismatch).
  - `ownProfileOrAdmin` restricts `GET`/`PATCH /api/users/:id` to the profile owner or `ADMIN`.
  - `errorMiddleware` maps Mongoose `ValidationError` (`400`), duplicate key `11000` (`409`), `CastError` (`400`), `JsonWebTokenError` (`401`), `TokenExpiredError` (`401`), and custom HTTP errors into `{ success: false, message, errors? }`.

### Exercise 03 — User & Request Models (Bank Loan Requests)
- **One-to-Many Relationship (`User` 1 → M `Request`):**
  - `Request.user` references `User` (`ObjectId`), populated safely with `name email role` (never `password`).
  - `Request.reviewedBy` references `User` (`ObjectId`), populated safely with `name email`.
- **Request Lifecycle State Machine:**

```text
             CREATE (USER)
                  │
                  ▼
               PENDING
            /     │     \
   ADMIN   /      │      \  OWNER
 approves /       │       \ cancels
         ▼        ▼        ▼
     APPROVED  REJECTED  CANCELLED
               (remarks
               required)
```

- **Strict Rules:**
  - Server-controlled fields (`user`, `status`, `reviewedBy`, `reviewedAt`) are never accepted from client payloads.
  - Only the owner (`USER`) can edit (`loanType`, `amount`, `tenureMonths`, `purpose` whitelist) or cancel a `PENDING` request; even `ADMIN` receives `403` on owner-only edit/cancel routes.
  - Terminal states (`APPROVED`, `REJECTED`, `CANCELLED`) are locked; any modification returns `409 Conflict`.
  - No `DELETE /api/requests/:id` route exists (returns `404 Route not found`).
  - `DELETE /api/users/:id` (`ADMIN` only) refuses to delete `ADMIN` accounts (`403`) and cascade-deletes all requests belonging to that `USER`, returning `deletedRequests`.

---

## Complete API Reference

### Exercise 02 (`Excercise 2/backend`)
| Method | Endpoint | Access | Success |
|---|---|---|---|
| `GET` | `/health` | Public | `200` |
| `POST` | `/api/auth/register` | Public | `201` |
| `POST` | `/api/auth/login` | Public | `200` (sets `token` cookie) |
| `POST` | `/api/auth/logout` | Authenticated | `200` (clears `token` cookie) |
| `GET` | `/api/auth/me` | Authenticated | `200` |
| `GET` | `/api/users` | `ADMIN` | `200` |
| `GET` | `/api/users/:id` | Owner or `ADMIN` | `200` |
| `PATCH` | `/api/users/:id` | Owner or `ADMIN` (`role` `ADMIN`-only) | `200` |
| `DELETE` | `/api/users/:id` | `ADMIN` | `200` |

### Exercise 03 (`Excercise 3/backend`)
| Method | Endpoint | Access | Success |
|---|---|---|---|
| `GET` | `/health` | Public | `200` |
| `POST` | `/api/auth/register` | Public | `201` |
| `POST` | `/api/auth/login` | Public | `200` |
| `POST` | `/api/auth/logout` | Authenticated | `200` |
| `GET` | `/api/auth/me` | Authenticated | `200` |
| `POST` | `/api/requests` | `USER` | `201` |
| `GET` | `/api/requests/my` | `USER` | `200` |
| `GET` | `/api/requests` | `ADMIN` | `200` |
| `GET` | `/api/requests/:id` | Owner or `ADMIN` | `200` |
| `PATCH` | `/api/requests/:id` | Owner (`PENDING` only) | `200` |
| `PATCH` | `/api/requests/:id/cancel` | Owner (`PENDING` only) | `200` |
| `PATCH` | `/api/requests/:id/status` | `ADMIN` (`PENDING` only) | `200` |
| `GET` | `/api/users` | `ADMIN` | `200` |
| `GET` | `/api/users/:id` | `ADMIN` | `200` |
| `GET` | `/api/users/:id/requests` | `ADMIN` | `200` |
| `DELETE` | `/api/users/:id` | `ADMIN` (non-`ADMIN` only; cascades) | `200` |

---

## Setup & Running Locally

1. **Ensure MongoDB is running** on `127.0.0.1:27017`.
2. **Choose an exercise** (`Excercise 2/backend` or `Excercise 3/backend`) and install dependencies:
   ```bash
   cd "Excercise 2/backend"   # or "Excercise 3/backend"
   npm install
   ```
3. **Configure `.env`** from `.env.example` and generate a cryptographic `JWT_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
4. **Provision the single ADMIN** (remove `ADMIN_PASSWORD` from `.env` afterwards):
   ```bash
   node scripts/createAdmin.js
   ```
5. **Start the server** (port `5000`):
   ```bash
   npm start
   ```
6. **Test in Postman** by importing the exported collection from the exercise's `backend/` folder and verify documents in **MongoDB Compass** (`mern_fsd_jwt_auth` or `mern_fsd_bank_requests`).

---

## Exercises 04 and 05 — Run locally

- Exercise 04: run the existing Exercise 03 API first, then `cd "Excercise 4/frontend"`, `npm install`, and `npm run dev`.
- Exercise 05: configure `Excercise 5/backend/.env` from its example, install dependencies, create the admin with `npm run admin`, and run `npm start`. In another terminal, go to `Excercise 5/frontend`, install dependencies, and run `npm run dev`.
- Both frontends proxy relative `/api` requests to the appropriate backend. Configure the real Render URL in their Vercel rewrites before deployment.
- Use Node.js 22 LTS (22.12 or newer for Vite 7).

## Branches

| Branch | Purpose |
|---|---|
| `main` | Default branch |
| `feature/exercises-04-05-fullstack` | Exercises 04 and 05 with consistent folder naming |
| `feature/user-crud` | Exercise 01 (User Management CRUD) |
| `feature/jwt-auth` | Exercise 02 (JWT Auth with Secure Cookies) |
| `feature/user-request` | Exercise 03 (User & Request Bank Loan Workflow) |


## Exercise isolation and verification

Exercises 1–3 and 5 have independent backends. Exercise 4 uses the Exercise 3 backend. Start only one default-port server at a time, use separate databases, and keep the `.env` files local. Run the corresponding Postman collection and verify MongoDB records before asserting test results. No Vercel/Render deployment is configured for these exercises in the connected accounts. The original exercise requirements take precedence over general maintenance suggestions.
