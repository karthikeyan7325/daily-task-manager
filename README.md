# Daily Task Manager

A simple and beginner-friendly **MERN Stack Task Management Application** that helps users manage their daily activities. Users can create, view, edit, complete, and delete tasks. Tasks are stored in MongoDB, so they remain available even after refreshing the application.

## Features

- Add new tasks.
- View all saved tasks.
- Edit existing task titles.
- Mark tasks as completed or incomplete.
- Delete tasks.
- Display loading, empty, and error states.
- Store tasks permanently using MongoDB.
- Validate task input and handle API errors.

## Tech Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB object modelling |
| Vite | Frontend development tool |
| CSS | Styling |

## Project Structure

```text
daily-task-manager/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── test/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

## Application Architecture

1. The user interacts with the React frontend.
2. React sends HTTP requests to the Express API.
3. Express routes forward requests to the task controller.
4. The controller performs operations using the Mongoose model.
5. MongoDB stores and retrieves task information.
6. The backend sends the response to React, which updates the interface.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/karthikeyan7325/daily-task-manager.git
cd daily-task-manager
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the example value with your own MongoDB connection string. Never upload real database credentials to GitHub.

### 3. Start the backend

From the `server` folder:

```bash
npm run dev
```

The server should connect to MongoDB and listen on port `5000`.

### 4. Start the frontend

Open another terminal from the project root:

```bash
npm --prefix client install
npm --prefix client run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173/`

Keep both frontend and backend servers running.

## API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task title |
| PATCH | `/api/tasks/:id` | Update completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example POST Request

```json
{
  "title": "Learn MERN Stack",
  "completed": false
}
```

### Example PATCH Request

```json
{
  "completed": true
}
```

The API includes input validation and error handling for invalid task data and MongoDB IDs, missing tasks, and server errors.

## Testing

Run the backend automated tests from the project root:

```bash
npm --prefix server test
```

The API tests use a mocked model, so MongoDB does not need to be running for those tests.

The following checks were also performed during development:

- Tested task creation and retrieval using API requests.
- Tested task title updates and completion status updates.
- Tested task deletion.
- Verified MongoDB Atlas persistence.
- Tested adding, editing, completing, and deleting tasks through the React interface.
- Refreshed the browser to verify that saved tasks remained available.
- Verified the frontend production build.

## AI-Assisted Development Experience

I used **Code0** during development to understand and build the application step by step.

The following are some of the development activities where Code0 assisted:

### 1. Project Structure Setup
- **Code0 helped with:** Creating the initial React and Express folder structure and starter files.
- **My verification:** Checked the generated folders and project files.
- **Outcome:** Established a clean client-server project structure.

### 2. Backend API Development
- **Code0 helped with:** Creating Express routes, controllers, and CRUD operations.
- **My verification:** Tested GET, POST, PUT, PATCH, and DELETE requests.
- **Outcome:** Implemented the task management API.

### 3. MongoDB Integration
- **Code0 helped with:** Setting up Mongoose models and MongoDB connection logic.
- **My verification:** Connected the application to MongoDB Atlas and checked that created tasks were saved and retrieved.
- **Outcome:** Added database persistence.

### 4. API Validation and Testing
- **Code0 helped with:** Adding request validation, error handling, and backend automated tests.
- **My verification:** Ran the backend test command and checked API responses.
- **Outcome:** Backend tests passed, with 8 tests successful.

### 5. React Frontend Development
- **Code0 helped with:** Building the React interface and connecting it to backend APIs.
- **My verification:** Manually tested adding, editing, completing, deleting, and refreshing tasks.
- **Outcome:** Completed the frontend and verified the main task workflows.

### My Learning Experience

This project helped me understand how the frontend, backend, and database work together in a MERN application.

I used AI assistance during development, but also ran commands, tested API endpoints, checked database operations, and verified the application workflows myself.

## Future Improvements

- Add user authentication and individual task management.
- Add task due dates and priority levels.
- Add task search and filtering.
- Improve the user interface for mobile devices.

## Author

**Karthikeyan P S**

GitHub: https://github.com/karthikeyan7325

Project Repository: https://github.com/karthikeyan7325/daily-task-manager
