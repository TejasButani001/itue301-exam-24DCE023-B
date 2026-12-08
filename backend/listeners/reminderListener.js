const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', (payload) => {
  try {
    if (!payload || !payload.appointmentNo) {
      throw new Error('Missing appointmentNo in appointment-booked payload');
    }

    const { appointmentNo, doctorName, date, timeSlot } = payload;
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

appointmentEvents.on('error', (error) => {
  console.error('[REMINDER] emitter error:', error.message);
});
