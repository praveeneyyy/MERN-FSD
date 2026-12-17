# Exercise 05 — Loan Request Workflow

Standalone MERN exercise structured as `server/` and `client/`. Targets Express on Render, React on Vercel, and MongoDB Atlas.

States: `DRAFT → PENDING → APPROVED | REJECTED | CANCELLED`. USERs create, edit, submit or discard drafts and cancel pending requests. ADMINs decide pending requests; drafts are private. Discard uses soft-delete, and stale transitions return HTTP 409.

Source was implemented in an isolated working tree with separate controller, service, model, route and middleware files and a React UI; it has **not** yet passed live dependency, database or browser tests.

**Setup after the source archive is committed:** configure `server/.env` from `.env.example`, run `npm install` under both server and client, run `node scripts/createAdmin.js` once, then `npm start` and `npm run dev`.

For production, set Render root to `05-MERN-REQUEST-WORKFLOW-EXERCISE/server` and Vercel root to `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`.
