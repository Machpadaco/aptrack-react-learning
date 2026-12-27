# APTrack React Learning

AI-Enabled Appointment and Promotion Tracking System rebuilt from scratch for learning React, 【entity-Express¦canonical_name=Express】, and MongoDB.

Built by Machpadaco Global Services. Instructor: Engr Ejike Njuwa.

## Tech Stack

- Frontend: React, Vite, React Router
- Backend: Node.js, 【entity-Express¦canonical_name=Express】
- Database: MongoDB Atlas with Mongoose
- Auth: JWT in httpOnly cookie

## Project Structure

- `src/` React frontend
- `backend/` 【entity-Express¦canonical_name=Express】 API
- `dist/` production frontend build, generated, not committed

## Local Development

Install frontend dependencies:

    npm install

Install backend dependencies:

    npm install --prefix backend

Create `backend/.env` from `backend/.env.example` and fill real values locally. Never commit `backend/.env`.

Create root `.env` for local frontend development:

    VITE_API_BASE_URL=http://localhost:5000/api

Run backend in one terminal:

    cd backend
    npm run dev

Run frontend in another terminal from project root:

    npm run dev

Open http://localhost:5173

## Production Build

`.env.production` sets `VITE_API_BASE_URL=/api` for single-service deployment.

Build:

    npm run build

Start production server from project root:

    NODE_ENV=production CLIENT_URL=http://localhost:5000 npm start

Open http://localhost:5000

## Deployment, Render Single Web Service

- Root Directory: leave blank
- Build Command: `npm install && npm run build`
- Start Command: `npm start`

Environment variables on Render:

- `NODE_ENV=production`
- `CLIENT_URL=https://your-render-url.onrender.com`
- `MONGODB_URI=your MongoDB Atlas connection string`
- `JWT_SECRET=your long random secret`

Do not set `PORT`, Render provides it.

## API Routes

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/workflows`
- `POST /api/workflows`
- `DELETE /api/workflows/:id`
- `GET /api/workflows/:workflowId/actions`
- `POST /api/workflows/:workflowId/actions`
- `PUT /api/workflows/:workflowId/actions/:actionId`
- `DELETE /api/workflows/:workflowId/actions/:actionId`

## Known Issues

- Local development uses two servers, frontend 5173 and backend 5000. Production uses one server, backend serves built frontend.
- In Git Bash, do not pass `VITE_API_BASE_URL=/api` on command line. Git Bash converts `/api` to a Windows path. Use `.env.production` instead.