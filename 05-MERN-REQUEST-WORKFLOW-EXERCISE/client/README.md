# Exercise 05 — Loan Request Workflow (React Client)

A standalone Vite/React client for the Exercise 05 MongoDB/Express backend. The interface includes registration, login, session restore, customer/admin dashboards, draft creation, edit, submit, discard, pending cancellation, admin approval/rejection and complete read-only end states. Each action calls the real API and refreshes server state; HTTP 409 refreshes stale screens.

## Run locally
1. Start the Exercise 05 server on port 5000 with MongoDB Atlas configured.
2. Run `npm install` and `npm run dev` in this directory.
3. Browse `http://localhost:5173`. Requests use the local Vite `/api` proxy to the Express server.

## Deploy
Vercel Root Directory: `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`; build `npm run build`, output `dist`. Replace `YOUR-BACKEND.onrender.com` in `vercel.json` with the actual deployed Exercise 05 server host before deploying. The Vercel `/api` rewrite maintains a first-party httpOnly cookie. Do not configure a direct browser-to-Render API origin.

## Roles and states
USER: register, login, view own requests; create DRAFT, edit/submit/discard DRAFT, cancel PENDING. ADMIN (provisioned by server script): list submitted requests, approve/reject PENDING. ADMIN cannot see DRAFT. Discarded requests are hidden. APPROVED/REJECTED/CANCELLED are immutable.

## Verification
Run `npm run build`; then execute the assignment's complete Postman cases and browser tests against a configured real MongoDB connection. Deployment URLs and completed test outcomes are not claimed until verified.
