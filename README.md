# MERN Job Portal

A clean, modular MERN application where **Admins** can post/manage jobs and view applications, and **Users** can browse jobs, filter/search, and apply with resume uploads.

## Tech
- Frontend: React (Vite), Tailwind CSS, Axios
- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Auth: JWT with role-based access (`admin`, `user`)
- Uploads: Multer (PDF/DOC to `/uploads/resumes`)

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env           # update values if needed
npm install
npm run dev                    # or: npm start
```
The backend runs on `http://localhost:5000` and serves resumes under `/uploads`.

### 2) Frontend
```bash
cd ../frontend
cp .env.example .env           # ensure VITE_API_URL matches backend, default is http://localhost:5000/api
npm install
npm run dev
```
Frontend: `http://localhost:5173`

## Roles
- Register with role **admin** to access the Admin Dashboard (link in navbar).
- Register with role **user** to apply to jobs.

## Folder Structure
See `backend/src` and `frontend/src` for models, controllers, routes, components, and pages.

## Notes
- Resumes are stored in `backend/uploads/resumes` and served statically.
- Duplicate applications by the same user to the same job are prevented.
- Admin can create, edit (title quick-edit), delete jobs, and view applicants with resume links.
