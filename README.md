# MediSlot – Clinic Appointment Booking System

A full-stack MERN (MongoDB, Express.js, React with Vite, Node.js) clinic appointment booking system built for the ITUE301 Advanced Web Development Frameworks (Set B) examination.

## Technology Stack

- **Frontend:** React (Vite), React Router DOM, Lucide React
- **Backend:** Node.js, Express.js, Node.js Built-in `EventEmitter`
- **Database:** MongoDB with Mongoose
- **Authentication & Security:** JWT (`jsonwebtoken`, 1h expiry), `bcrypt`, `cors`, `dotenv`
- **Caching:** `node-cache` (60-second TTL)

## Folder Structure

```text
itue301-exam-24DCE023-A/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx
│   │   │   ├── NavBar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   ├── DoctorPanel.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── MyAppointmentsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── appointmentController.js
│   │   ├── authController.js
│   │   └── doctorController.js
│   ├── events/
│   │   └── appointmentEvents.js
│   ├── listeners/
│   │   └── reminderListener.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── requestLogger.js
│   │   └── validateAppointment.js
│   ├── models/
│   │   ├── Appointment.js
│   │   ├── Doctor.js
│   │   └── User.js
│   ├── routes/
│   │   ├── appointmentRoutes.js
│   │   ├── authRoutes.js
│   │   └── doctorRoutes.js
│   ├── utils/
│   │   ├── cache.js
│   │   ├── constants.js
│   │   ├── dateUtils.js
│   │   └── seedDoctors.js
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

## MongoDB Configuration & Seeding

1. Create `backend/.env` from `backend/.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/medislot
   JWT_SECRET=your_jwt_secret_key
   ```
   *(Replace `MONGO_URI` with your MongoDB Atlas connection string if using Atlas.)*

2. Seed sample doctors (seeds 4 doctors, including 1 with `isAvailable: false`):
   ```bash
   cd backend
   node utils/seedDoctors.js
   ```

3. Create a doctor login account by registering normally via `POST /api/v1/auth/register` and updating the user's `role` to `'doctor'` directly in MongoDB (`db.users.updateOne({ email: "..." }, { $set: { role: "doctor" } })`).

4. Create `frontend/.env` from `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

## Running the Application

### Backend Startup

From `backend/`:
```bash
npm start
# runs: node server.js
```
Or for development watch mode:
```bash
npm run dev
```

### Frontend Startup

From `frontend/`:
```bash
npm run dev
```
Production build & preview:
```bash
npm run build
npm run preview
```

---

## Richardson Maturity Model Level (Task 3)

**Level Reached: Level 2 (HTTP Verbs + Resource URIs + Semantic Status Codes)**

The MediSlot API models domain entities as explicit resource URIs (`/api/v1/doctors`, `/api/v1/appointments`, `/api/v1/appointments/:id/cancel`) and uses proper HTTP methods (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not embed hypermedia navigation links (HATEOAS), which places it at Level 2 rather than Level 3.

---

## Frontend Lazy Loading & Bundle Size Evidence (Task 2)

Measured using `npm run build` (`vite build`):

| Build Configuration | Main JS Bundle Size | Separate DoctorPanel Chunk |
| --- | --- | --- |
| Before `React.lazy` (static import) | `279.45 kB` (`88.13 kB` gzip) | None (bundled in main JS) |
| After `React.lazy` + `Suspense` | `279.23 kB` (`88.36 kB` gzip) | `DoctorPanel-_UTtVHD9.js` — `1.66 kB` (`0.77 kB` gzip) |

### Instructions for DevTools Network (Slow 3G) Screenshot
1. Run `npm run build && npm run preview` in `frontend/` (or `npm run dev`).
2. Open the app in Chrome DevTools → **Network** tab, enable **Disable cache**, and set throttling to **Slow 3G**.
3. Log in as a doctor and observe initial page load (the `DoctorPanel` chunk is not downloaded on `/` or `/my-appointments`).
4. Navigate to `/doctor` and capture the Network tab showing the `DoctorPanel` chunk downloading only when `/doctor` is opened.

---

## Cache Response-Time Evidence (Task 5)

Measured end-to-end against `GET /api/v1/doctors` (`node-cache`, 60s TTL, key `doctors:all`, invalidated via `PATCH /api/v1/doctors/:id`):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| Run 1 | `47.74 ms` | `3.63 ms` |
| Run 2 | `10.11 ms` | `12.56 ms` |
| Run 3 | `13.44 ms` | `13.30 ms` |
| **Average** | **`23.76 ms`** | **`9.83 ms`** |

**Interpretation:** Serving the doctor list from in-memory `node-cache` eliminates the MongoDB query round-trip and BSON deserialization overhead, reducing average response time from `23.76 ms` (MISS) to `9.83 ms` (HIT) — and server-side `requestLogger` processing drops from up to `20 ms` down to `0–1 ms`.

---

## Scaling Analysis (Task 5d)

Running 3 backend instances behind a load balancer breaks stateful in-memory features: each instance has its own isolated `node-cache` (causing stale doctor availability on the other 2 instances after `PATCH /api/v1/doctors/:id`), its own in-process `EventEmitter` (if the instance restarts or scales down, pending 2-second reminders are lost and cannot be coordinated across instances), and non-atomic read-then-write slot clash checks (two concurrent requests on different instances can both read no booking and double-book the same slot). To restore stateless service design, replace `node-cache` with a shared Redis cache, replace the in-process `EventEmitter` with a distributed message queue (such as Redis/BullMQ or RabbitMQ), and enforce slot uniqueness at the database level using a partial unique index on `{ doctorId: 1, date: 1, timeSlot: 1 }` where `status != 'cancelled'` (or MongoDB transactions).
