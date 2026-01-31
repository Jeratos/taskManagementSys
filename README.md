# Task Management System

A full-stack Task Management application built with **React**, **Node.js**, and **PostgreSQL**. This application allows users to register, log in, and manage their personal tasks (CRUD operations).

## 🚀 Features

- **User Authentication**: Secure Login and Registration (JWT-based).
- **Task Management**:
  - Create new tasks.
  - View a list of tasks.
  - Update existing tasks.
  - Delete individual tasks.
  - Delete all tasks at once.
- **Protected Routes**: Prevents unauthorized access to the dashboard.

- **Responsive Design**: Built with Tailwind CSS for a modern, mobile-friendly UI.

## 🔐 Security & Authentication

### Password Encryption

- Passwords are **never stored in plain text**.
- We use **bcrypt** to hash passwords with a salt round of 10 before saving them to the PostgreSQL database.
- During login, `bcrypt.compare` verifies the input password against the stored hash.

### Frontend Authentication

- Upon successful login, the server returns a **JSON Web Token (JWT)**.
- The frontend stores this token in **LocalStorage**.
- **Context API** (`useCont`) manages the global authentication state.
- **Protected Routes** (`ProtectRoute`) ensure that unauthenticated users cannot access the dashboard (`/`). If no token is found, users are redirected to the Login page.

### Backend Authentication

- All protected endpoints (CRUD operations) require a valid **JWT** in the `Authorization` header (`Bearer <token>`).
- The backend verifies the token signature using `jsonwebtoken` before processing the request.

## 🛠️ Tech Stack

### Frontend

- **React** (Vite)
- **TypeScript**
- **Tailwind CSS**
- **React Router** for navigation
- **Context API** for state management

### Backend

- **Node.js** & **Express**
- **PostgreSQL** (Database)
- **JWT** (JSON Web Tokens) for authentication

## ⚙️ Installation & Setup

### Prerequisites

- Node.js installed
- PostgreSQL installed and running
- Database setup (Ensure you have a `tasks` table and `users` table as expected by the backend)

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend server:

```bash
npm start
# or if using nodemon
nodemon server.js
```

The server usually runs on `http://localhost:5000`.

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` (or the port shown in your terminal) to view the app.

## 📡 API Endpoints

| Method   | Endpoint                           | Description                            |
| :------- | :--------------------------------- | :------------------------------------- |
| `POST`   | `/register`                        | Register a new user                    |
| `POST`   | `/login`                           | Login user and receive token           |
| `GET`    | `/getTask`                         | Fetch all tasks for the logged-in user |
| `POST`   | `/postTask`                        | Create a new task                      |
| `PUT`    | `/updateTask`                      | Update a task                          |
| `DELETE` | `/deleteTask?id={id}&deleteTask=1` | Delete a specific task                 |
| `DELETE` | `/deleteTask?deleteTask=all`       | Delete all tasks                       |

## 📝 License

This project is for educational/assessment purposes.
