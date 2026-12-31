# Daily Task Manager

A beginner-friendly starter project with a React client and an Express server.
The apps are separate and run in separate terminals.

## Project structure

- `client/` contains the React app powered by Vite.
- `server/` contains the Express app, API routes, controller, model, and tests.
- `.env.example` shows the environment variables needed by the server.

## Start the React client

In one terminal, from the project root:

```bash
npm --prefix client install
npm --prefix client run dev
```

Open the local address printed by Vite in your browser. The development server
forwards `/api` requests to the Express server at `http://localhost:5000`.

## Start the Express server

First install the server dependencies and copy the example environment file:

```powershell
cd server
npm install
Copy-Item ..\.env.example .env
```

Make sure MongoDB is running locally. The example URI connects to a local
MongoDB database named `daily-task-manager`. If you use MongoDB Atlas or a
different local setup, put your connection string in `server/.env`. Keep real
credentials there; never commit them.

Start the backend:

```bash
npm run dev
```

Run the client and server in separate terminals. The frontend needs the server
to be running and connected to MongoDB.

When the connection works, the server prints `Connected to MongoDB.` and then
prints the port it is listening on (port `5000` by default). If the URI is
missing or MongoDB cannot be reached, it prints a clear error without
including the connection string and does not start the API.

## Task API

- `GET http://localhost:5000/api/tasks` returns all saved tasks.
- `POST http://localhost:5000/api/tasks` creates a task. Send JSON like:

```json
{
  "title": "Learn MongoDB",
  "completed": false
}
```

The title is required. `completed` is optional and defaults to `false`; when
provided, it must be a boolean. A successful POST returns status `201`.

- `PUT http://localhost:5000/api/tasks/:id` updates a task's title. Send
  `{"title":"Updated title"}`; an empty title is rejected.
- `PATCH http://localhost:5000/api/tasks/:id` updates completion status. Send
  `{"completed":true}` or `{"completed":false}`.
- `DELETE http://localhost:5000/api/tasks/:id` deletes the task.

For update and delete requests, an invalid MongoDB ID returns `400`, and a
valid ID that does not match a task returns `404`.

You can try the endpoints from another terminal while the server is running:

```bash
curl http://localhost:5000/api/tasks
curl -X POST http://localhost:5000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Learn MongoDB\",\"completed\":false}"
curl -X PUT http://localhost:5000/api/tasks/507f1f77bcf86cd799439011 -H "Content-Type: application/json" -d "{\"title\":\"Updated title\"}"
curl -X PATCH http://localhost:5000/api/tasks/507f1f77bcf86cd799439011 -H "Content-Type: application/json" -d "{\"completed\":true}"
curl -X DELETE http://localhost:5000/api/tasks/507f1f77bcf86cd799439011
```

Run the backend tests from the project root:

```bash
npm --prefix server test
```

The tests use a mocked model for API behavior, so they do not need a running
MongoDB instance.
