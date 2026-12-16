# TaskFlow AI — AI-Powered Task & Productivity Manager

A full-stack task management application designed to help users organize their work, track productivity, and break complex tasks into actionable steps with AI-assisted planning.

Built with **React, Vite, Node.js, Express, MongoDB and Mongoose**, TaskFlow AI combines secure authentication, task management, productivity analytics, and an optional Groq-powered AI assistant in one responsive application.

**Repository:** [GitHub – TaskFlow AI](https://github.com/23Harshy/-ai-task-productivity-manager)

---

## 1. Project Overview

TaskFlow AI provides a centralized workspace where users can manage personal tasks, monitor progress, prioritize responsibilities, and plan complex activities.

The application includes a dashboard with productivity statistics, task filtering and sorting, and AI-assisted task planning.

### Key Features

- **User Authentication:** Secure registration and login using JWT authentication and bcrypt password hashing.
- **Task Management:** Create, view, update, delete and search personal tasks.
- **Task Organization:** Categorize tasks and assign priorities, statuses and due dates.
- **Productivity Dashboard:** Monitor total tasks, completed tasks, tasks in progress, overdue tasks and completion percentage.
- **Search and Filtering:** Search tasks and filter by status and priority, with sorting options.
- **AI Task Breakdown:** Convert larger tasks into smaller, actionable steps.
- **AI Description Generation:** Generate or improve task descriptions.
- **Responsive Interface:** Dashboard designed for desktop and mobile screens.
- **Secure API:** Protected routes, input validation, HTTP security headers and rate limiting.

---

## 2. Application Dashboard

The following screenshots show the TaskFlow AI dashboard and local development environment.

### TaskFlow AI Dashboard

![TaskFlow AI Dashboard](screenshots/taskflow-dashboard.png)

### Development Environment

![TaskFlow AI Development Environment](screenshots/taskflow-development.png)

*Dashboard demonstration: task overview, productivity statistics, completion progress, task search, filters, priority labels and AI-generated action steps.*

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite |
| UI and Icons | CSS3, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Validation | express-validator |
| Security | Helmet, CORS, Express Rate Limit |
| AI Integration | Groq SDK, Mock AI provider |
| Development Tools | Git, GitHub, npm, Nodemon |

---

## 4. Project Architecture

TaskFlow AI follows a modular client-server architecture.

- The React frontend manages the user interface and application state.
- The Express backend exposes REST API endpoints.
- JWT middleware protects authenticated operations.
- Controllers handle application business logic.
- Mongoose models define database structures.
- The AI service handles mock or Groq-based task assistance.

### High-Level Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[API Request Layer]
    C --> D[Express REST API]

    D --> E[JWT Authentication Middleware]
    E --> F[Route Controllers]

    F --> G[Authentication Controller]
    F --> H[Task Controller]
    F --> I[AI Controller]

    G --> J[(MongoDB)]
    H --> J

    I --> K[AI Service]
    K --> L{AI Provider}
    L --> M[Mock AI]
    L --> N[Groq API]

    M --> O[AI Response]
    N --> O
    O --> B
    J --> B
```

---

## 5. System Workflow

### A. Authentication Workflow

1. A user registers or logs in through the React interface.
2. The frontend sends credentials to the Express API.
3. The backend validates the input.
4. Passwords are securely hashed during registration using bcrypt.
5. During login, bcrypt verifies the submitted password.
6. The backend generates a signed JWT.
7. The frontend stores the token and attaches it to subsequent API requests.
8. Protected backend routes verify the token before processing requests.

### B. Task Management Workflow

1. The authenticated user opens the dashboard.
2. The frontend requests tasks and dashboard statistics.
3. JWT middleware identifies the authenticated user.
4. The task controller retrieves only that user's tasks.
5. Users can create, edit, delete, search, filter and sort tasks.
6. Task changes are persisted in MongoDB.
7. The dashboard refreshes to display updated statistics and progress.

### C. AI Assistance Workflow

1. The user enters a task title and optional description.
2. The user selects either task breakdown or description generation.
3. The frontend sends a request to `/api/ai/assist`.
4. The backend authenticates the request and validates its input.
5. The AI service selects the configured provider.
6. Mock mode generates predefined task-planning suggestions.
7. Groq mode sends a prompt to the configured Groq language model.
8. The generated result is returned to the frontend.
9. The user can review the suggested content and use it in task planning.

---

## 6. AI Integration

TaskFlow AI supports two AI providers.

### Mock AI Provider

Mock mode provides predefined task descriptions and actionable steps without requiring an external API key.

It allows the application to demonstrate its AI-assistance workflow when an external AI service is unavailable.

### Groq API Integration

The application also includes optional integration with the Groq Chat Completions API through the `groq-sdk` package.

The configured model is:

`llama-3.3-70b-versatile`

The AI service supports:

- Task description generation.
- Breaking large tasks into actionable steps.
- Prompt-based generation using task title and context.

**Current configuration:** Mock AI is enabled by default. Groq integration is implemented but requires a valid API key and explicit provider configuration.

---

## 7. Project Folder Structure

The project follows a modular structure separating frontend, backend, database models, API routes, controllers, services and documentation.

```text
ai-task-productivity-manager/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── ai.controller.js
│   │   │   ├── auth.controller.js
│   │   │   └── task.controller.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── error.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   ├── ai.routes.js
│   │   │   ├── auth.routes.js
│   │   │   └── task.routes.js
│   │   │
│   │   ├── services/
│   │   │   └── ai.service.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   └── TESTING_CHECKLIST.md
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Backend Responsibilities

| Directory/File | Responsibility |
|---|---|
| `config/db.js` | MongoDB connection |
| `controllers/` | Authentication, task and AI business logic |
| `middleware/` | JWT protection and centralized error handling |
| `models/` | User and Task database schemas |
| `routes/` | REST API endpoint definitions |
| `services/ai.service.js` | Mock and Groq AI integration |
| `app.js` | Express configuration and route registration |
| `server.js` | Application startup and database initialization |

### Frontend Responsibilities

| File | Responsibility |
|---|---|
| `App.jsx` | Main React application, UI and application state |
| `api.js` | Centralized API requests and JWT attachment |
| `main.jsx` | React application entry point |
| `styles.css` | Global styling and responsive layout |

---

## 8. Database Design

The application uses MongoDB with Mongoose for data persistence.

### User Collection

| Field | Description |
|---|---|
| `_id` | Unique user identifier |
| `name` | User's name |
| `email` | Unique normalized email |
| `password` | Bcrypt password hash |
| `createdAt` | Account creation timestamp |
| `updatedAt` | Last update timestamp |

### Task Collection

| Field | Description |
|---|---|
| `_id` | Unique task identifier |
| `user` | Reference to the task owner |
| `title` | Task title |
| `description` | Task details |
| `category` | Task category |
| `priority` | Low, Medium or High |
| `status` | Todo, In Progress or Completed |
| `dueDate` | Task deadline |
| `steps` | Optional AI-generated action steps |
| `createdAt` | Creation timestamp |
| `updatedAt` | Last update timestamp |

Each task references its owner through the User collection. Task operations are scoped to the authenticated user's ID.

---

## 9. REST API Documentation

All endpoints use the `/api` base path.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Retrieve the authenticated user's profile |

### Task Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve personal tasks |
| GET | `/tasks/stats` | Retrieve dashboard statistics |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

The task listing endpoint supports query parameters for search, status, priority and sorting.

### AI Assistance API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/ai/assist` | Generate a task description or task breakdown |

Example request:

```json
{
  "title": "Prepare a portfolio project",
  "description": "Build and test a productivity application",
  "mode": "breakdown"
}
```

Supported modes:

- `breakdown`
- `description`

Task and AI endpoints require JWT authentication.

---

## 10. Installation and Local Setup

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/23Harshy/-ai-task-productivity-manager.git
cd -ai-task-productivity-manager
```

### Step 2: Install Dependencies

```bash
npm install
npm run install:all
```

### Step 3: Configure Environment Variables

Copy the backend environment example:

**Windows PowerShell:**

```powershell
Copy-Item backend/.env.example backend/.env
```

**Linux/macOS:**

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env`:

```env
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/ai_task_manager

JWT_SECRET=your_long_random_secret

CLIENT_URL=http://localhost:5173

GROQ_API_KEY=

GROQ_MODEL=llama-3.3-70b-versatile

AI_PROVIDER=mock
```

For Groq integration, provide a valid API key and set:

```env
AI_PROVIDER=groq
GROQ_API_KEY=your_groq_api_key
```

Never commit actual environment files or API credentials.

### Step 4: Start MongoDB

Ensure your local MongoDB service is running, or configure a MongoDB Atlas connection string.

### Step 5: Run the Application

From the project root:

```bash
npm run dev
```

The frontend and backend development servers start together.

### Step 6: Open the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000/api |
| Health Check | http://localhost:5000/api/health |

---

## 11. Security and Technical Decisions

The application incorporates several baseline security practices:

- Passwords are hashed using bcrypt rather than stored as plain text.
- JWT authentication protects private API routes.
- Task database queries are scoped to the authenticated user.
- Mongoose schemas define field constraints and permitted enum values.
- Request validation is applied to authentication and task creation routes.
- Helmet provides HTTP security headers.
- CORS restricts browser access to the configured frontend origin.
- Express rate limiting helps reduce excessive API requests.
- Sensitive environment variables are kept outside source code.
- Task updates use an allowlist of permitted fields.

These controls provide a foundation for further production hardening.

---

## 12. Documentation

Additional technical documentation is available in the `docs/` directory.

| Document | Description |
|---|---|
| [API Documentation](docs/API_DOCUMENTATION.md) | API endpoints and request details |
| [Architecture](docs/ARCHITECTURE.md) | Application architecture |
| [Database Schema](docs/DATABASE_SCHEMA.md) | MongoDB data models |
| [Testing Checklist](docs/TESTING_CHECKLIST.md) | Functional testing checklist |

---

## 13. Testing and Verification

The application has been started locally with the frontend and backend connected to MongoDB.

The initial functional walkthrough included:

- User registration and login.
- Dashboard loading.
- Task creation.
- Displaying task statistics.
- AI task breakdown in mock mode.

Additional testing should cover task editing, status updates, deletion, search, filtering, authentication failures, AI errors, responsive layouts and production builds.

See [TESTING_CHECKLIST.md](docs/TESTING_CHECKLIST.md) for the test checklist.

---

## 14. Future Improvements

Potential areas for further development include:

- Automated backend and frontend tests.
- More granular API rate limits.
- Improved AI error handling and output validation.
- Modular reusable React components.
- Task reminders and notifications.
- Calendar-based task planning.
- Enhanced analytics and productivity reports.
- Production deployment and monitoring.

---

## 15. Project Information

**Project:** TaskFlow AI — AI-Powered Task & Productivity Manager  
**Repository:** [23Harshy/-ai-task-productivity-manager](https://github.com/23Harshy/-ai-task-productivity-manager)  
**Application:** React + Express + MongoDB  
**AI Provider:** Mock by default, optional Groq integration

### Assignment and Development Notes

This project was developed for a practical full-stack application assignment. AI development tools may have been used during implementation and troubleshooting; the submitted implementation should be reviewed, tested and understood by the candidate, with assistance disclosed according to the assignment instructions.

**SyncSaS Technologies GitHub organization:** Add the verified official organization URL provided by the recruiter or application brief before submission. Do not use an unverified URL.