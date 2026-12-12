# Student Management (MERN)

React frontend + Express backend + MongoDB database.

Features: signup/login (JWT), add / view / edit / delete students, search by name, roll no or email, filter by department and status.

## Requirements
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

## Run the backend
```bash
cd backend
npm install
cp .env.example .env     # edit MONGO_URI and JWT_SECRET if needed
npm run dev
```
Backend runs on http://localhost:5000

## Run the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:5173 and proxies `/api` calls to the backend.

## API
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/signup | Create account |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/students?search=&department=&status= | List / search / filter |
| GET | /api/students/departments | Distinct departments |
| POST | /api/students | Add student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

All `/api/students` routes need the header `Authorization: Bearer <token>`.

## Project structure
```
backend/   server.js, models/, routes/, middleware/
frontend/  src/App.jsx, src/components/, src/api.js, src/styles.css
```
