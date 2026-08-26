# Task Manager Web Application

A full-stack task management app with JWT-based authentication, built with React (frontend) and Express + MongoDB (backend). Users can sign up, log in, and manage their own tasks — create, edit, mark complete, and delete — with each user's data isolated from every other user's.

## Features

- Secure signup/login with JWT authentication and bcrypt password hashing
- Protected dashboard route — unauthenticated users are redirected to login
- Full task CRUD: create, read, update, delete
- Toggle task completion status directly from the dashboard
- Per-user data isolation (a user can never view or modify another user's tasks)
- Structured loading skeletons while data is fetching
- Dismissible error notification banners on failed API requests

## Tech Stack

**Frontend:** React, Vite, React Router, Axios
**Backend:** Node.js, Express, Mongoose
**Database:** MongoDB (Atlas)
**Auth:** JSON Web Tokens (jsonwebtoken), bcryptjs

## Project Structure

```
Week-8-CSE-230/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controllers/    # Auth and task business logic
│   ├── middleware/      # JWT verification middleware
│   ├── models/          # Mongoose schemas (User, Task)
│   ├── routes/          # Express route definitions
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/  # TaskCard, TaskForm, Notification, TaskSkeleton, ProtectedRoute
│       ├── context/     # AuthContext (token/user state)
│       ├── pages/       # Login, Signup, Dashboard
│       └── services/    # Axios API instance
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- A MongoDB Atlas account (or a local MongoDB instance)

### 1. Clone the repository
```bash
git clone https://github.com/sudin-rokaya/Week-8-CSE-230.git
cd Week-8-CSE-230
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with the following variables:
```env
PORT=5001
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_own_long_random_secret
JWT_EXPIRES_IN=1d
```

- `MONGODB_URI` — get this from MongoDB Atlas: Database → Connect → Drivers, then copy the connection string and replace `<password>` with your database user's password.
- `JWT_SECRET` — any long random string (used to sign and verify tokens). Do not reuse the placeholder value from development.

Start the backend:
```bash
npm run dev
```
You should see `MongoDB connected succesfully` and `Server running on http://localhost:5001` in the terminal.

### 3. Frontend setup
```bash
cd ../frontend
npm install
```

Create a `.env` file inside `frontend/`:
```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:
```bash
npm run dev
```
Open the URL Vite prints (typically `http://localhost:5173`) in your browser.

## API Endpoints

| Method | Endpoint            | Description                  | Auth Required |
|--------|----------------------|-------------------------------|----------------|
| POST   | `/api/auth/signup`   | Create a new account          | No             |
| POST   | `/api/auth/login`    | Log in and receive a JWT      | No             |
| GET    | `/api/tasks`         | Get all tasks for the logged-in user | Yes     |
| GET    | `/api/tasks/:id`      | Get a single task             | Yes            |
| POST   | `/api/tasks`          | Create a new task             | Yes            |
| PUT    | `/api/tasks/:id`      | Update a task (or toggle `isCompleted`) | Yes  |
| DELETE | `/api/tasks/:id`      | Delete a task                 | Yes            |

Protected routes require an `Authorization: Bearer <token>` header, where `<token>` is the JWT returned from signup or login.

## Verifying the Database Connection

1. Start the backend with `npm run dev`.
2. A successful connection logs `MongoDB connected succesfully` to the terminal.
3. Open MongoDB Atlas → Browse Collections to confirm `users` and `tasks` collections are being populated as you sign up and create tasks through the app.

## Author

Sudin Rokaya — CSE230: Web Design and Development
