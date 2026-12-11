# Task Manager – Week 14_2

## Project Description

Task Manager is a full-stack web application built with React and Express.js. It allows users to create, view, update, complete, and delete daily tasks.

## Live Demo

**Frontend:** https://week14-2-express-rest-api.vercel.app

**Backend API:** https://week14-2-express-rest-api.onrender.com

**GitHub Repository:** https://github.com/rawatimansingh718-Vk/week14-2-express-rest-api

## Technologies Used

- React.js
- React Router
- Node.js
- Express.js
- JavaScript
- HTML5 and CSS3
- Vite
- Render (backend deployment)
- Vercel (frontend deployment)

## Main Features

- Home page with project introduction.
- Tasks page to manage daily tasks.
- About page describing the project.
- Create new tasks.
- View all tasks.
- Update task completion status.
- Delete tasks.
- Responsive layout for mobile and desktop.
- React frontend connected to Express REST API.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Project Structure

```text
week14-2-express-rest-api/
├── backend/
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── exercises/
│   ├── exercise-1-middleware.md
│   ├── exercise-2-post-user.md
│   ├── exercise-3-request-data.md
│   └── exercise-4-middleware-order.md
└── README.md
```

## How to Run Locally

### 1. Run the Backend

```bash
cd backend
npm install
npm start
```

The backend runs on port 3000 by default.

### 2. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:3000
```

Then run:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

## Deployment

- Frontend deployed using Vercel.
- Backend deployed using Render.
- Frontend connects to the backend through the `VITE_API_URL` environment variable.

## Data Storage

This project currently uses temporary in-memory storage. Tasks are not saved permanently in a database and may reset when the backend restarts.

## Learning Outcomes

Through this project, I practiced building REST APIs with Express.js, implementing CRUD operations, using middleware, connecting React to a backend with Fetch API, managing pages with React Router, and deploying a full-stack application.

## Author

**Iman Rawat**  
Computer Engineering Student  
Gachon University
