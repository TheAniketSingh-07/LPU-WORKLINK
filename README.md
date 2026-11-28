<<<<<<< HEAD
# LPU WorkLink: Campus Part-Time Employment Management System

*Connecting Students. Creating Opportunities.*

Students find and apply for on-campus jobs, departments recruit, supervisors approve weekly timesheets, and approved hours become earnings. Four roles: **student, employer (department), supervisor, admin**.

**Stack:** React 19 + Vite + Tailwind CSS 4 + React Router 7 + TanStack React Query + React Hook Form + Zod (frontend) · Node.js + Express 5 + MongoDB Atlas (Mongoose) + JWT + bcrypt (backend).

---------------------------------------------------------------------

## 1. Run it (VS Code)

You need Node.js 20.19+ and a free MongoDB Atlas cluster.

**Backend**
```
cd backend
npm install
copy .env.example .env        (Mac/Linux: cp .env.example .env)
```
Open `backend/.env` and put in **your own** values:
```
MONGO_URI=<your Atlas connection string, ending /lpu-worklink?...>
JWT_SECRET=<any long random text>
```
Create the first administrator in your database, then start the API:
```
npm run admin -- "Your Name" you@lpu.in YourPassword1
npm run dev
```
(Optional demo data for testing only: `npm run seed`. It refuses to run on a database that already has users unless you add `-- --force`.)

**Frontend** (second terminal)
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Nothing is hard-coded: every number, job, user and notification comes from your MongoDB Atlas database.

First-time flow: log in as the admin, add a supervisor (Users, Add Supervisor), register an employer and a student, authorise the employer (Users, View, Authorize), then post a job as the employer.

---------------------------------------------------------------------

## 2. Project structure (how to explain it)

```
backend/
  server.js            starts the app (checks .env, connects to Atlas, listens)
  app.js               Express setup: security middleware, CORS, rate limits, routes, error handler
  config/db.js         MongoDB Atlas connection
  models/              6 Mongoose schemas: User, Department, Job, Application, Timesheet, Notification
  middleware/          auth (JWT + role check), sanitize (NoSQL-injection guard), errorHandler
  routes/              one file per feature: auth, jobs, applications, timesheets, departments,
                       users (admin), stats, notifications, events (real-time)
  utils/               helpers (validation, earnings), realtime (Server-Sent Events hub)
  scripts/             createAdmin.js, seed.js (demo data)

frontend/src/
  main.jsx             app entry: React Query, Router, Theme, Toast and Auth providers
  routes/              AppRoutes (lazy-loaded pages), guards (ProtectedRoute, RoleRoute, GuestRoute), navConfig
  layouts/             PublicLayout, AuthLayout (animated slideshow), DashboardLayout (sidebar + live updates)
  pages/               Home, Auth, Dashboard, Student, Employer, Supervisor, Admin, Common
  components/ui/       reusable design system: Button, Card, Badge, Input, Modal, DataTable, StatCard...
  components/layout/   Navbar, Sidebar, Topbar, Footer
  components/shared/   JobCard, Person, DetailRows, Reveal
  context/             AuthContext, ThemeContext, ToastContext
  hooks/               useData (all React Query hooks), useRealtime, useDebounce, useInView
  services/            api.js (axios + JWT), endpoints.js (every API call, grouped by feature)
  schemas/             Zod validation schemas for every form
  utils/               formatting helpers
```

---------------------------------------------------------------------

## 3. Syllabus map (where each React topic is used)

| Unit | Topic | Where in the project |
|---|---|---|
| I | Vite, SPA, JSX, components, functional components | `frontend/` is a Vite SPA; every file under `pages/` and `components/` |
| I | Destructuring, spread, ES modules, array methods | everywhere, e.g. `utils/format.js`, `components/shared/JobCard.jsx` |
| II | Props-driven reuse, composition, conditional rendering | `components/ui/*`, `pages/Dashboard/Dashboard.jsx` (role-based view) |
| II | Lifting state up | `pages/Student/Jobs.jsx` (filters in the parent, passed to cards) |
| II | Tailwind CSS, utility-first, responsive breakpoints | all styling, e.g. `sm:`, `lg:` in `layouts/DashboardLayout.jsx`; theme tokens in `src/index.css` |
| III | useState, event handling, derived state | `pages/Auth/Register.jsx` (password strength derived with useMemo) |
| III | useEffect, cleanup | `hooks/useRealtime.js` (opens and closes the live stream), `hooks/useDebounce.js` |
| III | useContext | `context/AuthContext.jsx`, `ThemeContext.jsx`, `ToastContext.jsx` |
| III | useCallback, useMemo, React.memo | `components/shared/JobCard.jsx` (memo), `pages/Student/Jobs.jsx` (useCallback, useMemo) |
| III | Custom hooks | `hooks/useDebounce.js`, `useInView.js`, `useRealtime.js`, `useData.js` |
| IV | Controlled and uncontrolled forms, form state | `pages/Employer/PostJob.jsx`, `pages/Student/MyTimesheets.jsx` (React Hook Form) |
| IV | Validation with Zod, schema integrated with forms | `schemas/index.js` plus `zodResolver` in every form |
| IV | Conditional form rendering, accessibility | student/employer fields in `Register.jsx`, `role="alert"` errors in `components/ui/Field.jsx` |
| V | HTTP/REST, Axios, loading, error and empty states | `services/api.js`, `components/ui/QueryBoundary.jsx`, `EmptyState.jsx` |
| V | Server state vs client state, React Query, caching, background sync | `hooks/useData.js`; real-time refresh in `hooks/useRealtime.js` |
| V | Routing, dynamic routes, query params | `/jobs/:id` (`JobDetails.jsx`), `?q=&category=` in `Jobs.jsx` |
| V | Nested and layout routes, protected routes, code splitting | `routes/AppRoutes.jsx`, `routes/guards.jsx`, `React.lazy` for every page |

---------------------------------------------------------------------

## 4. How real-time works (explain this one)

When something changes on the server (a job is posted, an application is shortlisted, a timesheet is approved) the backend calls `emit()` in `utils/realtime.js`. That pushes a tiny "refresh" message over a **Server-Sent Events** connection (`routes/events.routes.js`) to the right users. In the browser, `hooks/useRealtime.js` receives it and tells **React Query** to refetch the data currently on screen. Result: when an employer or admin publishes a job, every student's Find Jobs page updates by itself within a moment, with no reload. The "Live" dot in the top bar shows the connection is active.

Security: the stream is opened with a 30-second single-purpose ticket (`POST /api/events/ticket`), not your login token.

## 5. Main business rules (all enforced on the server)

Only active employers can publish jobs · one application per student per job · closed or full jobs cannot be applied to · only the owning employer manages applicants · only a selected student can submit a timesheet · weekly hours are capped by the job · one timesheet per student, job and week (rejected ones can be resubmitted) · only the assigned supervisor approves, and rejecting needs a reason · earnings = approved hours × the hourly rate frozen at approval · passwords are bcrypt-hashed, tokens are JWT, routes are role-protected, inputs are validated and sanitised, and rate limits are on.

## 6. API summary (all under `/api`, JWT in `Authorization: Bearer`)

`auth`: POST register, login · GET me · PUT profile, password
`jobs`: GET list (q, department, category), mine, :id · POST · PUT :id
`applications`: POST · GET mine, received · PUT :id · DELETE :id · GET /workers
`timesheets`: POST · GET mine, review · PUT :id/review · GET /earnings
`admin`: GET/POST users · PUT users/:id, users/:id/password · GET departments, reports
`other`: GET stats, public/stats, notifications · PUT notifications/read · POST/PUT departments · events

## 7. Deploy

See **DEPLOY.md** for the complete step-by-step guide (GitHub, MongoDB Atlas, Render for the API, Vercel for the website).

## 8. Troubleshooting

If Atlas fails with `querySrv ENOTFOUND`, add `DNS_SERVERS=8.8.8.8,1.1.1.1` to `backend/.env`, or use Atlas's non-SRV `mongodb://` connection string. Make sure Atlas Network Access allows your IP.
=======
# LPU-WORKLINK
>>>>>>> 4bda5ee4064c44e188fd6eb28cd33622c61de3d4

