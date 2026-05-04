
---

# Styling NOTES
Use `index.css` defined colours to write your css file to let dark light mode functionality.

---

Developing Admin Sybsystem, bulk import function:
- `frontend/src/components/AdminComponents/AdminBulkImport`
- `backend`
  - `models/Question` = for making the mongoose db function
  - `controllers/question.controller` = for res, req 
  - `routes/question.routes` = for making api.

---

Develop and Style User page:
- `frontend/src/pages/UserPage`
- `frontend/src/components/Quiz`
- If you plan to develop the Leaderboard, Past Quiz Attempt as a page, try creating it like this:
    ```
        frontend
           |
           |---src
                |
                |---pages
                      |
                      |----LeaderboardPage
                      |          |
                      |          |----- LeaderboardPage.jsx
                      |          |----- LeaderboardPage.module.css
                      |
                      |----PastQuizPage
                                |
                                |---- PastQuizPage.jsx
                                |---- PastQuizPage.module.css
    ```
---

Style and Refactor the `/login` and `/register` page
- `pages/LoginPage`
- `pages/RegisterPage`
- `components/Login.jsx`
- `components/Register.jsx`

Style and Refactor the `AppShell.jsx`, if possible use `*.module.css` React.

---

Design & Style Footer and Navbar in `components/Footer` and `components/Navbar`

---

Design & Style Page Not Found Page in `frontend/src/pages/NotFound`

---

A Dark Light Toggle Functionality using `index.css` and ThemeContext

---

**Make backend:**

> Can maybe use `backend/controllers/dashboard.controller.js` and more.
Endpoint: `GET /api/dashboard-info`

Response Format: 
```json
[
  { "label": "TOTAL QUESTIONS", "value": 100, "unit": "" },
  { "label": "ACTIVE USERS", "value": 50, "unit": "" },
  { "label": "AVG SCORE", "value": 10, "unit": "%" },
  { "label": "CATEGORIES", "value": 16, "unit": "" }
]
```

Endpoint: `GET /api/users'`

```json
[
  {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "admin"
  },
]
```

---