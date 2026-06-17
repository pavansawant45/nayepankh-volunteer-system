# NayePankh Foundation — Volunteer Management System

A full-stack web application built for NayePankh Foundation to manage volunteer registrations, track application status, organize events, generate reports, and assist visitors through an AI-powered chatbot.

Built as a submission project covering **Backend Development**, **Full Stack Development**, **Web Development**, and **AI Web Development** tracks.

---

## ✨ Features

### For Volunteers
- Register and log in securely (JWT-based authentication)
- Personal dashboard showing application status (Pending / Approved / Rejected)
- Editable profile (phone, city, area of interest, availability)
- Download a personalized PDF certificate once approved
- Browse and register for upcoming volunteer events
- Chat with an AI assistant that knows their name, status, and interests

### For Admins
- Secure admin login (separate from volunteer login)
- Dashboard with live stats: total, pending, approved, rejected volunteers
- Visual charts: volunteers by interest area (pie chart), status breakdown (bar chart)
- Filterable volunteer table with approve / reject / delete actions
- Export all volunteer data as a CSV report
- Create, view, and delete volunteer events

### Site-wide
- Responsive, multi-page website (Home, Register, Login, Dashboard, Events, Admin pages)
- Scroll-triggered entrance animations
- AI chatbot widget (powered by Groq's LLM API) answering questions about volunteering, programs, and personalized status for logged-in users

---

## 🛠️ Tech Stack

**Frontend:** React (Vite), React Router, Axios, Recharts (charts), jsPDF (certificates), custom CSS design system

**Backend:** Node.js, Express.js, MongoDB with Mongoose, JWT authentication, bcrypt password hashing

**AI Integration:** Groq API (Llama 3.1 8B Instant model) for the chatbot

**Database:** MongoDB Atlas (cloud-hosted)

---

## 📂 Project Structure

```
volunteer-system/
├── server/              # Express API
│   ├── config/          # Database connection
│   ├── models/          # Mongoose schemas (Volunteer, Admin, Event)
│   ├── middleware/       # JWT auth middleware
│   ├── routes/           # API routes (auth, volunteers, events, reports, chat)
│   └── server.js         # Entry point
└── client/              # React frontend
    └── src/
        ├── api/          # Axios instance
        ├── components/   # Navbar, Chatbot, ProtectedRoute, StatCharts, Reveal
        ├── context/      # Auth context
        ├── pages/        # Home, Register, Login, Dashboard, Admin pages, Events
        └── utils/        # Certificate PDF generator
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster
- A free [Groq API key](https://console.groq.com) (for the chatbot)

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, and GROQ_API_KEY in .env
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Creating the First Admin Account
Send a one-time POST request (e.g. via Thunder Client or Postman):
```
POST http://localhost:5000/api/auth/admin/seed
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@nayepankh.com",
  "password": "yourpassword"
}
```
(Remove or disable this route after creating your admin account.)

---

## 🎯 How This Project Covers Each Track

| Track | How it's covered |
|---|---|
| **Backend Development** | REST API with Express + MongoDB, JWT auth, password hashing, role-based middleware, CRUD for volunteers and events, CSV report generation |
| **Full Stack Development** | End-to-end Volunteer Registration System — React frontend fully wired to the Express/MongoDB backend, with database, authentication, admin dashboard, and reports |
| **Web Development** | Multi-page responsive site with interactive features (filters, forms, event registration) and scroll-triggered animations |
| **AI Web Development** | AI chatbot integrated via the Groq API, with a custom chat interface and personalized responses based on the logged-in volunteer's profile |

---

## 📄 License

Built as a project submission for NayePankh Foundation's Technical Internship Program.
