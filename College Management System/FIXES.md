# What was fixed

1. package.json had only react/react-dom: added express, mongoose, dotenv, cors, bcryptjs, jsonwebtoken, react-router-dom, concurrently; added `server`, `start`, `dev:all` scripts.
2. src/App.jsx was a placeholder: replaced with routed app (Login, Register, Dashboard, Departments, Students, Staff, Parents).
3. main.jsx imported App.css whose `body`/`h1` styles clashed with index.css: merged into one index.css.
4. No login existed: added User model, /api/auth/register|login|me, JWT middleware; all data routes now need a token.
5. .env: Mongo URI had no database name (data went to `test`) -> added `/collegedb`; added JWT_SECRET; .env added to .gitignore.
6. Phone fields were `Number` (drops leading 0) -> `String`. Added trim/lowercase, min checks, timestamps, unique department code.
7. Student create was `POST /api/students/add` only; now also `POST /api/students` like the others.
8. Staff list now returns department name (populate) instead of a bare id.
9. server.js: added 404 + error handlers, JWT_SECRET check, default PORT 5000 (matches .env).
10. index.html title "Age App" -> "College Management System"; Vite proxy `/api` -> :5000.
11. Removed the nested duplicate `age/` Vite project (separate counter demo).

Run:  npm install  ->  npm run dev:all   (web: http://localhost:3000, API: http://localhost:5000)
Postman: import both files in /postman, select env "College CMS - Local".
