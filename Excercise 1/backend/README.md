# Course Management — User CRUD REST API

Local User CRUD REST API built on Windows 11 with **Node.js**, **Express 5**, **MongoDB**, **Mongoose**, **Argon2id**, and **CommonJS**.

## Project Structure

```text
23-COURSE MANAGEMENT/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   │   └── userController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── model/
│   │   └── userSchema.js
│   ├── routes/
│   │   └── userRoute.js
│   ├── Service/
│   │   └── userServices.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── postman/
└── README.md
```

## Prerequisites

- **Node.js** (v20+ recommended)
- **MongoDB Community Server** running locally (`mongodb://127.0.0.1:27017`)
- **Postman** & **MongoDB Compass** (optional, for testing and inspecting documents)

Check that MongoDB is running in PowerShell:

```powershell
Get-Service -Name "*mongo*" | Select-Object Name, Status, StartType
```

## Setup & Run

1. Navigate to the `backend` directory:

   ```powershell
   cd backend
   ```

2. Install dependencies:

   ```powershell
   npm.cmd install
   ```

3. Configure environment variables in `backend/.env` (see `backend/.env.example`):

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/user_crud_dev
   ```

4. Start the server:

   ```powershell
   npm.cmd start
   ```

   For auto-reload during development:

   ```powershell
   npm.cmd run dev
   ```

## API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Pings MongoDB (`503` if unavailable) | `200` |
| `POST` | `/api/users` | Create a new user | `201` |
| `GET` | `/api/users` | Get all users | `200` |
| `GET` | `/api/users/:id` | Get a single user by MongoDB ID | `200` |
| `PATCH` | `/api/users/:id` | Update one or more editable fields | `200` |
| `DELETE` | `/api/users/:id` | Delete a user by MongoDB ID | `204` |

## Validation & Security Rules

- **`name`**: Required string with at least one non-whitespace character after trimming.
- **`email`**: Required, trimmed, lowercased, regex-validated (supports plus tags and subdomains), and enforced unique via MongoDB index (`409` on duplicates).
- **`password`**: Required on creation (and validated with the same rules on update). Minimum 8 characters, at least 1 uppercase letter, 1 lowercase letter, and 1 special character (digits optional). Hashed with **Argon2id** into `passwordHash`. Neither `password` nor `passwordHash` is ever returned in API responses.
- **`age`**: Required whole JSON number strictly greater than `18` (`18`, decimals, and numeric strings are rejected).
- **`role`**: Server-assigned `"user"`. Client-supplied `role`, `passwordHash`, or unknown fields are rejected with `400`.

## Error Responses

- `400` — Invalid input, malformed JSON, invalid MongoDB ID, empty `PATCH` body, or disallowed/unknown field
- `404` — Valid MongoDB ID with no matching user (or unknown route)
- `409` — Duplicate email address
- `500` — Unexpected server error
- `503` — Database unavailable on `/health`
