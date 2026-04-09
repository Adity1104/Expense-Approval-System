# Expense Submission and Approval System (MERN)

End-to-end MERN app where employees submit expenses and managers approve or reject them.

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Multer
- Frontend: React (Vite), Tailwind CSS, React Router, Axios

## Features

- JWT auth with role-based users (`employee`, `manager`)
- Employee flow:
  - Register/login
  - Submit expense with optional receipt upload
  - View own expenses and status
- Manager flow:
  - View all submissions
  - Approve/reject pending expenses
  - Add manager comment
- Dashboard cards and status filters
- Responsive UI with cards and table

## Project Structure

```txt
expense-approval-system/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    uploads/
    server.js
  frontend/
    src/
      components/
      context/
      pages/
      services/
```

## Backend Setup

1. Open `backend/.env.example` and copy values into `backend/.env`
2. Install and run:
   - `cd backend`
   - `npm install`
   - `npm run dev`

Backend runs on `http://localhost:5000`

## Frontend Setup

1. Open `frontend/.env.example` and copy into `frontend/.env`
2. Install and run:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

Frontend runs on `http://localhost:5173` (default Vite port).

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/expenses` (employee only, protected)
- `GET /api/expenses` (protected)
- `PUT /api/expenses/:id` (manager only, protected)
