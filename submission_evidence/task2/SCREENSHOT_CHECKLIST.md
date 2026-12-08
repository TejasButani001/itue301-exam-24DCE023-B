# Task 2 – Browser & Network Screenshot Checklist

Save captured evidence screenshots in `submission_evidence/task2/`:

- [ ] **1. `01_my_appointments_api_data.png`** — `/my-appointments` rendered with real MongoDB/Express appointment cards (`AppointmentCard` displaying `appointmentNo`, `doctorName`, `DD/MM/YYYY` date, `timeSlot`, `visitType`, coloured status pill, and `fee`).
- [ ] **2. `02_loading_indicator.png`** — `"Loading your appointments..."` indicator visible while `GET /api/v1/appointments/my` is pending (use Chrome DevTools **Network → Slow 3G** to observe clearly).
- [ ] **3. `03_combined_filters.png`** — Both client-side dropdown filters (`Status` and `Visit Type`) applied together without triggering a new API request.
- [ ] **4. `04_cancel_without_refetch.png`** — Appointment status updated to `cancelled` (`Cancel` button removed) immediately after `PATCH /api/v1/appointments/:id/cancel` with no `GET /api/v1/appointments/my` refetch in the Network tab.
- [ ] **5. `05_booking_success_appointment_no.png`** — `/book` showing `Appointment confirmed! Appointment No: MS...` after `POST /api/v1/appointments`.
- [ ] **6. `06_duplicate_slot_error.png`** — `/book` showing `"This time slot is already booked for the selected doctor"` after a `409 Conflict` response.
- [ ] **7. `07_production_build_chunks.png`** — Terminal output of `npm run build` inside `frontend/` showing the main JS bundle (`index-t4mMXw9o.js` — `279.34 kB`) and separate `DoctorPanel` chunk (`DoctorPanel-DOLfmVLV.js` — `1.66 kB`).
- [ ] **8. `08_devtools_slow3g_doctor_chunk.png`** — Chrome DevTools **Network** tab (**Slow 3G**, **Disable cache**) showing `DoctorPanel-DOLfmVLV.js` downloading **only** when `/doctor` is opened by a `doctor` user.
