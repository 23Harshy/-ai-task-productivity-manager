# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication
Register: `POST /auth/register` — `{ "name": "A User", "email": "a@example.com", "password": "minimum8chars" }`
Login: `POST /auth/login` — `{ "email": "a@example.com", "password": "minimum8chars" }`
Both return `{ token, user }`. Use `Authorization: Bearer <token>` for protected endpoints.

## Tasks
- `GET /tasks?search=&status=&priority=&category=&sort=createdAt`
- `GET /tasks/stats`
- `POST /tasks` — title (required), description, category, priority (`Low|Medium|High`), status (`Todo|In Progress|Completed`), dueDate, steps.
- `PATCH /tasks/:id` — partial task fields.
- `DELETE /tasks/:id`

## AI
`POST /ai/assist` with `{ "title": "Plan a release", "description": "", "mode": "breakdown" }`.
`mode` is `breakdown` or `description`. Response includes provider (`mock` or `groq`) and generated `steps` or `description`.

## Error format
Errors return JSON such as `{ "message": "Task not found" }` with an appropriate HTTP status.
