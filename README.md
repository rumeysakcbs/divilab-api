# DIVILAB — Task & Project Management REST API

DIVILAB is a backend REST API developed using **Node.js and Express.js** to manage tasks within software development teams.

The application supports task creation, assignment, status tracking, priority management, updating, and deletion.

This project was developed as part of a Node.js Backend Development training program.

## Features

- Create new tasks
- List all tasks
- Retrieve task details by ID
- Update task information
- Delete tasks
- Assign tasks to team members using assignee identifiers
- Track task status and priority
- Log incoming HTTP requests using custom middleware
- Handle basic errors with appropriate HTTP status codes

## Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 5 | REST API framework |
| JavaScript | Backend development |
| Postman | API testing |
| JSON | Data exchange |

## Project Structure

```text
divilab-api/
├── src/
│   ├── app.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── data/
│   │   └── tasks.js
│   ├── middleware/
│   │   └── logger.js
│   └── routes/
│       └── taskRoutes.js
├── docs/
│   ├── proje-tanitim.pdf
│   └── screenshots/
│       ├── T01-create-task.png
│       ├── T02-missing-title.png
│       ├── T03-list-tasks.png
│       ├── T04-get-task.png
│       ├── T05-task-not-found.png
│       ├── T06-update-task.png
│       ├── T07-delete-task.png
│       └── T08-verify-deletion.png
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation

### Prerequisites

- Node.js (tested with v24.1.0)
- npm
- Postman (recommended for API testing)

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/rumeysakcbs/divilab-api.git
cd divilab-api
```


**2. Install dependencies**

```bash
npm install
```

**3. Start the server**

```bash
npm start
```

Alternatively:

```bash
node server.js
```

The server runs at:

```text
http://localhost:3000
```

Expected response from `GET /`:

```json
{
  "message": "DIVILAB API is running"
}
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a new task |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

### Create Task

**POST `/tasks`**

Request body:

```json
{
  "title": "Develop Login API",
  "description": "Implement JWT authentication",
  "priority": "high",
  "status": "todo",
  "assigneeId": "usr_001",
  "projectId": "prj_001"
}
```

Successful response: `201 Created`

The API automatically generates a unique UUID and timestamps.

### Get All Tasks

**GET `/tasks`**

Successful response: `200 OK`

The API returns the task collection and the total number of tasks.

### Get Task by ID

**GET `/tasks/:id`**

Successful response: `200 OK`

If no matching task exists, the API returns `404 Not Found`.

### Update Task

**PUT `/tasks/:id`**

Example request body:

```json
{
  "status": "in_progress",
  "priority": "medium"
}
```

Successful response: `200 OK`

The current implementation updates only the fields included in the request body.

### Delete Task

**DELETE `/tasks/:id`**

Successful response: `204 No Content`

If the task does not exist, the API returns `404 Not Found`.

## Task Data Model

| Field | Type | Description |
|---|---|---|
| id | String (UUID) | Unique task identifier |
| title | String | Task title |
| description | String | Task description |
| status | String | Task status |
| priority | String | Task priority |
| assigneeId | String / null | Assigned employee identifier |
| projectId | String / null | Associated project identifier |
| createdAt | String | Creation timestamp (ISO 8601) |
| updatedAt | String | Last modification timestamp (ISO 8601) |

Default values:

- `status`: `todo`
- `priority`: `medium`
- `assigneeId`: `null`
- `projectId`: `null`

## Logger Middleware

DIVILAB includes a custom middleware that records incoming HTTP requests.

Each log contains:

- Request timestamp
- HTTP method
- Requested endpoint

Example:

```text
[2026-12-09T10:00:00.000Z] GET /tasks
```

## API Testing

The REST API was manually tested using Postman.

| Test ID | Test Scenario | Expected Status |
|---|---|---|
| T01 | Create task | 201 |
| T02 | Create task without title | 400 |
| T03 | List tasks | 200 |
| T04 | Retrieve task by ID | 200 |
| T05 | Retrieve nonexistent task | 404 |
| T06 | Update task | 200 |
| T07 | Delete task | 204 |
| T08 | Verify deleted task | 404 |

### Test Evidence

The Postman test screenshots are available in the `docs/screenshots/` directory.

**T01 — Create task (201)**

![Create Task](docs/screenshots/T01-create-task.png)

**T02 — Create task without title (400)**

![Missing Title](docs/screenshots/T02-missing-title.png)

**T03 — List tasks (200)**

![List Tasks](docs/screenshots/T03-list-tasks.png)

**T04 — Get task by ID (200)**

![Get Task](docs/screenshots/T04-get-task.png)

**T05 — Task not found (404)**

![Task Not Found](docs/screenshots/T05-task-not-found.png)

**T06 — Update task (200)**

![Update Task](docs/screenshots/T06-update-task.png)

**T07 — Delete task (204)**

![Delete Task](docs/screenshots/T07-delete-task.png)

**T08 — Verify deletion (404)**

![Verify Deletion](docs/screenshots/T08-verify-deletion.png)
## Current Limitations

- Task data is stored in an in-memory JavaScript array.
- Data is lost when the server restarts.
- Authentication and authorization are not implemented.
- User and Project CRUD modules have not been implemented.
- The `assigneeId` and `projectId` fields are stored without verifying corresponding records.
- Advanced input validation, filtering, pagination, and reporting are not implemented.

## Future Improvements

- Database integration for persistent storage
- User and Project management modules
- Authentication and role-based authorization
- Input validation middleware
- Task filtering, searching, and pagination
- Task reporting and statistics
- Automated API tests

## Project Status

**Version:** 1.0.0

**Status:** Core backend functionality implemented and manually tested.

The initial version demonstrates REST API development, routing, CRUD operations, middleware usage, and basic error handling with Node.js and Express.js.
