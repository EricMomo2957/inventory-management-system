# 📦 Inventory Management System

A full-stack monorepo application designed for efficient stock control and warehouse management. This project features a robust RESTful API backend and a modern, component-based React frontend.

---

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Context API for State Management
* Custom Hooks & Functional Components

**Backend:**
* Node.js & Express.js
* Controller-Service-Model Architecture
* Environment-based Configuration

---

## 📂 Project Structure

Based on the core workspace folders:

```text
INVENTORY MANAGEMENT SYSTEM/
├── inventory-backend/         # Express API
│   ├── src/
│   │   ├── config/            # DB & Environment configs
│   │   ├── controllers/       # Route handlers
│   │   ├── models/            # Data schemas
│   │   ├── routes/            # API Endpoints
│   │   └── server.js          # Entry point
│   └── .env                   # Sensitive credentials
├── inventory-frontend/        # React SPA
│   ├── src/
│   │   ├── components/        # Reusable UI elements
│   │   ├── pages/             # View components
│   │   ├── api/               # Axios/Fetch instances
│   │   └── App.jsx            # Main App logic
│   └── index.html             # Entry HTML
└── README.md                  # Project documentation