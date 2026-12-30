# APTrack React Learning

AI-Enabled Appointment and Promotion Tracking System rebuilt from scratch with React, `【entity-Express¦canonical_name=Express】` and 【entity-MongoDB¦canonical_name=MongoDB】 for learning.

Users can register, login, create appointment and promotion workflows, add actions to each workflow, and track progress from a protected dashboard.

## Live Demo

https://aptrack-react-learning.onrender.com

Register a new account to try the app.

## Tech Stack

- Frontend: React, Vite, React Router, Lucide React
- Backend: Node.js, `【entity-Express¦canonical_name=Express】`, JWT cookie authentication, bcryptjs
- Database: 【entity-MongoDB¦canonical_name=MongoDB】 Atlas with Mongoose
- Deployment: Render, single Web Service serving React build and API

## Features

- Register, login, logout, protected routes
- Create and list workflows
- Add actions to a workflow
- Dashboard showing total workflows
- Ownership isolation: each user only sees their own workflows
- Production build served by `【entity-Express¦canonical_name=Express】` from the React `dist` folder

## Local Setup

Frontend and backend dependencies:

npm install, then cd backend, npm install, then cd ..

Create root `.env` with VITE_API_BASE_URL=http://localhost:5000/api

Create `backend/.env` from `backend/.env.example` with PORT, NODE_ENV=development, CLIENT_URL=http://localhost:5173, your MONGODB_URI, and a long random JWT_SECRET. Never commit `backend/.env` to GitHub.

Run backend: cd backend, then npm run dev

Run frontend in another terminal: npm run dev

Open http://localhost:5173

## Production Build

Run npm run build, then NODE_ENV=production node backend/server.js

Open http://localhost:5000

In production, `Express` serves the React `dist` folder and the API from the same server.

## Deployment

Deployed on Render as a single Web Service.

Build Command: npm install --include=dev && npm run build

Start Command: node backend/server.js

Environment variables on Render: NODE_ENV=production, CLIENT_URL=https://aptrack-react-learning.onrender.com, MONGODB_URI, JWT_SECRET

MongoDB Atlas Network Access must allow 0.0.0.0/0 for Render to connect.

## Author

Engr Ejike Njuwa, Machpadaco Global Services