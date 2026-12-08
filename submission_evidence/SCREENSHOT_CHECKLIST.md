# MediSlot Set B – Submission Evidence Checklist (Roll No: 24DCE023)

Save the 7 required screenshots into this `submission_evidence/` folder (or insert them directly into `24DCE023_SetB_Report.pdf` before final submission).

## Required 7 Screenshots

- [ ] **1. `01_my_appointments_page.png` — MyAppointmentsPage in Browser**
  - Open `http://localhost:5173`, log in as a patient, book at least two appointments (one `in-person`, one `video` or different statuses).
  - Navigate to `/my-appointments` and capture `AppointmentCard`s showing coloured status pill badges, `DD/MM/YYYY` date, `VIDEO` badge on video visit, and both dropdown filters (`Status` & `Visit Type`).

- [ ] **2. `02_postman_booking_201.png` — Postman Successful Appointment Booking (`201 Created`)**
  - Send `POST http://localhost:5000/api/v1/appointments` with `Authorization: Bearer <patient_token>` and body `{ doctorId, date, timeSlot, visitType }`.
  - Capture response status `201 Created` and JSON body showing `appointmentNo` and server-computed `fee`.

- [ ] **3. `03_postman_duplicate_booking_409.png` — Postman Duplicate Booking (`409 Conflict`)**
  - Send `POST http://localhost:5000/api/v1/appointments` again for the same `doctorId`, `date`, and `timeSlot`.
  - Capture response status `409 Conflict` and JSON error message.

- [ ] **4. `04_build_and_slow3g_chunk.png` — Production Build Output & DevTools Network (Slow 3G)**
  - Capture terminal output of `npm run build` showing separate `DoctorPanel-*.js` chunk (`1.66 kB`).
  - In Chrome DevTools → **Network** tab (throttled to **Slow 3G**, **Disable cache** enabled), log in as a doctor and navigate to `/doctor` so the `DoctorPanel` chunk downloads only on route access.

- [ ] **5. `05_postman_cache_headers.png` — Postman `X-Cache: MISS` and `X-Cache: HIT` Headers**
  - Send `GET http://localhost:5000/api/v1/doctors` twice (or after `PATCH /api/v1/doctors/:id`).
  - Capture Postman **Headers** tab showing `X-Cache: MISS` on the first request and `X-Cache: HIT` on the second request.

- [ ] **6. `06_backend_console_reminder.png` — Backend Console Log (`POST` before `[REMINDER] done`)**
  - Capture the backend terminal running `node server.js` after `POST /api/v1/appointments`, showing `[POST] [/api/v1/appointments] [201] [...]` logged before `[REMINDER] done ...`.

- [ ] **7. `07_mongodb_compass_appointment.png` — MongoDB Compass/Atlas `Appointment` Document**
  - Open MongoDB Compass (connected to `mongodb://127.0.0.1:27017/medislot` or your Atlas URI) → `appointments` collection.
  - Capture a saved `Appointment` document showing `appointmentNo`, `patientId`, `doctorId`, midnight UTC `date`, `timeSlot`, `visitType`, `fee`, and `status`.
