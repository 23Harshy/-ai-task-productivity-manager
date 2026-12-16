# TaskFlow AI — AI-Powered Task & Productivity Manager

A full-stack task management application designed to help users organize their work, track productivity, and break complex tasks into actionable steps with AI-assisted planning.

Built with **React, Vite, Node.js, Express, MongoDB and Mongoose**, TaskFlow AI combines secure authentication, task management, productivity analytics, and an optional Groq-powered AI assistant in one responsive application.

**Repository:** [GitHub – TaskFlow AI](https://github.com/23Harshy/-ai-task-productivity-manager)

---

## 1. Project Overview

TaskFlow AI provides a centralized workspace where users can manage personal tasks, monitor progress, prioritize responsibilities, and plan complex activities.

The application includes a dashboard with productivity statistics, task filtering and sorting, and AI-assisted task planning.

## Features
- Register/login with hashed passwords and JWT-protected endpoints.
- Create, read, update, delete and search personal tasks.
- Priority, status, category, due date, sorting and filtering.
- Dashboard statistics, completion rate and overdue count.
- AI task breakdown and description generation.
- Mock AI mode works without an API key; optional Groq integration.
- Responsive desktop and mobile interface.

## Tech stack
React + Vite, Node.js, Express, MongoDB + Mongoose, JWT, bcrypt, express-validator, Groq SDK.

## Requirements
- Node.js 20+ and npm
- MongoDB running locally or a MongoDB Atlas connection string

## Run locally
1. Extract the ZIP and open the project folder in VS Code.
2. Start MongoDB locally, or create a MongoDB Atlas database.
3. Copy `.env.example` to `backend/.env`.
4. Set `MONGODB_URI` and a long random `JWT_SECRET` in `backend/.env`.
5. Leave `AI_PROVIDER=mock` for the built-in mock assistant, or set `AI_PROVIDER=groq` and add `GROQ_API_KEY`.
6. Install dependencies from the project root:
   ```bash
   npm install
   npm run install:all
   ```
7. Start both apps:
   ```bash
   npm run dev
   ```
8. Open http://localhost:5173. The API runs at http://localhost:5000.

## Environment variables (backend/.env)
| Variable | Purpose |
|---|---|
| PORT | Express port (default 5000) |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWTs |
| CLIENT_URL | Allowed frontend origin |
| AI_PROVIDER | `mock` or `groq` |
| GROQ_API_KEY | Optional Groq key |
| GROQ_MODEL | Groq model name |

Never commit `.env`. `.env.example` contains placeholders only.

## API overview
All task and AI routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user |
| GET | `/api/tasks` | List tasks; supports `search`, `status`, `priority`, `sort` |
| GET | `/api/tasks/stats` | Dashboard statistics |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/ai/assist` | Generate description or breakdown |

AI request example:
```json
{ "title": "Prepare a portfolio project", "description": "Build and test a task app", "mode": "breakdown" }
```

## Data model
- **User**: name, unique email, password hash, timestamps.
- **Task**: owner reference, title, description, category, priority, status, due date, optional AI steps, timestamps.
- Every task query is scoped to the authenticated user ID.

## Architecture and technical decisions
- React handles presentation and local UI state; `src/api.js` centralizes HTTP requests and JWT attachment.
- Express routes delegate to controllers; Mongoose models define persisted data.
- JWT middleware protects private routes. Passwords are hashed with bcrypt.
- Input validation is applied to registration, login and task creation. Helmet, CORS and API rate limiting provide baseline hardening.
- AI logic lives in a service module. Mock mode is deterministic and needs no secret; Groq mode is optional and keeps the API key on the server.
- MongoDB stores users and tasks. Task documents reference their owner, and API queries always include that owner.

## AI tools and external APIs
- Optional Groq API for generated task descriptions and actionable steps.
- Built-in mock AI fallback for local evaluation when no external key is available.
- During development, disclose any AI coding assistants actually used and describe your own review, testing and modifications accurately.

## Screenshots / demo
Add genuine screenshots or a short screen recording to `screenshots/` after running the app. Do not add fabricated screenshots.

## GitHub organization
Add the official SyncSaS Technologies GitHub organization URL supplied by the recruiter/application brief here: **[Insert verified SyncSaS Technologies GitHub organization URL]**. Verify the exact URL before submission; do not guess it.

## Candidate confirmation
Only include a statement that the work was independently implemented after you have personally reviewed, run, tested and understood the submitted code. AI assistance should be disclosed according to the application instructions.
