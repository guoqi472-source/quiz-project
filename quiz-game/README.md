# Single‑player Online Quiz Game 

               <<< INSERT BRIEF PROJECT DESCRIPTION HERE >>>

---

# Table of Contents

               <<< ADD LATER >>>


---

# Project Overview

               <<< DESCRIBE PURPOSE OF APP HERE - USE the ASSIGNMENT SPECIFICATION  >>>

The application consists of four subsystems:

1. Authentication System
2. Player System
3. Admin System

RESTful API is used to connect frontend & backend, for requests and response.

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

               <<< ADD Frontend Architecture HERE >>>

## Backend Architecture

               <<< ADD Backend Architecture HERE >>>

### Admin System Flow
```mermaid
flowchart TD
    A[React - Admin Page]
    A --> B[Frontend API Layer]
    B --> C[Express Routes: Categories / Questions]
    C --> D[Middleware: Validation, Auth]
    D --> E[Controllers: Request Handling]
    E --> F[Mongoose Data Models]
    F --> G[(MongoDB Database)]
```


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

               <<< ADD GAME MECHANICS HERE >>>

### Variation: Categorised Quiz Variation

This application implements the **Categorised Quiz** variation.

Users first select a category; only questions from that category are presented 
The Question model consists of a category field.

### Variation Implementation

          <<<   ADD SHORT DESCRIPTION OF HOW THE VARIATIONS WERE IMPLEMENTED {BUSINESS LOGIC ONLY, NOT CODING LOGIC}   >>>


## Player Features

               <<< ADD PLAYER FEATURES HERE >>>

## Admin Features
- Secure admin login interface.
- Role-based access control.
- Secure admin dashboard.
- Creating new Admin user.
- Question management (CRUD).
- Category management (CRUD).
- Bulk import questions through JSON.
- Question activation/deactivation.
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

## User Schema

---

# API Design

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

## Admin APIs (Authenticated & role=admin)

                <ADD API Overview Here>

## User APIs (Authenticated & role=user)

                <ADD API Overview Here>

## Public APIs (Unauthenticated)

                <ADD API Overview Here>


| Method | Path                           | Purpose                          | Access     |
| ------ | ------------------------------ | -------------------------------- | ---------- |
| POST   | `/api/questions`               | Create a new question            | Admin Only |
| GET    | `/api/questions`               | Get all questions                | Admin Only |
| GET    | `/api/questions/category/{id}` | Get active questions by category | Both       |
| PUT    | `/api/questions/{id}`          | Update a question                | Admin Only |
| DELETE | `/api/questions/{id}`          | Delete a question                | Admin Only |
| POST   | `/api/questions/bulk-import`   | Bulk import questions            | Admin Only |

### Categories

| Method | Path                           | Purpose                          | Access     |
| ------ | ------------------------------ | -------------------------------- | ---------- |
| POST   | `/api/categories`              | Create a new category            | Admin Only |
| GET    | `/api/categories`              | Get all categories               | Both       |
| PUT    | `/api/categories/{id}`         | Update category                  | Admin Only |
| DELETE | `/api/categories/{id}`         | Delete category                  | Admin Only |


---


# Authentication & Security

        <<<   ADD BRIEF DESCRIPTION HERE    >>>

* Zod is used for schema validation. * React Hook Form is used for form handling.
* Middleware is used to handle input sanitization and request payload validation, to prevent malformed data.
  
## Security Features

        <<<   ADD FEATURE DESCRIPTION HERE    >>>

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
ADMIN_EMAIL=a@e.com
ADMIN_PASSWORD=password
NODE_ENV=deployment // OR `production`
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


# API Documentation

* Backend has API documentation via Swagger/OpenAPI at `/api-docs` when the backend server is running.

---

# Team Responsibilities

| Team Member | Responsibility                                     |
| ----------- | -------------------------------------------------- |
| Member 1    |            < YOUR RESPOSIBILITY>                   |
| fosm5575    | Admin Dashboard, Question CRUD, Bulk Import System, Theme Implementation |
| Member 3    |            < YOUR RESPOSIBILITY>                   |
| Member 4    |            < YOUR RESPOSIBILITY>                   |

---

# Authors

Developed as a part of the COMP4347/5347 assignment.




