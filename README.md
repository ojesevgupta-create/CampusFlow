# CampusFlow – Student Productivity Manager

CampusFlow is a full-stack web application designed to help students organize their academic activities in one place. It provides a simple interface to manage daily tasks, maintain a class timetable, and store personal notes.

## 🚀 Live Demo

**Live Website:** https://campus-flow-rosy-nu.vercel.app/

**Backend API:** https://campusflow-api-6nch.onrender.com

## ✨ Features

- **Dashboard:** Get an overview of your academic activities.
- **My Tasks:** Add, edit, delete, and track tasks.
- **Timetable:** Create, edit, and delete class schedules.
- **My Notes:** Create, edit, and delete personal notes.
- **Database Integration:** Data is stored in MongoDB and remains available after refreshing the page.
- **Responsive Interface:** Simple and student-friendly design.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Deployment**
- Vercel (Frontend)
- Render (Backend)

**Version Control**
- Git and GitHub

## 📁 Project Structure

```text
CampusFlow/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── server/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ojesevgupta-create/CampusFlow.git
cd CampusFlow
```

### 2. Start the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🎯 Project Objective

The objective of CampusFlow is to build a centralized productivity platform for students while applying practical concepts of full-stack web development, REST APIs, database management, and frontend development.

## 👨‍💻 Developer

**Ojesev Gupta**  
B.Tech – Computer Science and Engineering  
ABES Engineering College

---

*CampusFlow – Organize your academics. Manage your productivity.*
