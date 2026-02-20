# Todo App

A simple todo application with role-based task assignment system.

## Features

- **Level 1**: RESTful APIs for task management
- **Level 2**: Web interface with EJS templates and progress tracking
- **Level 3**: Role-based access control and multi-user task assignment

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env` file with MongoDB URI
4. Run: `npm run dev`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tasks (Level 1)
- `GET /api/tasks/all` - Get all tasks
- `GET /api/tasks/user/:username` - Get tasks by username
- `GET /api/tasks/today` - Get today's tasks
- `GET /api/tasks/uncompleted` - Get uncompleted tasks
- `GET /api/tasks/lastname/:lastName` - Get tasks by last name

### Tasks (Level 3)
- `POST /api/tasks/create` - Create new task
- `POST /api/tasks/assign/:taskId` - Assign task to user (Admin only)
- `PUT /api/tasks/complete/:taskId` - Mark task as completed
- `DELETE /api/tasks/delete/:taskId` - Delete task (Admin only)

## Database Collections

### Users
- username (unique)
- email (unique)
- firstName
- lastName
- password (hashed)
- role (admin/normal)

### Tasks
- title
- description
- creator (userId)
- assignees (array of users)
- status (pending/in-progress/completed)
- priority (low/medium/high)
- dueDate
- completedAt