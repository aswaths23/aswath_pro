<<<<<<< HEAD
# WorkBridge — Freelance Marketplace (MERN Stack)

A full-stack freelance marketplace connecting clients with freelancers (a simplified Upwork clone), built with MongoDB, Express.js, React.js, and Node.js.

## Tech Stack
- **Frontend:** React.js (Vite), React Router, Axios, CSS3
- **Backend:** Node.js, Express.js, REST APIs, `express-validator`
- **Database:** MongoDB + Mongoose
- **Auth:** JWT, `bcryptjs`, role-based access control (`client` / `freelancer`)

## Features
- **Authentication:** Register/login as Client or Freelancer with JWT & protected routes.
- **Client:** Client Dashboard, Post Project, Manage Projects (edit status / delete), review proposals, Accept/Reject freelancers.
- **Freelancer:** Freelancer Dashboard, Freelancer Profile (skills, hourly rate, experience, portfolio), Browse/Search/Filter Projects, Submit Proposals, My Applications tracker.

## API Endpoints
- `GET /api/health` — Health check
- `POST /api/auth/register` | `POST /api/auth/login` | `GET /api/auth/me`
- `GET /api/projects` | `GET /api/projects/my` | `GET /api/projects/:id` | `POST /api/projects` | `PUT /api/projects/:id` | `DELETE /api/projects/:id`
- `GET /api/profiles/me` | `PUT /api/profiles/me` | `GET /api/profiles/:userId`
- `POST /api/applications` | `GET /api/applications/my` | `GET /api/applications/project/:projectId` | `PATCH /api/applications/:id/status`

## Setup & Run Instructions

### 1. Environment Variables
Create `backend/.env` from `backend/.env.example` and `frontend/.env` from `frontend/.env.example`:
- `backend/.env`: `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`
- `frontend/.env`: `VITE_API_URL=http://localhost:5000/api`

### 2. Install Dependencies
```powershell
cd backend
npm.cmd install

cd ..\frontend
npm.cmd install
```

### 3. Run Locally
In two separate terminals:
```powershell
# Terminal 1 (Backend)
cd backend
npm.cmd run dev

# Terminal 2 (Frontend)
cd frontend
npm.cmd run dev
```

### 4. Production Build (Frontend)
```powershell
cd frontend
npm.cmd run build
```
=======
# aswath_pro
>>>>>>> 73d878ab7dd7ea0322c1f440f7fb9981fc22d06f
