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

## Express REST API, Middleware Pipeline & JWT Authentication (Task 3)

### 8 REST Endpoints (`/api/v1`)

| Method | Endpoint | Access | Middleware & Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Public | Registers a patient, hashes password with `bcrypt`, forces `role: 'patient'` (ignores client role), excludes password hash (`201`). |
| `POST` | `/api/v1/auth/login` | Public | Verifies `email` and `password` with `bcrypt.compare`, issues `1h` JWT containing `{ id, role }` (`200` / `401`). |
| `GET` | `/api/v1/doctors` | Public | Lists doctors with fees and `isAvailable` (`200`, supports Task 5 `node-cache`). |
| `PATCH` | `/api/v1/doctors/:id` | Doctor | `authGuard` → `authorize('doctor')` → toggles `isAvailable` and invalidates `doctors:all` cache (`200`). |
| `POST` | `/api/v1/appointments` | Patient | `authGuard` → `authorize('patient')` → `validateAppointment` → books slot, computes fee on server, rejects clashes (`409`), emits reminder (`201`). |
| `GET` | `/api/v1/appointments/my` | Patient | `authGuard` → `authorize('patient')` → returns only `req.user.id` appointments sorted newest first (`200`). |
| `PATCH` | `/api/v1/appointments/:id/cancel` | Owner | `authGuard` → verifies `appointment.patientId === req.user.id` (`403` otherwise) and status is `booked` (`200`). |
| `PATCH` | `/api/v1/appointments/:id/status` | Doctor | `authGuard` → `authorize('doctor')` → enforces forward-only status transition `booked → checked-in → in-consultation → completed` (`200` / `400`). |

### Middleware Pipeline & Security
1. **`requestLogger` (`backend/middleware/requestLogger.js`):** Registered globally; captures start time and attaches `res.on('finish', ...)` to log `[METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]` using the actual final HTTP status code.
2. **`authGuard` (`backend/middleware/authGuard.js`):** Reads `Authorization: Bearer <token>`, verifies JWT signature and `1h` expiry, attaches `req.user = { id, role }`, and returns `401` if missing, invalid, or expired.
3. **`authorize(...roles)` (`backend/middleware/authorize.js`):** Role guard returning `403` when `req.user.role` is not permitted (e.g., blocks patients from `PATCH /api/v1/doctors/:id` and `PATCH /api/v1/appointments/:id/status`).
4. **`validateAppointment` (`backend/middleware/validateAppointment.js`):** Validates `mongoose.isValidObjectId(doctorId)`, valid non-past UTC date, allowed `timeSlot` (`09:00`–`12:30`), and allowed `visitType` (`in-person` | `video`), returning `400` **before any database query**.
5. **404 & Global Error Handler (`backend/middleware/errorHandler.js`):** Registered last; returns `{ success: false, message }` without stack traces and maps Mongoose `ValidationError` → `400`, `CastError` → `400`, duplicate key `11000` → `409`, JWT errors → `401`, and unexpected server errors → `500` without leaking internal details.

### Richardson Maturity Model Level (Task 3)

**Level Reached: Level 2 (HTTP Verbs + Resource URIs + Semantic Status Codes)**

The MediSlot API models domain entities with resource-oriented URIs (`/api/v1/doctors`, `/api/v1/appointments`, `/api/v1/appointments/:id/cancel`) and pairs appropriate HTTP methods (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not embed HATEOAS hypermedia links in JSON payloads, so it reaches Level 2 rather than Level 3.

---

## Frontend API Integration, Lazy Loading & Measured Performance (Task 2)

### Task 2 Implementation Summary
- **API Configuration (`frontend/src/services/api.js`):** Reads `VITE_API_URL` (`http://localhost:5000/api/v1`) and attaches `Authorization: Bearer <token>` on authenticated requests.
- **My Appointments (`frontend/src/pages/MyAppointmentsPage.jsx`):** Fetches `GET /api/v1/appointments/my` inside `useEffect()` with unmount safety (`isMounted`), maintains `appointments`, `loading`, and `error` states (resetting `loading` in `finally`), displays `"Unable to load your appointments. Please try again."` on failure, and calls `logout()` + redirects to `/` on HTTP `401`.
- **Combined Client-Side Filtering:** Filters the fetched `appointments` array in-memory by `status` (`All | booked | checked-in | in-consultation | completed | cancelled`) and `visitType` (`All | in-person | video`) without making extra API requests or mutating the original array.
- **Cancellation Without Refetch:** Clicking `Cancel` calls `PATCH /api/v1/appointments/:id/cancel` and updates only that appointment in `appointments` state from the server response; failures display the server error message without falsely marking the appointment cancelled.
- **Booking API Integration (`frontend/src/pages/BookAppointmentPage.jsx`):** Submits `{ doctorId, date, timeSlot, visitType }` to `POST /api/v1/appointments`, displays the returned `appointmentNo` on `201`, displays the server error (e.g. `409` slot clash) on failure, and derives `Payable fee` during render (`100%` in-person, `Math.round(consultationFee * 0.8)` video).
- **Route Code Splitting (`frontend/src/App.jsx`):** Loads `DoctorPanel` via `React.lazy(() => import('./pages/DoctorPanel'))` inside `<Suspense fallback={<p className="status-message">Loading doctor tools…</p>}>`, protected by `ProtectedRoute` (`requiredRole="doctor"`).

### Bundle Size Comparison (Measured via `npm run build` in `frontend/`)

| Version | Main JS bundle size |
| --- | --- |
| Before `React.lazy` (isolated static-import build) | `279.56 kB` (`88.16 kB` gzip) — `dist/assets/index-C_obPtRB.js` |
| After `React.lazy` + `Suspense` | `279.34 kB` (`88.41 kB` gzip) — `dist/assets/index-t4mMXw9o.js` (`0.22 kB` smaller main bundle; separate chunk `dist/assets/DoctorPanel-DOLfmVLV.js` = `1.66 kB` / `0.77 kB` gzip) |

`React.lazy` splits `DoctorPanel` into its own `1.66 kB` JavaScript chunk (`DoctorPanel-DOLfmVLV.js`), delaying its download until an authenticated `doctor` user navigates to `/doctor`. During production preview browser verification (`http://localhost:4175`), `0` `DoctorPanel` chunk requests occurred on `/` or `/my-appointments`, and `GET /assets/DoctorPanel-DOLfmVLV.js (200)` executed only upon opening `/doctor`.

### Instructions for DevTools Network (Slow 3G) Screenshot
1. Run `npm run build && npm run preview` in `frontend/`.
2. Open the app in Chrome DevTools → **Network** tab, enable **Disable cache**, and set throttling to **Slow 3G**.
3. Log in as a patient and confirm no `DoctorPanel-*.js` chunk downloads on `/` or `/my-appointments`.
4. Log in as a doctor and navigate to `/doctor`; capture the Network tab showing `DoctorPanel-*.js` downloading only when `/doctor` is opened (and the `"Loading doctor tools…"` Suspense fallback while loading).

---

## MongoDB + Mongoose Schema Design, Validation & Business Rules (Task 4)

### Schemas & Validation Rules (`{ timestamps: true }`)
- **`User` (`backend/models/User.js`):**
  - `name`: `String`, required, trimmed.
  - `email`: `String`, required, `unique: true`, `lowercase: true`, trimmed.
  - `password`: `String`, required, `select: false` (never exposed in API responses).
  - `phone`: `String`, required, regex `/^\d{10}$/` (10 digits).
  - `role`: `String`, `enum: ['patient', 'doctor', 'admin']`, `default: 'patient'`.
- **`Doctor` (`backend/models/Doctor.js`):**
  - `name`: `String`, required, trimmed.
  - `specialization`: `String`, required, trimmed.
  - `consultationFee`: `Number`, required, `min: 100`, `max: 5000`.
  - `isAvailable`: `Boolean`, `default: true`.
- **`Appointment` (`backend/models/Appointment.js`):**
  - `appointmentNo`: `String`, required, `unique: true` (`MS` + timestamp + 3 random digits).
  - `patientId`: `ObjectId` (`ref: 'User'`), required.
  - `doctorId`: `ObjectId` (`ref: 'Doctor'`), required.
  - `date`: `Date`, required (normalized to midnight UTC).
  - `timeSlot`: `String`, required, `enum: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30']`.
  - `visitType`: `String`, `enum: ['in-person', 'video']`, `default: 'in-person'`.
  - `fee`: `Number`, `min: 0` (server-computed: `consultationFee` for `in-person`, `Math.round(consultationFee * 0.8)` for `video`; client-supplied fee ignored).
  - `status`: `String`, `enum: ['booked', 'checked-in', 'in-consultation', 'completed', 'cancelled']`, `default: 'booked'`.

### Compound Indexes & Seeding
- `Appointment` compound indexes:
  - `{ doctorId: 1, date: 1, timeSlot: 1 }` with `unique: true` and `partialFilterExpression: { status: { $in: ['booked', 'checked-in', 'in-consultation', 'completed'] } }` — enforces atomic concurrency protection against double-booking while allowing cancelled slots to be booked again.
  - `{ patientId: 1, date: -1 }` — accelerates patient appointment listing sorted newest first.
- **Seeding (`backend/utils/seedDoctors.js`):** Idempotently seeds 4 doctors (including `Dr. Neha Desai` with `isAvailable: false`) without creating duplicates on repeated runs or touching `users`/`appointments`.

### Business Rules & Error Mapping
- **Booking (`POST /api/v1/appointments`):** Rejects non-existent or unavailable doctors (`400`), checks active clash (`Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' } })` → `409`), normalizes date to midnight UTC, computes fee on server, generates unique `appointmentNo`, and returns `201`.
- **Cancellation (`PATCH /api/v1/appointments/:id/cancel`):** Owner-only (`403` otherwise); only `'booked'` appointments may be cancelled (`400` otherwise); frees the slot for another patient.
- **Status Transitions (`PATCH /api/v1/appointments/:id/status`):** Doctor-only; forward-only progression `booked → checked-in → in-consultation → completed`; backward, skipped, invalid, or cancelled-appointment updates return `400`.
- **Listing (`GET /api/v1/appointments/my`):** Filters by `patientId: req.user.id`, sorts `{ date: -1, createdAt: -1 }`, and populates `doctorId` (`name specialization`).
- **Mongoose Error Mapping (`backend/middleware/errorHandler.js`):** `ValidationError` → `400` with `errors` message list, duplicate key `11000` (email, `appointmentNo`, or concurrent slot conflict) → `409`, `CastError` → `400`, unexpected errors → `500` without stack traces.

### Task 4 Verification Results (Isolated `medislot_test`)
- Verified all 22 test cases (`ALL_22_TASK4_CASES_PASSED`), including concurrent `Promise.all` booking race returning `[201, 409]`, cancelled slot rebooking (`201`), forward-only transitions (`200`) vs backward/skipped/cancelled rejections (`400`), and newest-first populated `GET /api/v1/appointments/my`.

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
