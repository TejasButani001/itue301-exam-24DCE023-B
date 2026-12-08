# MediSlot – Clinic Appointment Booking System

A full-stack MERN (MongoDB, Express.js, React with Vite, Node.js) web application for managing clinic appointments.

## Technology Stack

- **Frontend:** React (Vite), React Router DOM, Lucide React
- **Backend:** Node.js, Express.js, Node.js Built-in `EventEmitter`
- **Database:** MongoDB with Mongoose
- **Authentication & Security:** JWT (`jsonwebtoken`), `bcrypt`, `cors`, `dotenv`
- **Caching:** `node-cache`

## Folder Structure

```text
itue301-exam-24DCE023-A/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── events/
│   ├── listeners/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .env.example
├── .gitignore
└── README.md
```

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/TejasButani001/itue301-exam-24DCE023-A.git
   cd itue301-exam-24DCE023-A
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## MongoDB Configuration

1. Create a `backend/.env` file using `backend/.env.example` as a template:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
2. Provide a valid local MongoDB URI (e.g., `mongodb://127.0.0.1:27017/medislot`) or a MongoDB Atlas connection string in `MONGO_URI`.
3. Create a `frontend/.env` file using `frontend/.env.example` as a template:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

## Running the Application

### Backend Startup

From the `backend/` directory:

- Production start:
  ```bash
  npm start
  ```
- Development mode (auto-restart on file changes):
  ```bash
  npm run dev
  ```

The backend runs on `http://localhost:5000` by default.

### Frontend Startup

From the `frontend/` directory:

- Development server:
  ```bash
  npm run dev
  ```
- Production build:
  ```bash
  npm run build
  ```
- Preview production build:
  ```bash
  npm run preview
  ```
