# 🏥 NovaCare — Doctor Appointment Management System

A full-stack web application for managing doctor appointments, built with **React**, **FastAPI**, and **MongoDB** following a **Three-Tier Architecture**.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend (Presentation) | React.js + Tailwind CSS |
| Backend (Business Logic) | FastAPI (Python) |
| Database (Data Access) | MongoDB + Motor (Async) |

---

## ✨ Features

### 👤 Normal User
- Register & Login with JWT Authentication
- Book appointments with preferred doctors
- View their own appointments
- Edit or Cancel appointments *(up to 2 hours before scheduled time)*

### 🛡️ Admin
- View all appointments
- Approve or Reject appointments
- Admin account auto-created on server startup

---

## 📁 Project Structure

```
novacare/
├── backend/
│   ├── main.py                        # App entry point + CORS + startup event
│   ├── database/
│   │   └── mongo.py                   # MongoDB connection
│   ├── models/
│   │   ├── user_model.py              # User Pydantic schemas
│   │   └── appointment_model.py       # Appointment Pydantic schemas
│   ├── routes/
│   │   ├── auth_routes.py             # /register, /login
│   │   └── appointment_routes.py      # /appointments CRUD
│   ├── controllers/
│   │   ├── auth_controller.py         # Register & Login logic
│   │   └── appointment_controller.py  # Appointment business logic
│   ├── services/
│   │   └── auth_service.py            # JWT & bcrypt password hashing
│   ├── utils/
│   │   └── helpers.py                 # get_current_user, require_admin
│   ├── .env                           # Environment variables
│   └── requirements.txt              # Python dependencies
│
└── frontend/
    ├── src/
    │   ├── services/
    │   │   ├── api.js                 # Axios instance + interceptors
    │   │   ├── authService.js         # Login & Register API calls
    │   │   └── appointmentService.js  # Appointment API calls
    │   ├── pages/
    │   │   ├── LandingPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── BookAppointmentPage.jsx
    │   │   └── AdminPage.jsx
    │   ├── routes/
    │   │   └── ProtectedRoute.jsx     # Auth & Admin route guards
    │   ├── hooks/
    │   │   └── useAppointments.js     # Custom hook for appointments
    │   ├── context/
    │   │   └── AuthContext.jsx        # Global auth state
    │   └── utils/
    │       └── constants.js           # Doctors, time slots, status colors
    ├── .env
    └── package.json
```

---

## ⚙️ Local Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB (running locally on port 27017)

---

### 🔧 Backend Setup

```bash
# 1. Go to backend folder
cd novacare/backend

# 2. Create virtual environment
python -m venv venv

# 3. Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt

# 5. Create .env file
```

Create a `.env` file inside `backend/` folder:

```env
MONGO_URI=mongodb://localhost:27017/novacare
JWT_SECRET=novacare_super_secret_key_2024
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
ADMIN_EMAIL=admin@novacare.com
ADMIN_PASSWORD=Admin@123
```

```bash
# 6. Run the backend server
uvicorn main:app --reload
```

Backend runs at: **http://localhost:8000**

API Docs (Swagger): **http://localhost:8000/docs**

---

### 💻 Frontend Setup

```bash
# 1. Go to frontend folder
cd novacare/frontend

# 2. Install dependencies
npm install

# 3. Create .env file
```

Create a `.env` file inside `frontend/` folder:

```env
VITE_API_BASE_URL=http://localhost:8000
```

```bash
# 4. Run the frontend
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔐 Default Admin Credentials

| Field | Value |
|-------|-------|
| Email | admin@novacare.com |
| Password | Admin@123 |

> Admin account is automatically created when the server starts for the first time.

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register new user |
| POST | `/login` | Login & get JWT token |

### Appointments
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/appointments` | User | Book appointment |
| GET | `/appointments` | User/Admin | Get appointments |
| PUT | `/appointments/{id}` | User | Edit appointment |
| DELETE | `/appointments/{id}` | User | Cancel appointment |
| PUT | `/appointments/{id}/approve` | Admin | Approve appointment |
| PUT | `/appointments/{id}/reject` | Admin | Reject appointment |

---

## 🏗️ Architecture Overview

```
React (Port 5173)
      ↓  Axios + JWT Bearer Token
FastAPI (Port 8000)
      ↓  Motor (Async)
MongoDB (Port 27017)
```

- **Presentation Layer** — React handles UI, forms, routing
- **Business Logic Layer** — FastAPI handles REST APIs, JWT auth, validation, 2-hour cancellation rule
- **Data Access Layer** — MongoDB stores users and appointments

---

## 🔒 Security

- Passwords hashed using **bcrypt** via passlib
- Authentication via **JWT tokens** (HS256)
- Role-based access control — `user` and `admin` roles
- Token automatically attached to every request via **Axios interceptor**
- Protected routes on frontend using **ProtectedRoute** and **AdminRoute** components

---

## 👨‍💻 Developed by

Built as part of the Virtualan Software technical assessment.
