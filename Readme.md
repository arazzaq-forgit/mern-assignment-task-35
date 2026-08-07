# Task 35 - MongoDB (To-Do List backend + connecting it to the frontend)

## Part 1 - Backend (Node.js, Express, MongoDB)

Built the backend for the To-Do app based on the APIs I planned out in
Task 34.

### Structure
- server.js - sets up express, connects to MongoDB, mounts routes
- config/db.js - the mongoose connection
- models/Task.js - the Task schema (title, description, completed, createdAt)
- services/taskService.js - talks to the database (find, create, update, delete)
- controllers/taskController.js - handles requests/responses, validation,
  status codes
- routes/taskRoutes.js - maps URLs to controller functions

### Endpoints
- GET /api/tasks - get all tasks (supports ?search=keyword to filter by title)
- GET /api/tasks/:id - get one task
- POST /api/tasks - create a task (title required)
- PUT /api/tasks/:id - update a task's title/description
- PATCH /api/tasks/:id/status - update just the completed field
- DELETE /api/tasks/:id - delete a task

### Error handling
- Missing title on create/update -> 400
- Invalid completed value on status update -> 400
- Task id not found -> 404
- Unknown route -> 404
- Anything else unexpected -> 500

### How to run
1. cd backend
2. npm install
3. copy .env.example to .env and fill in your MongoDB connection string
   (MONGO_URI) and PORT
4. npm start
5. test with Postman or open http://localhost:5000/api/tasks in the
   browser

## Part 2 - Connecting the React Frontend

- installed axios
- made src/api.js with all the functions to call the backend (getTasks,
  createTask, updateTask, updateStatus, deleteTask)
- App.jsx uses these to load the task list on page load, add a task, edit
  a task, mark it complete/incomplete, delete it, and search
- shows a loading message while fetching, and an error message if the
  backend request fails

### API URL
The frontend reads VITE_API_URL from an environment variable and falls
back to http://localhost:5000/api/tasks if it's not set, so local dev
works against the backend on port 5000 without extra setup. For the
deployed version I set VITE_API_URL to the deployed backend URL.

### How to run
1. cd frontend
2. npm install
3. make sure the backend is running first
4. npm run dev

## Deploying

### Backend on Render
1. pushed the backend folder to GitHub
2. render.com -> New -> Web Service -> connected the repo
3. root directory: backend, build command: npm install, start command: npm start
4. added MONGO_URI and PORT as environment variables in Render's dashboard

### Frontend on Netlify
1. set VITE_API_URL in frontend/.env to the deployed Render backend URL
2. npm run build
3. dragged the dist folder into Netlify Drop

## Challenges I faced

- Had to enable CORS on the backend (added the cors package) otherwise
  the deployed frontend couldn't call the deployed backend since they're
  on different domains.
- Render's free tier puts the backend to sleep after inactivity, so the
  first request after it's been idle takes a while to respond, just
  something to keep in mind when testing the live link.
- Environment variables have to be set separately in Render and Netlify's
  dashboards, they don't read from the local .env file.
- Had some trouble at first with MongoDB authentication failing, turned
  out to be a password issue in the connection string, fixed by
  regenerating the password in Atlas and updating the .env file.