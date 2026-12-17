# Exercise 04 — Frontend Authentication Workflow

Standalone React/Vite authentication frontend matching the provided T.I.M.E Exercise 04 specification. Uses an httpOnly JWT cookie and GET /api/auth/me for session restore, React Context, login/register/dashboard/logout, protected/public routes, and centralized axios error handling.

## Development
Run `npm install && npm run dev`. Set `VITE_BACKEND_TARGET=https://YOUR-EXERCISE-03-RENDER.onrender.com` in your shell if the Exercise 03 API is already deployed; otherwise point it to a local compatible backend. API requests are same-origin `/api` forwarded by Vite.

## Deployment
Set Vercel Root Directory to `04-MERN-AUTH-FRONTEND-EXERCISE`, Framework Vite, Build `npm run build`, Output `dist`. **Before deploying**, replace `YOUR-BACKEND.onrender.com` in `vercel.json` with your real Exercise 03 Render backend host. API rewrite must be before the SPA fallback. The application does not store JWTs in JavaScript-accessible storage.

Note: axios is pinned at 1.22.0 following the newer Exercise 05 security guidance, which supersedes Exercise 04's older suggested version. No live URL or successful end-to-end test is claimed until configured and checked.
