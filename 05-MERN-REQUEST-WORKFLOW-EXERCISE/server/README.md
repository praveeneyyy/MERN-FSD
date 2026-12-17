# Exercise 05 — Loan Request Workflow

Standalone Express + MongoDB API for the T.I.M.E assignment. Implements USER and ADMIN role restrictions, HttpOnly JWT cookie auth, DRAFT, PENDING, APPROVED, REJECTED, CANCELLED and draft-only soft deletion. Conditional MongoDB updates prevent stale state transitions.

Run `npm install` then `npm test`. For the real database, copy `.env.example` to `.env`, set `MONGO_URI` and a random 32+-character `JWT_SECRET`, run `npm run admin` once with ADMIN_* values, then remove the admin password from `.env`. Start with `npm start` and test `/health`.

Render Root Directory: `05-MERN-REQUEST-WORKFLOW-EXERCISE/server`; Build: `npm install`; Start: `npm start`. Set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=1d` and `NODE_ENV=production`. Do not add ADMIN_* production variables.

API: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`, `POST /api/requests`, `GET /api/requests/my`, `GET /api/requests`, `GET /api/requests/:id`, `PATCH /api/requests/:id`, `PATCH /api/requests/:id/submit`, `PATCH /api/requests/:id/cancel`, `DELETE /api/requests/:id`, `PATCH /api/requests/:id/status`.

Tests here are smoke tests. Complete the PDF's 30 Postman scenarios and browser tests with live MongoDB before declaring deployment verified.
