# 🏨 Hotel Management App

A full-stack web application for hotel management built with the MERN stack and TypeScript.

## ✨ Features

- 🔐 Secure authentication with role management (Admin, Receptionist, Guest)
- 📅 Real-time room reservation and availability management
- 🏠 Room and client management dashboard
- 📊 Admin interface with statistics and reporting
- 📱 Fully responsive UI

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React · TypeScript · CSS |
| Backend | Node.js · Express.js |
| Database | MongoDB |
| Auth | JWT |

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB

### Installation

```bash
# Clone the repository
git clone https://github.com/nour542-bd/hotel-management.git
cd hotel-management

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Run the app

```bash
# Start backend (from /server)
npm run dev

# Start frontend (from /client)
npm start
```

App runs at `http://localhost:3000`

## 📁 Project Structure

```
hotel-management/
├── client/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
└── server/         # Node.js backend
    ├── routes/
    ├── models/
    └── index.js
```

## 👩‍💻 Author

**Nour Elhouda Ben Dkhil**  
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=flat&logo=gmail&logoColor=white)](mailto:nourelhoudabendkhil@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/nour542-bd)
