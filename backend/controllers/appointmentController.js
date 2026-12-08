const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const appointmentEvents = require('../events/appointmentEvents');
const { DOCTOR_STATUS_FLOW } = require('../utils/constants');
const { normalizeDateToMidnightUTC } = require('../utils/dateUtils');

const generateAppointmentNo = () => {
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return `MS${Date.now()}${randomDigits}`;
};

const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;
    const appointmentDate = normalizeDateToMidnightUTC(date);
    const resolvedVisitType = visitType || 'in-person';

    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Doctor does not exist or is currently unavailable',
      });
    }

    const existingBooking = await Appointment.findOne({
      doctorId,
      date: appointmentDate,
      timeSlot,
      status: { $ne: 'cancelled' },
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: 'This time slot is already booked for the selected doctor',
      });
    }

    // Always compute fee on the server, ignoring any client-supplied fee
    const fee =
      resolvedVisitType === 'video'
        ? Math.round(doctor.consultationFee * 0.8)
        : doctor.consultationFee;

    const appointment = await Appointment.create({
      appointmentNo: generateAppointmentNo(),
      patientId: req.user.id,
      doctorId,
      date: appointmentDate,
      timeSlot,
      visitType: resolvedVisitType,
      fee,
      status: 'booked',
    });

    appointmentEvents.emit('appointment-booked', {
      appointmentNo: appointment.appointmentNo,
      doctorName: doctor.name,
      date: appointment.date.toISOString().split('T')[0],
      timeSlot: appointment.timeSlot,
    });

    return res.status(201).json({
      success: true,
      appointment,
    });
  } catch (error) {
    return next(error);
  }
};

const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .sort({ date: -1, createdAt: -1 })
      .populate('doctorId', 'name specialization');

    return res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    return next(error);
  }
};

const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    if (appointment.patientId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: you can only cancel your own appointment',
      });
    }

    if (appointment.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only booked appointments can be cancelled',
      });
    }

    appointment.status = 'cancelled';
    await appointment.save();
    await appointment.populate('doctorId', 'name specialization');

    return res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    return next(error);
  }
};

const updateAppointmentStatus = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    const currentIndex = DOCTOR_STATUS_FLOW.indexOf(appointment.status);
    if (currentIndex === -1 || currentIndex === DOCTOR_STATUS_FLOW.length - 1) {
      return res.status(400).json({
        success: false,
        message: `Cannot advance appointment from status '${appointment.status}'`,
      });
    }

    const nextStatus = DOCTOR_STATUS_FLOW[currentIndex + 1];
    if (req.body && req.body.status !== undefined && req.body.status !== nextStatus) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from '${appointment.status}' to '${req.body.status}'. Next valid status is '${nextStatus}'.`,
      });
    }

    appointment.status = nextStatus;
    await appointment.save();

    return res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  updateAppointmentStatus,
};
