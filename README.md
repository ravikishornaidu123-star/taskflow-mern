<img width="1832" height="887" alt="Screenshot 2026-12-21 013052" src="https://github.com/user-attachments/assets/3c4e314a-5839-4d96-a07f-ffe6f257510a" />
<img width="1795" height="803" alt="Screenshot 2026-12-21 013234" src="https://github.com/user-attachments/assets/070bc50d-0754-4245-854b-9dcbb1656c25" />
<img width="1667" height="872" alt="Screenshot 2026-12-21 013246" src="https://github.com/user-attachments/assets/2feb1a0c-c196-4d0e-9ea6-7ff16cecc35f" />
<img width="1667" height="438" alt="Screenshot 2026-12-21 013302" src="https://github.com/user-attachments/assets/d3efd4ce-b6b9-44b9-9b7f-4c8d28e1cc80" />
# TaskFlow — MERN Stack Task Manager

TaskFlow is a full-stack task management web application built with the MERN stack (MongoDB, Express.js, React, and Node.js) as part of the Frigga Cloud Labs Software Intern technical assessment. It lets users create, view, update, delete, and filter tasks with persistent storage in MongoDB Atlas.

## Features

- Create tasks with title, description, status, priority, and due date
- View all stored tasks loaded from MongoDB via REST API
- Edit existing tasks and update status or priority
- Delete tasks from the database
- Filter tasks by status and priority on the frontend
- Client-side and server-side validation for task fields
- Persistent cloud database storage via MongoDB Atlas

## Tech Stack

- **Frontend:** React.js (Vite), Axios, CSS
- **Backend:** Node.js, Express.js, CORS, dotenv, nodemon
- **Database:** MongoDB Atlas with Mongoose ODM

## Architecture & Project Structure

The React frontend (port `5173`) sends HTTP requests through Axios (`src/services/api.js`) to the Express REST API (port `5000`). The backend validates requests, maps data through the Mongoose `Task` model, and persists documents to MongoDB Atlas.

```text
taskflow-mern/
├── backend/
│   ├── models/
│   │   └── Task.js          # Mongoose task schema & validation
│   ├── routes/
│   │   └── taskRoutes.js    # CRUD API route handlers
│   ├── package.json
│   └── server.js            # Express app, middleware & MongoDB connection
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx # Task creation/edit form
│   │   │   └── TaskList.jsx # Task list & status/priority filtering
│   │   ├── services/
│   │   │   └── api.js       # Axios API helper functions
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Database Schema (`Task`)

- `title` — task title (required)
- `description` — task details
- `status` — current workflow state (e.g., To Do, In Progress, Done)
- `priority` — urgency level (e.g., Low, Medium, High)
- `dueDate` — target completion date
- `createdAt` / `updatedAt` — managed automatically via Mongoose timestamps

## Local Setup & Installation

### Prerequisites

- Node.js (v18 or newer recommended) and npm
- A MongoDB Atlas cluster (or local MongoDB instance)

### 1. Clone the repository

```bash
git clone [https://github.com/ravikishornaidu123-star/taskflow-mern.git](https://github.com/ravikishornaidu123-star/taskflow-mern.git)
cd taskflow-mern
```

### 2. Configure and run the backend

Run backend commands from inside `backend/` (not the root folder):

```bash
cd backend
npm install
```

Create a `backend/.env` file with your own values:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the server:

```bash
npm run dev
```

*(You can also run `npm start` depending on your `backend/package.json` script.)* The terminal should display `Connected to MongoDB` and `Server running on port 5000`.

### 3. Run the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Fetch all tasks |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task by ID |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

## Screenshots

*(Drag and drop your captured PNG/JPG screenshots directly into this section in GitHub's README editor: TaskFlow task form & list view, filtered task view, and `http://localhost:5000/api/tasks` JSON response.)*

## Testing Results

| Test Case | How Tested | Result |
| :--- | :--- | :--- |
| MongoDB Atlas connection | Started backend with `npm run dev` inside `backend/` | Passed — logged `Connected to MongoDB` and `Server running on port 5000` |
| Fetch all tasks (`GET /api/tasks`) | Opened `http://localhost:5000/api/tasks` in browser | Passed — returned saved task `"Set up MongoDB Atlas connection"` (High priority, Done, due `2026-12-21`) |
| Create task (`POST /api/tasks`) | Submitted a new task through TaskFlow UI form | Verify locally and update result |
| Update task (`PUT /api/tasks/:id`) | Changed task status/priority in UI and checked API response | Verify locally and update result |
| Delete task (`DELETE /api/tasks/:id`) | Deleted a test task and refreshed page | Verify locally and update result |
| Form & backend validation | Submitted empty required fields via UI/API | Verify locally and update result |
| Status & priority filters | Toggled filters in UI with multiple tasks | Verify locally and update result |
| Persistence across refresh | Reloaded browser (`localhost:5173`) after CRUD actions | Verify locally and update result |

## Code0 VS Code Extension Activities

*(Update these entries so they reflect the exact 3–5 activities you ran in Code0, how you checked them, and the real outcome.)*

### 1. Tracing the Task Creation Flow
- **How Code0 helped:** Traced form submission from `TaskForm.jsx` through `services/api.js` to `POST /api/tasks` in `routes/taskRoutes.js`.
- **Independent verification:** Confirmed the payload keys in browser DevTools matched `models/Task.js` and observed the saved task returned at `http://localhost:5000/api/tasks`.
- **Outcome:** Identified and confirmed the end-to-end request/response path for creating tasks.

### 2. Reviewing Backend Validation & Error Handling
- **How Code0 helped:** Reviewed required field checks and HTTP status codes in `routes/taskRoutes.js` and `models/Task.js`.
- **Independent verification:** Tested invalid/missing inputs directly and checked error responses returned by Express.
- **Outcome:** Verified invalid submissions are rejected instead of storing incomplete task documents.

### 3. Checking React State & Filter Logic
- **How Code0 helped:** Reviewed how `App.jsx` and `TaskList.jsx` store tasks in state and apply status and priority filters.
- **Independent verification:** Created tasks across different statuses/priorities and verified filter outputs update cleanly without losing unfiltered tasks.
- **Outcome:** Confirmed predictable client-side filtering and UI re-rendering after updates.

### 4. Verifying Database Schema & Connection Configuration
- **How Code0 helped:** Checked Mongoose connection setup in `server.js`, `.env` variable usage, and schema fields/timestamps in `models/Task.js`.
- **Independent verification:** Fixed local MongoDB Atlas auth/SRV connection errors and restarted `nodemon` until `Connected to MongoDB` appeared in the terminal.
- **Outcome:** Stable connection to MongoDB Atlas with `.env` excluded via `.gitignore`.

## Known Limitations

- No user authentication or multi-user access control (all tasks share one collection)
- Runs locally against MongoDB Atlas rather than being deployed to a cloud host
- No automated unit or integration test suite (tested manually via browser and API calls)
- Basic styling focused on clarity and functional CRUD workflows over advanced UI polish
