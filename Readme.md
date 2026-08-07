# Task 35 - MongoDB (To-Do List backend + connecting it to the frontend)

## Part 1 - Backend (Node.js, Express, MongoDB)

Built the actual backend for the To-Do app based on the APIs planned in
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
- Anything else unexpected -> 500 (caught by the error handler in server.js)

### How I tested it
I could not use a real MongoDB connection to test in my own dev sandbox
without a live connection string, so I temporarily swapped in a small fake
in-memory version of the Task model with the same function names Mongoose
uses (find, findById, findByIdAndUpdate, findByIdAndDelete, save) and ran
20 automated checks against every endpoint through the real
service/controller/route code - covering normal creates, updates, deletes,
search, and all the error cases (missing title, bad id, invalid status
value, etc). All 20 passed. Then I put the real MongoDB-connected files
back before finalizing. You will need your own real MongoDB connection
string in .env for this to actually run.

### How to run
1. cd backend
2. npm install
3. copy .env.example to .env and fill in your own MONGO_URI (from
   MongoDB Atlas, free tier works fine) and PORT (defaults to 5000)
4. npm start
5. test with Postman or just open http://localhost:5000/api/tasks in
   your browser (should show an empty array [] at first)

## Part 2 - Connecting the React Frontend

### What I did
- installed axios
- made src/api.js with all the functions to call the backend (getTasks,
  createTask, updateTask, updateStatus, deleteTask)
- App.jsx calls these functions: loads the list on page load, adding a
  task, editing a task, checking it off (calls the status endpoint),
  deleting, and a live search box that re-fetches with the search query
- shows a loading message while fetching, and an error message if the
  backend request fails (e.g. backend isn't running)

### API URL
The frontend looks for VITE_API_URL as an environment variable, and
falls back to http://localhost:5000/api/tasks if that's not set. So for
local dev it just works against the backend running on port 5000, no
extra config file needed. For the real deployed version, set
VITE_API_URL to your deployed backend's URL (see deploy notes below).

### How I tested it
Ran the actual backend (same code, same fake DB swap used just for local
testing) on port 5000 and hit it with curl using the exact same
request/response shapes the React code sends and expects - confirmed the
add-task flow and the load-tasks flow both work end to end against the
real backend code. Also did a normal `npm run build` on the frontend to
confirm it compiles cleanly with no errors.

### How to run
1. cd frontend
2. npm install
3. make sure the backend is running first (see Part 1)
4. npm run dev
5. open the local dev URL it gives you, should load the to-do list from
   the backend

## Deploying (I could not do this part myself)

I don't have network access to Render or Netlify from where I'm working,
so I couldn't actually deploy this for you, sorry about that - here's
what to do:

### Backend on Render
1. push the backend folder to a GitHub repo
2. go to render.com, New -> Web Service, connect that repo
3. set the root directory to backend (if it's in a subfolder of your repo)
4. build command: npm install
5. start command: npm start
6. add environment variables in Render's dashboard: MONGO_URI and PORT
   (Render sets PORT automatically usually, but MONGO_URI you need to
   add yourself, same value as your local .env)
7. once deployed you'll get a URL like https://your-app.onrender.com

### Frontend on Netlify
1. in frontend, create a .env file with:
   VITE_API_URL=https://your-app.onrender.com/api/tasks
   (using your actual Render backend URL)
2. npm run build
3. go to netlify's drop page (app.netlify.com/drop) and drag in the
   dist folder, same idea as Vercel Drop
4. that's it, your frontend should now be live and talking to the
   deployed backend

## Possible challenges (asked for in the task)

- CORS: the backend needs the cors package enabled (already included)
  otherwise the deployed frontend won't be able to call the deployed
  backend from a different domain.
- Free tier Render backends go to sleep after inactivity, so the first
  request after a while can be slow - not a bug, just something to know
  about when demoing it.
- Environment variables need to be set separately in Render and Netlify's
  dashboards, they don't read your local .env file.
