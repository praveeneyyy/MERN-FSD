# MERN-FSD — Full Stack Development Exercises

Repository containing the T.I.M.E MERN Full Stack Development backend exercises, each structured as an independent Node.js + Express + MongoDB project inside its `backend/` folder.

## Repository Structure

```text
MERN-FSD/
├── Excercise 1/
│   └── backend/        # Exercise 01: User Management (CRUD, schema, validation)
├── Excercise 2/
│   └── backend/        # Exercise 02: JWT Authentication with Secure httpOnly Cookies
├── Excercise 3/
│   └── backend/        # Exercise 03: User & Request Models (Bank Loan Requests)
└── README.md
```

## Exercises Overview

| Exercise | Folder | Database | Key Features | Postman Collection |
|---|---|---|---|---|
| Exercise 01 | `Excercise 1/backend/` | — | User CRUD, schema validation | — |
| Exercise 02 | [Excercise 2/backend](Excercise%202/backend/README.md) | `mern_fsd_jwt_auth` | JWT in `httpOnly` cookie, bcrypt `pre("save")` hook, RBAC (`USER`, `ADMIN`), `createAdmin.js` | [MERN-FSD JWT Auth](Excercise%202/backend/MERN-FSD%20JWT%20Auth.postman_collection.json) |
| Exercise 03 | [Excercise 3/backend](Excercise%203/backend/README.md) | `mern_fsd_bank_requests` | `1:M` User → Request ref & `populate`, `PENDING` → `APPROVED`/`REJECTED`/`CANCELLED` lifecycle, cascade user delete | [MERN-FSD Bank Requests](Excercise%203/backend/MERN-FSD%20Bank%20Requests.postman_collection.json) |

## Branches

- `main` — Integrated repository with all exercises
- `feature/user-crud` — Exercise 01
- `feature/jwt-auth` — Exercise 02
- `feature/user-request` — Exercise 03

## Quick Start (Excercise 2 or Excercise 3)

1. Navigate into the exercise's `backend` folder and install dependencies:
   ```bash
   cd "Excercise 2/backend"   # or "Excercise 3/backend"
   npm install
   ```
2. Copy `.env.example` to `.env`, set `MONGO_URI`, and generate a `JWT_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
3. Provision the single `ADMIN` user (then remove `ADMIN_PASSWORD` from `.env`):
   ```bash
   node scripts/createAdmin.js
   ```
4. Start the server (defaults to port `5000`):
   ```bash
   npm start
   ```
