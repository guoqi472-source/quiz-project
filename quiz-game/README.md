# Single‑player Online Quiz Game 

# Table of Contents
- [Single‑player Online Quiz Game](#singleplayer-online-quiz-game)
- [Table of Contents](#table-of-contents)
- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
  - [System Overview](#system-overview)
  - [Frontend Architecture](#frontend-architecture)
  - [Backend Architecture](#backend-architecture)
  - [Project Structure](#project-structure)
- [Core Features](#core-features)
  - [Game Mechanics](#game-mechanics)
    - [Variation: Categorised Quiz Variation](#variation-categorised-quiz-variation)
    - [Variation Implementation](#variation-implementation)
  - [Player Features](#player-features)
  - [Admin Features](#admin-features)
  - [Theme Feature](#theme-feature)
- [Technology Stack](#technology-stack)
  - [Frontend](#frontend)
  - [Backend](#backend)
- [Data Model Design](#data-model-design)
  - [Category Schema](#category-schema)
    - [Fields](#fields)
    - [Validation](#validation)
  - [Question Schema](#question-schema)
    - [Fields](#fields-1)
    - [Bulk Import](#bulk-import)
    - [Validation](#validation-1)
  - [Score Schema](#score-schema)
    - [Fields](#fields-2)
    - [Validation](#validation-2)
  - [User Schema](#user-schema)
    - [Fields](#fields-3)
    - [Validation](#validation-3)
  - [Attempts Schema](#attempts-schema)
- [API Design](#api-design)
  - [Success Response](#success-response)
  - [Error Response](#error-response)
  - [API Access Control](#api-access-control)
    - [Dashboard Information](#dashboard-information)
    - [AUTH](#auth)
    - [Users](#users)
    - [Questions](#questions)
    - [Categories](#categories)
    - [Quiz](#quiz)
    - [Attempts](#attempts)
    - [Leaderboard](#leaderboard)
- [Authentication \& Security](#authentication--security)
  - [Security Features](#security-features)
- [Installation \& Setup](#installation--setup)
  - [Clone Repository](#clone-repository)
  - [Install Dependencies](#install-dependencies)
    - [Frontend](#frontend-1)
    - [Backend](#backend-1)
- [Environment Configuration](#environment-configuration)
  - [Backend](#backend-2)
  - [Frontend](#frontend-2)
- [Running the Application](#running-the-application)
  - [Backend](#backend-3)
  - [Frontend](#frontend-3)
- [Team Responsibilities](#team-responsibilities)
- [Authors](#authors)


---

# Project Overview

This project is a single-player web-based quiz game built on the MERN stack (MongoDB, Express.js, React, Node.js). 

Visitors can register or login as players, select a category, and play a fixed-length multiple-choice quiz round. Each time players tackle randomly selected questions randomly drawn from the selected category's active question pool. After every round, players can review their past attempts and see how they rank against other players on the public leaderboard. 

Administrators sign in through a separate portal and manage the question bank, categories, and user list from a dedicated admin dashboard, including a bulk-import path for loading questions from JSON.

The application implements the approved **Categorised Quizzes** variation: a player must pick a category before each round, and the round only contains questions from that category. This variation flows through the data model (the `Question` schema carries a category reference), the gameplay endpoints (quiz selection is scoped by category), and the player UI (category-selection step before the quiz starts).

The application also includes a customisable UI theme feature to chose persistant themes and toggle between Light and Dark modes.

The application consists of four subsystems:

1. Authentication & Access Control System
2. Player System
3. Admin System
4. Leaderboard & Past Attempts System

A RESTful API connects the React frontend and the Express backend, with every response wrapped in a consistent `{ success, data?, error? }` envelope.

---


# System Architecture

## System Overview
```mermaid
flowchart TD
subgraph System Overview
    Client[React Frontend]
    Server[Express API Server]
    DATABASE[(MongoDB Database)]

    Client -->|HTTP Requests| Server
    Server -->|Mongoose Queries| DATABASE
    DATABASE -->|Response| Server
    Server -->|JSON Response| Client
end
```

## Frontend Architecture

The frontend is a React single-page application built with Vite. Top-level routing is configured via `react-router-dom`'s `createBrowserRouter` in `src/routes.jsx`, which groups routes by access tier (public-only, authenticated user, authenticated admin) using two route-guard components (`ProtectedRoute`, `PublicOnlyRoute`).

Cross-cutting state is held in two React contexts:

- **`AuthContext`** wraps the entire app and manages the session lifecycle. It holds `{ status, token, user }` in a `useReducer`, persists `{ token, user }` to `localStorage`, and calls `GET /api/auth/me` on every app mount to validate the stored token against the server. It exposes `login`, `register`, `adminLogin`, `adminRegister`, `logout`, plus convenience flags (`isAuthenticated`, `isAdmin`, `isLoading`) consumed via the `useAuth` hook.
- **`ThemeContext`** is used to manage theme selection and dark/light mode feature which is persisted across sessions using `localStorage` and applied globally through CSS selectors and variables.

Pages are organised under `src/pages/` (one directory per route, with the JSX file and its colocated `*.module.css`); shared UI lives under `src/components/` which is further organised into feature-based subfolders for larger modules (e.g. components used in admin dashboard) for improved seperation of concerns and maintainability.

Forms use `react-hook-form` with `zod` resolvers for client-side validation. Network calls go through a single, centralised `apiRequest` helper in `src/lib/api.js`, which attaches the Bearer token, parses the envelope, and surfaces error messages to the form layer. Toast notifications are emitted via a `ToastProvider`. The bulk-question-import flow is built on top of `@monaco-editor/react`.

## Backend Architecture

The backend is an Express.js server organised in a layered structure:

- **`models/`** — Mongoose schemas (`User`, `Category`, `Question`, `Attempts`, `Score`). Schema-level validation (required fields, lengths, enums, unique indexes) ensures data integrity at the database level; with, model methods like `User.toSafeJSON()` and `User.comparePassword()` to keep sensitive shaping logic next to the data.
  
- **`controllers/`** — request handlers for each resource. Controllers do input normalisation and validation, handle existing data checks where required , call the model layer, and emit responses via the shared envelope helpers (`sendSuccess`, `sendError`) so every endpoint returns the same `{ success, data?, error? }` shape.
  
- **`routes/`** — thin Express routers that wire URL paths to controllers and stack any necessary middleware (authentication, role check, rate limiter, feature flag).

- **`middleware/`** — `auth.middleware.js` verifies the Bearer JWT (with pinned `HS256` algorithm) and refetches the user from MongoDB on every request, so a demoted admin or deleted user immediately loses access. `admin.middleware.js` enforces `role === 'admin'`. `error.middleware.js` translates body-parser errors and unhandled exceptions into envelope responses.

- **`config/`** — `db.js` opens the Mongoose connection from `MONGO_URI`. `.env` validates required environment variables (notably `JWT_SECRET`) at startup so the server refuses to run in an insecure state.

- **`utils`** — Share utility functions that are used throughout the backend to allow cleaner and consistent controller layer. 
  - **`utils/response`** the `sendSuccess` / `sendError` helpers used by every controller to keep the response envelope uniform.
  - **`utils/validate`** wrapper built around Zod validation to make requests consistent and centralise validation logic.
  
- **`validators`** - Zod schema used for request validation in the controller layer. 

- **`scripts/`** — bootstrap utilities such as `seedAdmin.js` (creates the first administrator from environment variables) and `seedDefaultCategory.js` (ensures a fallback category exists).

- **`server.js`** — application entry point. Validates the environment, connects to MongoDB, applies environment-aware CORS, mounts a 10 kB JSON body cap, registers each resource's routes under `/api/*`, mounts Swagger UI at `/api-docs` in non-production, and registers the global error handler last.


## Project Structure

```
├── quiz-game
│   ├── Assignment 2 Group Assignment Coversheet.doc
│   ├── backend
│   │   ├── .env.example
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── scripts
│   │   ├── utils
│   │   ├── validators
│   │   ├── package-lock.json
│   │   ├── package.json
│   │   ├── server.js    
│   │   └── swagger.js
│   │ 
│   ├── docs
│   │   └── individual-reflections
│   │       
│   ├── frontend
│   │   ├── eslint.config.js
│   │   ├── index.html
│   │   ├── package-lock.json
│   │   ├── package.json
│   │   ├── README.md
│   │   ├── src
│   │   │   ├── components
│   │   │   ├── context
│   │   │   ├── index.css
│   │   │   ├── lib
│   │   │   ├── main.jsx
│   │   │   ├── pages
│   │   │   ├── routes.jsx
│   │   │   └── styles
│   │   └── vite.config.js
│   └── README.md
```

---


# Core Features

## Game Mechanics

- Each quiz round consists of 10 multiple choice questions presented sequentially.
- Each question has exactly 4 answer options, with only one correct answer.
- Players select one answer per question and submit the entire quiz at the end of the round.
- Each correct answer awards 1 point towards the final score, which is out of 10.
- After submission, players see their total score.
- Players can also review their past attempts after a round.
- A public leaderboard ranks players by their average score across all attempts.

### Variation: Categorised Quiz Variation

This application implements the **Categorised Quiz** variation.

Users first select a category before starting a round. Only questions from that category are used to build the quiz, and each round is limited to 10 random active questions. The question data model includes a category reference so the quiz can be filtered by topic when the round is created.

### Variation Implementation

The variation is implemented as a category selection in the quiz flow. 

On the player side, the user must choose a category before the quiz can begin, and the interface will not start a round until that choice is made. On the backend, the quiz endpoint checks that the selected category exists, verifies there are at least 10 active questions available, and then randomly samples 10 active questions from that category to form the round. When the player submits answers, the selected category is sent back with the responses so the attempt is scored only against the questions drawn from that same category.

On the admin side, the admin can perform CRUD operations on the frontend through a dedicated interface. All operations are validated on both the frontend and the backend using `zod` to ensure data integrity.

## Player Features
- Register a new player account with username, email, and password; auto-signed-in on success.
- Sign in with email and password through a dedicated player login page (admin accounts are redirected to the admin portal).
- Session persists across page reloads and is validated against the server on every mount.
- Personal landing page (`/user`) once signed in, with a welcome panel and sign-out control.
- Select a category before each round (Categorised Quiz variation).
- Play a fixed-length 10-question multiple-choice round drawn randomly from the chosen category's active question pool.
- See the final score and per-question outcome after submission.
- Browse past attempts on a dedicated page.
- View the public leaderboard from the home page or the standalone leaderboard route (no sign-in required).
- Toggle between light and dark theme; the chosen theme persists across the session.
- Client-side form validation (zod + react-hook-form) catches obvious input issues before the request is sent.

## Admin Features
- Secure admin login interface.
- Role-based access control.
- Secure admin dashboard.
- Creating new Admin user.
- Question management (CRUD).
- Category management (CRUD).
- Referential updates on Category deletion where all related questions are reassigned to default category to avoid broken references.
- Bulk import questions through JSON.
- Question active/inactive toggle.
- View users.
- View a brief summary of system: 
    - total number of users, 
    - total number of questions, 
    - average score, 
    - total number of categories
- Validation in both the frontend and backend.
- Middleware ensuring authorised admin actions only.
- Dashboad data is computed using database queries.
- Admin routes are protected using JWT authentication and role-based access control.
  
## Theme Feature
- Users can select multiple themes and toggle between Light and Dark mode.
- Theme preference is persisted across sessions using `localStorage`.

---

# Technology Stack

## Frontend

- React
- React Router
- React Hook Form
- Zod
- @hookform/resolvers
- Context API / useReducer
- Monaco Editor (@monaco-editor/react)
- react-hot-toast
- ESLint
- Vite

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Express Rate Limit
- CORS
- Swagger UI Express 
- Swagger JSDoc
- dotenv

---


# Data Model Design

## Attempts Schema

Represents a single answered-question attempt by a user. This schema links the user, the answered question, and its category, then stores both the user's answer and the correct answer so the application can later review whether the user answered correctly.

### Fields
```json
{
  "user": "ObjectId (ref: User)",
  "question": "ObjectId (ref: Question)",
  "category": "ObjectId (ref: Category)",
  "userAnswer": "string",
  "correctAnswer": "string",
  "isCorrect": "boolean",
  "score": "number",
  "timestamps": true
}
```

### Validation
- `user` is required and must reference the user who made the attempt.
- `question` is required and must reference the question being answered.
- `category` is required and must reference the category that the question belongs to.
- `userAnswer` is a required trimmed string containing the answer selected by the user.
- `correctAnswer` is a required trimmed string containing the correct answer for comparison and review.
- `isCorrect` is required and records whether `userAnswer` matched `correctAnswer`.
- `score` defaults to `0` and can be used to store the points awarded for the attempt.

### Query Helpers
- `getUserAttempts(userId)` fetches all attempts for a user, populates the related question and category, and sorts newest attempts first.
- `getAttemptsByCategory(userId, categoryId)` fetches a user's attempts for one category.
- `getAttemptStats(userId, categoryId)` aggregates total attempts, correct attempts, and total score, optionally scoped to a category.

## Category Schema
Represents quiz categories used for categorised questions.

### Fields
```json
{
  "categoryName": "string",
  "isDefault": false,
  "timestamps": true
}
```

### Validation
- Category Name is a required trimmed field.
- `isDefault` is used at server startup to ensure database contains a default value.

## Question Schema
Represents quiz questions in the system.

### Fields
```json
{
  "category": "ObjectId (ref: Category)",
  "questionText": "string",
  "answerOptions": [
    "string",
    "string",
    "string",
    "string"
  ],
  "correctAnswer": "string",
  "isActive": true,
  "timestamps": true
}
```

### Bulk Import
- Bulk import accepts an array of question objects, each following the Question schema structure.
- Categories are automatically created if they do not exist.
- Questions are inserted in a single database operation.

### Validation
- Question Text is a required trimmed field.
- Options cannot be empty strings.
- Options must have exactly 4 answers.
- Correct Answer must be a part of the answers in Options.
- All fields are validated using a helper layer and at schema level.


## Score Schema

Represents a completed quiz attempt by a user. The schema stores the user, the selected category, the total number of questions shown, the final score, and a per-question answer breakdown.

### Fields
```json
{
  "user": "ObjectId (ref: User)",
  "category": "ObjectId (ref: Category)",
  "totalQuestions": "number",
  "score": "number",
  "answers": [
    {
      "question": "ObjectId (ref: Question)",
      "selectedOptionIndex": "number",
      "isCorrect": "boolean"
    }
  ],
  "timestamps": true
}
```

### Validation
- `user` is required and must reference a valid User document.
- `category` is required and must reference a valid Category document.
- `totalQuestions` is required and must be at least 1.
- `score` is required and cannot be negative.
- `answers` is required and must be an array of answer records.
- Each answer record must include a `question` reference, a `selectedOptionIndex` between 0 and 3, and an `isCorrect` boolean.

## User Schema
Represents both player and admin accounts. A single collection with a `role` field rather than two collections keeps auth uniform.

### Fields
```json
{
  "username": "string",
  "email": "string",
  "password": "string (bcrypt hash, never returned)",
  "role": "user | admin",
  "timestamps": true
}
```

### Validation
- `username` is required, trimmed, 3–30 characters, and unique.
- `email` is required, trimmed, lowercased, must match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, and unique.
- `password` is required and must be at least 8 characters at registration time; it is hashed with bcrypt (cost 10) via a Mongoose `pre('save')` hook and is never stored or returned in plaintext.
- `role` is an enum (`user` | `admin`) and defaults to `user`. Only the admin-seed script or an authenticated admin (via `POST /api/auth/admin/register`) can create an admin account.
- Uniqueness on both `username` and `email` is enforced **twice**: an application-level duplicate check before `User.create`, and unique MongoDB indexes that catch any race that slips past the pre-check (translated back to a 409 via `err.code === 11000`).
- `toSafeJSON()` returns `{ id, username, email, role }` only — the password field is stripped at the model layer so it cannot accidentally leak through any controller.

---

## Attempts Schema 

>                         ADD HERE


---  

# API Design

Backend has API documentation via Swagger/OpenAPI at `/api-docs` when the backend server is running.

--- 

## Success Response

```json
{
  "success": true,
  "data": {}
}
```

## Error Response

```json
{
  "success": false,
  "error": "Some Error Message"
}
```

---


## API Access Control

**Access Labels**
1. **Public:** Endpoints reachable without an authentication token.
2. **Admin Only:** Endpoints requiring a valid Bearer JWT belonging to an account with `role=admin`.
3. **Authenticated User:** Endpoints requiring a valid Bearer JWT. 

### Dashboard Information

| Method | Path                    | Purpose                          | Access     |
| ------ | ----------------------- | -------------------------------- | ---------- |
| GET    | `/api/dashboard-info`   | Returns aggregated stats for the admin and homepage dashboards: total questions, total categories, total users, average scores. | Public |

### AUTH

| Method | Path                    | Purpose                          | Access     |
| ------ | ----------------------- | -------------------------------- | ---------- |
| POST   | `/api/auth/register`    | Register a new player account. Issues a JWT and returns the user so the frontend can sign them in immediately. | Public |
| POST   | `/api/auth/login`       | Player login. Returns a JWT plus the safe user object. Rejects admin accounts with 403 and a hint pointing at `/admin/login`. Per-IP rate-limited at 5 attempts per 15 minutes. |  Public |
| POST   | `/api/auth/admin/login` | Admin login. Returns a JWT plus the safe user object. Rejects player accounts with 403. Per-IP rate-limited at 5 attempts per 15 minutes. | Public  |
| GET | `/api/auth/me` | Return the currently signed-in account from the bearer token. Used by `AuthContext` on every page load to refresh the cached user and to detect a revoked/expired/tampered token. | Authenticated User |
| POST | `/api/auth/admin/register` | Create another admin account. Requires the caller to be an authenticated admin. Per-IP rate-limited to 20/hour and gated by the `ENABLE_ADMIN_REGISTRATION` feature flag (default: on in development, off in production). Does **not** return a JWT — the new admin signs in separately. | Admin Only |

### Users

| Method | Path         | Purpose                          | Access     |
| ------ | ------------ | -------------------------------- | ---------- |
| GET    | `/api/users` | List all users (password stripped via `toSafeJSON()`) for the admin dashboard's Users panel. | Admin Only |

### Questions

| Method | Path                           | Purpose                          | Access             |
| ------ | ------------------------------ | -------------------------------- | ------------------ |
| POST   | `/api/questions`               | Create a new question            | Admin Only         |
| GET    | `/api/questions`               | Get all questions                | Admin Only         |
| GET    | `/api/questions/category/:id` | Get active questions by category | Authenticated User |
| PUT    | `/api/questions/:id`          | Update a question                | Admin Only         |
| DELETE | `/api/questions/:id`          | Delete a question                | Admin Only         |
| POST   | `/api/questions/bulk-import`   | Bulk import questions            | Admin Only         |

### Categories

| Method | Path                           | Purpose                          | Access     |
| ------ | ------------------------------ | -------------------------------- | ---------- |
| POST   | `/api/categories`              | Create a new category            | Admin Only |
| GET    | `/api/categories`              | Get all categories               | Public     |
| PUT    | `/api/categories/:id`          | Update category                  | Admin Only |
| DELETE | `/api/categories/:id`          | Delete category                  | Admin Only |

### Quiz 

| Method | Path                           | Purpose                          | Access     |
| ------ | ------------------------------ | -------------------------------- | ---------- |
| GET    | `/api/quiz/category/:id`       | Get a quiz of 10 random active questions from the specified category. | Authenticated User |
| POST   | `/api/quiz/submit`             | Submit a completed quiz attempt. Request body includes the question IDs, the user's selected answers, and the category; the server scores the attempt, saves it to the database, and returns the attempt id, score, and total number of questions. | Authenticated User |



### Attempts

| Method | Path                                  | Purpose                          | Access             |
| ------ | ------------------------------------- | -------------------------------- | ------------------ |
| GET    | `/api/attempts/all`                   | Get all quiz attempts for the current user, grouped by category for the attempts-history page. | Authenticated User |
| GET    | `/api/attempts/category/:categoryId`  | Get the current user's attempts for a specific category. | Authenticated User |
| GET    | `/api/attempts/stats`                 | Get aggregate attempt statistics for the current user, optionally filtered by `?categoryId=...`. | Authenticated User |
| GET    | `/api/attempts/:attemptId`            | Get one attempt's detailed review data. The backend verifies that the attempt belongs to the authenticated user before returning it. | Authenticated User |

### Leaderboard

| Method | Path                                           | Purpose                          | Access |
| ------ | ---------------------------------------------- | -------------------------------- | ------ |
| GET    | `/api/leaderboard`                             | Get all categories available for leaderboard filtering. | Public |
| GET    | `/api/leaderboard/rankings/overall`            | Get the public overall leaderboard by summing each user's best score per category. Emails are masked before being returned. | Public |
| GET    | `/api/leaderboard/rankings/category/:categoryId` | Get the public leaderboard for a specific category, showing each user's best score and total attempts in that category. Emails are masked before being returned. | Public |

---

# Authentication & Security

The application uses **stateless JWT authentication** with a single `User` collection partitioned by a `role` field (`user` | `admin`). Access control is enforced at three layers so a bug in any one layer alone cannot grant unauthorised access:

1. **Backend middleware** — `requireAuth` verifies the `Authorization: Bearer <token>` header, refetches the user from MongoDB on every request (so a demoted admin or deleted user loses access immediately, without waiting for token expiry), and attaches the live document to `req.user`. `requireAdmin` then enforces `req.user.role === 'admin'`. Routes that mutate state (categories, questions, users, admin registration) stack both.
2. **Backend controllers** — login is split into role-specific endpoints (`/api/auth/login` for players, `/api/auth/admin/login` for admins). A user account hitting the admin endpoint or an admin hitting the user endpoint is rejected with 403 *before* a token is issued, so the role is enforced at the moment of authentication rather than only on subsequent requests.
3. **Frontend route guards** — `ProtectedRoute` (with an optional `requireRole`) and `PublicOnlyRoute` wrap the route tree so unauthenticated users cannot reach `/user` or `/admin`, signed-in users cannot revisit the auth pages, and players cannot reach `/admin` even by typing the URL.

`AuthContext` (React `useReducer` over `useEffect`) persists `{ token, user }` to `localStorage` and calls `GET /api/auth/me` on every app boot, so the server is always the source of truth for "who is signed in." Admin accounts are bootstrapped exclusively via a seed script (`backend/scripts/seedAdmin.js`); once at least one admin exists, additional admins can be created through `POST /api/auth/admin/register` while authenticated.

* Zod is used for schema validation. * React Hook Form is used for form handling.
* Middleware is used to handle input sanitization and request payload validation, to prevent malformed data.

## Security Features

- **Password storage.** Passwords are hashed with bcrypt (cost factor 10) in a Mongoose `pre('save')` hook with a unique per-user salt; the plaintext is never persisted. `comparePassword()` uses the constant-time `bcrypt.compare`, so login is timing-attack safe.

- **JWT pinning.** Tokens are signed with HS256 and `jwt.verify` is called with an explicit `algorithms: ['HS256']` option, so a forged `alg: none` token is rejected even if a future `jsonwebtoken` release changes its defaults. The signed payload is minimal (`{ userId, role }`) — no email or PII leaks if a token is intercepted.

- **Login rate limiting.** `express-rate-limit` allows 5 login attempts per IP per 15 minutes on both `/api/auth/login` and `/api/auth/admin/login`. A separate limiter caps `/api/auth/admin/register` at 20 attempts per IP per hour to bound a compromised admin session.

- **Admin registration feature flag.** `POST /api/auth/admin/register` is gated by `ENABLE_ADMIN_REGISTRATION` (default: on in development, off in production). When disabled, the endpoint returns 403 and the frontend surfaces a hint pointing at the seed script.

- **Input hardening on auth endpoints.** `typeof string` guards on both `email` and `password` in `loginWithRole` and `validateRegistrationInput` prevent NoSQL operator-injection payloads (`{"email": {"$ne": null}}`) from reaching the query. `email` is normalised (`trim().toLowerCase()`) before the duplicate check so `Foo@Bar.com` and `foo@bar.com` cannot create separate accounts.

- **Account uniqueness double-enforced.** Application-level pre-check + MongoDB unique indexes on `username` and `email` + `err.code === 11000` catch on `User.create`, so two near-simultaneous registrations cannot create duplicates or overwrite an existing password.

- **Startup environment validation.** `backend/config/env.js` refuses to start the server when `JWT_SECRET` is missing, still set to the `.env.example` placeholder, or shorter than 32 characters. The error message names the offending variable so misconfigurations fail loudly rather than silently running insecure.

- **Environment-aware CORS.** Development allows any `http://localhost:*` / `http://127.0.0.1:*` origin (so teammates on alternate Vite ports keep working); production restricts strictly to `process.env.CLIENT_ORIGIN` and fails closed if that variable is not set.

- **Request-body cap.** `express.json({ limit: '10kb' })` caps incoming JSON at 10 kB. The largest legitimate auth payload is well under 1 kB, so the cap leaves comfortable headroom while shutting down giant-payload DoS at the parser. A global error middleware translates the body-parser's `entity.too.large` into a clean 413 response in the project envelope.

- **JSON error middleware.** Body-parser `SyntaxError`s become envelope `{ success: false, error: 'invalid JSON body' }` responses; other unhandled errors are logged server-side and surfaced as generic 500s. Stack traces and local file paths no longer reach clients.

- **Defensive client-side token read.** `frontend/src/lib/getToken.js` wraps the `localStorage` read and `JSON.parse` in a try/catch so a corrupted entry returns `null` rather than throwing — the `/me`-failure path then routes the user cleanly back through `/login`.

- **Auth chain refresh.** Because `requireAuth` refetches the user on every request rather than trusting only the JWT payload, deleting or demoting an account takes effect immediately without revoking outstanding tokens.

---

# Installation & Setup

## Clone Repository

```bash
git clone <repository-url>
cd quiz-game
```

---

## Install Dependencies

### Frontend

```bash
cd frontend
npm install
```

### Backend

```bash
cd backend
npm install
```

---

# Environment Configuration 

## Backend 

```env
PORT=4000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
ADMIN_USERNAME=admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_password
NODE_ENV=development 
# or
NODE_ENV=production
```

## Frontend

```env
VITE_API_URL=http://localhost:5000/api
```

---

# Running the Application

## Backend

```bash
cd backend
npm run dev
```

## Frontend

```bash
cd frontend
npm run dev
```


---

# Team Responsibilities

| Team Member | Responsibility                                     |
| ----------- | -------------------------------------------------- |
| fosm5575    | Home page UI, full Admin system, Bulk Import System, Theme Implementation - Details: [fosm5575 individual contribution report](https://github.sydney.edu.au/ahan0946/comp5347-a2/tree/main/quiz-game/docs/individual-reflections/fosm5575) |
| yjia0065    | Authentication & Access Control subsystem: User model, JWT issuance, login/register/me endpoints (split by role), `requireAuth` / `requireAdmin` middleware, login & admin-register rate limiters, admin seed script, admin-only `GET /api/users`. Frontend `AuthContext`, `ProtectedRoute` / `PublicOnlyRoute`, role-based routing. Backend security hardening (env validation, environment-aware CORS, JSON error middleware, 10 kB body cap, JWT algorithm pinning, NoSQL-injection guards). Auth-page styling (LoginPage, RegisterPage, AdminLogin, AdminRegister modules), Navbar / Footer polish, default-theme attribute. |
| ahan0946    | Taking a quiz (Score/answer model, Get/submit quiz endpoints, Quiz frontend component), Viewing immediate final score, Dashboard info endpoint |
| qguo0810    | Leaderboard & Past Attempts subsystem: backend leaderboard and attempts routes/controllers, category-grouped attempt history, public overall/category leaderboard rankings with masked emails.|

---

# Authors

Developed as a part of the COMP4347/5347 assignment.




