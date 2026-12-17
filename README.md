# Medical Camp Registration Portal

**Organization:** Sysslan IT Solutions  
**Status:** Level 5 – Final Review & Deployment-Ready Version

A full-stack healthcare portal built with **React.js (Vite)**, **Node.js / Express.js**, and **MySQL** (`mysql2` + `bcrypt`).

---

## Project Structure

- `frontend/` — React + Vite application (`Home`, `Camp Details`, `Registration`, `Contact`, and protected `Admin Dashboard` at `/admin`).
- `backend/` — Node.js + Express.js REST API with `mysql2/promise` connection pooling, `bcrypt` password hashing, and server-side admin key protection.
- `database/` — MySQL schema reference (`database/schema/medical_camp_db.sql`) and configuration documentation.

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **MySQL** (e.g., XAMPP MySQL on port `3306`)

---

## Database Setup

1. Start **MySQL** in XAMPP Control Panel.
2. Import or run `database/schema/medical_camp_db.sql` if setting up on a new server (do not overwrite an existing `medical_camp_db` database).

---

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=medical_camp_db
ADMIN_ACCESS_KEY=your_secure_admin_key
```

### Frontend (`frontend/.env`)
```env
# Leave empty in local dev (Vite proxies /api to http://localhost:5000)
# Set to your deployed backend URL in production
VITE_API_BASE_URL=
```

---

## Running Locally

### 1. Start Backend
```powershell
cd backend
npm.cmd install
npm.cmd start
```

### 2. Start Frontend
```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open **http://localhost:5173/** (Public Portal) or **http://localhost:5173/admin** (Admin Dashboard).

---

## Production Build & Deployment

### Frontend Build
```powershell
cd frontend
npm.cmd run build
```
Deploy the generated `frontend/dist/` folder to a static/SPA host (e.g., Vercel, Netlify, or Nginx) with `VITE_API_BASE_URL` pointing to your backend URL.

### Backend Production
Deploy `backend/` to a Node.js host (e.g., Render, Railway, or VPS), configure all `backend/.env` variables, and run `npm start` (`node src/server.js`).

---

## API Endpoints

- `GET /api/health` — Backend health check
- `GET /api/db-test` — MySQL connection & tables check
- `POST /api/registrations` — Patient registration (`name`, `email`, `phone`, `password` -> `users` table with `bcrypt` & `PATIENT` role)
- `GET /api/admin/overview` — Dashboard stats & recent registrations *(requires `x-admin-key`)*
- `GET /api/admin/camps` — List medical camps *(requires `x-admin-key`)*
- `GET /api/admin/participants` — Search/filter/sort participants *(requires `x-admin-key`)*
- `POST /api/admin/participants` — Create participant registration *(requires `x-admin-key`)*
- `PUT /api/admin/participants/:id` — Update participant & camp status *(requires `x-admin-key`)*
- `DELETE /api/admin/participants/:id` — Delete registration *(requires `x-admin-key`)*
