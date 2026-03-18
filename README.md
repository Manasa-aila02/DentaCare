# DentaCare 🦷
### Dentist Appointment Booking Platform

A full-stack MERN application where patients can browse dentists and book appointments. Admins can manage everything through a secure dashboard.

**Live Demo** → https://denta-care-eight.vercel.app  
**Backend API** → https://dentacare-backend.onrender.com/api

---

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT (JSON Web Tokens) |
| Deployment | Vercel (frontend) + Render (backend) |

---

## Local Setup

### 1. Clone the repo
```bash
git clone https://github.com/Manasa-aila02/DentaCare.git
cd DentaCare
```

### 2. Backend
```bash
cd backend
npm install
```
Create a `.env` file:
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
ADMIN_EMAIL=admin@dentacare.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```
```bash
npm run seed    # loads sample dentists
npm run dev     # starts at http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
```
Create a `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```
```bash
npm start       # starts at http://localhost:3000
```

---

## Features
- Dentist listing with search & filter by name, location, specialization
- Book appointments with form validation
- Success confirmation after booking
- Admin panel protected with JWT login
- Manage appointment status — Booked / Completed / Cancelled
- Add & delete dentists from admin dashboard
- Pagination, loading & error states
- Fully responsive — mobile + desktop

---

## Admin Access
```
Email:    admin@dentacare.com
Password: Admin@123
```

---

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/login` | Public |
| GET | `/api/dentists` | Public |
| POST | `/api/dentists` | Admin |
| POST | `/api/appointments` | Public |
| GET | `/api/appointments` | Admin |
| PATCH | `/api/appointments/:id/status` | Admin |
| DELETE | `/api/appointments/:id` | Admin |
