# 🦷 DentaCare – Dentist Appointment Booking Platform

A full-stack MERN application that allows users to browse dentists, book appointments, and manage them via an Admin Panel.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB (via Mongoose) |
| HTTP | Fetch API (frontend) |

---

## 📁 Project Structure

```
dentist-appointment/
├── backend/
│   ├── server.js            # Express app entry point
│   ├── seed.js              # Database seeder (sample dentists)
│   ├── models/
│   │   ├── Dentist.js       # Dentist schema
│   │   └── Appointment.js   # Appointment schema
│   └── routes/
│       ├── dentistRoutes.js     # GET/POST /api/dentists
│       └── appointmentRoutes.js # GET/POST/PATCH/DELETE /api/appointments
│
├── frontend/
│   ├── public/index.html
│   └── src/
│       ├── App.js
│       ├── index.js / index.css
│       ├── utils/api.js        # All fetch API calls
│       ├── pages/
│       │   ├── Home.jsx        # Dentist listing page
│       │   └── AdminPanel.jsx  # Admin dashboard
│       └── components/
│           ├── Navbar.jsx
│           ├── Footer.jsx
│           ├── DentistCard.jsx
│           ├── BookAppointmentModal.jsx
│           ├── SearchBar.jsx
│           ├── Pagination.jsx
│           ├── StarRating.jsx
│           ├── StatsBar.jsx
│           ├── LoadingSpinner.jsx
│           └── ErrorMessage.jsx
│
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally (`mongod`) or a MongoDB Atlas URI

---

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — set your MONGODB_URI
npm run seed        # Seed 8 sample dentists
npm run dev         # Start dev server (nodemon)
# OR
npm start           # Production start
```

Backend runs at: **http://localhost:5000**

---

### Frontend Setup

```bash
cd frontend
npm install
# Optional: create .env with REACT_APP_API_URL=http://localhost:5000/api
npm start           # Starts on http://localhost:3000
```

> The `"proxy": "http://localhost:5000"` in `package.json` handles API proxying in development.

---

## 🔌 API Reference

### Dentist Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dentists` | Fetch all dentists (supports `?search=&location=&specialization=&page=&limit=`) |
| GET | `/api/dentists/:id` | Get single dentist |
| POST | `/api/dentists` | Add new dentist |
| PUT | `/api/dentists/:id` | Update dentist |
| DELETE | `/api/dentists/:id` | Soft-delete dentist |

### Appointment Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/appointments` | Create appointment |
| GET | `/api/appointments` | Fetch all appointments (supports `?status=&page=&limit=`) |
| GET | `/api/appointments/:id` | Get single appointment |
| PATCH | `/api/appointments/:id/status` | Update appointment status |
| DELETE | `/api/appointments/:id` | Delete appointment |

---

## ✨ Features

### Core
- ✅ Dentist listing with photo, name, qualification, experience, clinic, address, location
- ✅ Book appointment form (Patient Name, Age, Gender, Appointment Date)
- ✅ Form validation (frontend + backend)
- ✅ Success confirmation after booking
- ✅ Admin panel — view all appointments in table format
- ✅ RESTful API with proper status codes

### Bonus Features
- ✅ Search & filter dentists by name, clinic, location, specialization
- ✅ Appointment status management (Booked / Completed / Cancelled)
- ✅ Pagination (frontend + backend)
- ✅ Add Dentist form in Admin Panel
- ✅ Delete appointments
- ✅ Loading & error states throughout
- ✅ Fully responsive (mobile + tablet + desktop)
- ✅ Stats dashboard in Admin

---

## 🌐 Deployment

### Backend (Render / Railway / Heroku)
1. Push backend to GitHub
2. Set `MONGODB_URI` env var pointing to MongoDB Atlas
3. Set `PORT` if required by platform
4. Set start command: `node server.js`

### Frontend (Vercel / Netlify)
1. Set `REACT_APP_API_URL` to your deployed backend URL
2. Build command: `npm run build`
3. Output directory: `build`

---

## 📸 Screenshots

- **Home Page** — Hero section + search filters + responsive dentist grid
- **Booking Modal** — Clean form with validation + confirmation screen
- **Admin Panel** — Stats cards + filterable appointment table with inline status updates
