# APTrack React Learning

AI-Enabled Appointment and Promotion Tracking System rebuilt from scratch with React, 【entity-Express¦canonical_name=Express】 and MongoDB for learning.

Users can register, login, create appointment and promotion workflows, add actions to each workflow, and track progress from a protected dashboard.

## Live Demo

https://aptrack-react-learning.onrender.com

Register a new account to try the app.

## Tech Stack

- Frontend: React, Vite, React Router, Lucide React
- Backend: Node.js, 【entity-Express¦canonical_name=Express】, JWT cookie authentication, bcryptjs
- Database: MongoDB Atlas with Mongoose
- Deployment: Render, single Web Service serving React build and API

## Features

- Register, login, logout, protected routes
- Create and list workflows
- Add actions to a workflow
- Dashboard showing total workflows
- Ownership isolation: each user only sees their own workflows
- Production build served by 【entity-Express¦canonical_name=Express】 from the React `dist` folder

## Local Setup

Frontend and backend dependencies:

```bash
npm install
cd backend
npm install
cd ..