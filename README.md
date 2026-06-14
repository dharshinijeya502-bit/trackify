# ⚡ Trackify – Smart Task Management Platform

A modern, premium, enterprise-grade task management web app with role-based dashboards, Kanban boards, calendar scheduling, analytics, Pomodoro/focus mode, and three beautiful themes (Dark, Light, Eye Protection).

---

## 📁 Project Structure

```
trackify/
├── frontend/                  # React + TypeScript + Vite + Tailwind + Redux Toolkit
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── common/        # ThemeSwitcher, Toggle, PomodoroWidget, FocusMode, StatCard
│   │   │   ├── layout/         # Sidebar, Topbar, DashboardLayout
│   │   │   └── tasks/          # TaskModal, TaskRow
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── RoleSelectPage.tsx
│   │   │   ├── UsesPage.tsx
│   │   │   └── dashboard/       # DashboardHome, TasksPage, KanbanPage, CalendarPage, AnalyticsPage, SettingsPage, UsesInDashboard
│   │   ├── store/                # Redux Toolkit slices (auth, tasks, ui, notif)
│   │   ├── hooks/                 # useAppDispatch/useAppSelector, usePomodoro
│   │   ├── utils/                  # api.ts (axios), helpers.ts
│   │   └── styles/globals.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/                    # Node.js + Express + MongoDB (Mongoose) + JWT
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/         # authController, taskController, notificationController
│   │   ├── models/               # User, Task, Notification
│   │   ├── routes/               # authRoutes, taskRoutes, notificationRoutes
│   │   ├── middleware/            # auth (JWT + RBAC), error handler
│   │   ├── utils/generateToken.js
│   │   └── index.js               # Express app entry point
│   └── package.json
│
├── docs/
│   ├── API.md                  # API reference
│   └── DATABASE_SCHEMA.md       # MongoDB schema documentation
│
├── package.json                 # Root scripts (concurrently runs both apps)
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 18
- **MongoDB** running locally (or a MongoDB Atlas connection string) — *optional for a quick UI-only demo, see below*

### 1. Install dependencies

```bash
cd trackify
npm run install:all
```

This installs root, `frontend/`, and `backend/` dependencies.

### 2. Configure environment variables

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env and set MONGO_URI, JWT_SECRET, etc.

# Frontend
cp frontend/.env.example frontend/.env
```

### 3. Run both apps together

```bash
npm run dev
```

- Frontend: **http://localhost:3000**
- Backend API: **http://localhost:5000/api**

Or run them separately:

```bash
npm run dev:backend    # http://localhost:5000
npm run dev:frontend   # http://localhost:3000
```

---

## 🧪 Demo Mode (no backend / MongoDB needed)

The frontend is fully usable without the backend:

1. Run `npm run dev:frontend` only.
2. On the **Login** page, click **"🔧 Quick demo login (no server needed)"**.
3. You're instantly logged in as a demo user with seeded sample tasks, kanban cards, calendar events, and analytics — all stored in Redux state (and persisted to `localStorage` for auth).

To use the real backend + MongoDB, register a real account via the **Register** page (requires the backend running and reachable at `VITE_API_URL`).

---

## ✨ Features

- **Landing Page** — hero, animated stat counters, feature grid, testimonials, role highlights
- **Auth** — Login/Register pages with show/hide password, remember me, social login UI, JWT-ready
- **Role Selection** — "Who are you?" picker (Student, Teacher, Professor, Home Manager, Employee, Business Owner, Other)
- **Dashboard** — stats cards, weekly progress chart, productivity ring, upcoming tasks, activity timeline
- **My Tasks** — filterable/sortable task table with priority & status pills
- **Kanban Board** — drag-and-drop columns (Backlog, In Progress, Done, Cancelled) via `@hello-pangea/dnd`
- **Calendar** — month grid with task due-date markers
- **Analytics** — donut chart, horizontal bar chart, monthly trend bar chart (Recharts)
- **Settings** — Appearance (3 themes), Profile, Notifications, Security, Export
- **Pomodoro Timer** — 25/5/15 min work/break cycle
- **Focus Mode** — fullscreen distraction-free timer view
- **Task Modal** — full create/edit form: title, description, category, priority, status, due date, tags, subtasks, recurring
- **Themes** — Dark (default), Light, Eye Protection — switch from sidebar, topbar, or Settings
- **"Uses of Trackify"** — dedicated page (public + in-dashboard) explaining benefits for Students, Teachers, Professors, Home Managers, Employees, and Business Owners

---

## 🛠 Tech Stack

| Layer       | Technology                                    |
|-------------|------------------------------------------------|
| Frontend    | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router 6 |
| State       | Redux Toolkit + React-Redux                     |
| Charts      | Recharts                                         |
| Icons       | lucide-react                                     |
| Drag & Drop | @hello-pangea/dnd                                |
| Backend     | Node.js, Express                                 |
| Database    | MongoDB + Mongoose                               |
| Auth        | JWT + bcryptjs                                   |
| Security    | helmet, cors, express-rate-limit                 |

---

## 📜 Available Scripts (root)

| Script               | Description                                  |
|----------------------|-----------------------------------------------|
| `npm run install:all`| Install deps for root, frontend, and backend  |
| `npm run dev`        | Run frontend + backend concurrently           |
| `npm run dev:frontend`| Run only the Vite dev server (port 3000)     |
| `npm run dev:backend`| Run only the Express API (port 5000)          |
| `npm run build`      | Build frontend for production                 |

---

## 🔐 Default Theme Colors

| Token     | Hex       |
|-----------|-----------|
| Background| `#0F172A` |
| Cards     | `#1E293B` |
| Primary   | `#6366F1` |
| Accent    | `#06B6D4` |
| Success   | `#10B981` |
| Warning   | `#F59E0B` |

---

## 📄 License

MIT — free to use for personal or commercial projects.
