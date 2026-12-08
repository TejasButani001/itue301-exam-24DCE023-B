const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', (payload) => {
  try {
    const { appointmentNo, doctorName, date, timeSlot } = payload || {};
    console.log(
      `[REMINDER] start ${new Date().toISOString()} | appointmentNo=${appointmentNo} doctor=${doctorName} date=${date} slot=${timeSlot}`
    );

    setTimeout(() => {
      try {
        console.log(
          `[REMINDER] done ${new Date().toISOString()} | SMS reminder sent for ${appointmentNo} (${doctorName}, ${date} ${timeSlot})`
        );
      } catch (innerError) {
        console.error('[REMINDER] error during reminder completion:', innerError.message);
      }
    }, 2000);
  } catch (error) {
    console.error('[REMINDER] error in listener:', error.message);
  }
});
