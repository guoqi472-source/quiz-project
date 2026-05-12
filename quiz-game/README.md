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
    E --> F[Helpers: Backend Request Body Validation]
    F --> G[Mongoose Data Models]
    G --> H[(MongoDB Database)]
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