const Appointment = require('../modal/Appointment');
const Doctor = require('../modal/Doctor');
const Patient = require('../modal/Patient');
const notificationService = require('./notificationService');

async function checkAndSendReminders() {
  try {
    // 1. Check for 1-day reminders (23 to 25 hours from now)
    const start1Day = new Date(Date.now() + 23 * 60 * 60 * 1000);
    const end1Day = new Date(Date.now() + 25 * 60 * 60 * 1000);

    const appointments1Day = await Appointment.find({
      status: { $in: ["Scheduled", "Rescheduled", "Reassigned"] },
      slotStartIso: { $gte: start1Day, $lte: end1Day },
      reminder1DaySent: { $ne: true }
    });

    if (appointments1Day.length > 0) {
      console.log(`⏰ Found ${appointments1Day.length} appointments requiring 1-day reminders.`);
    }

    for (const appt of appointments1Day) {
      try {
        const doctor = await Doctor.findById(appt.doctorId);
        const patient = await Patient.findById(appt.patientId);

        console.log(`⏰ Sending 1-day reminder email for appointment ${appt._id}...`);
        await notificationService.sendAppointmentReminderEmail({
          appointment: appt,
          doctor,
          patient,
          reminderType: '1day'
        });

        appt.reminder1DaySent = true;
        await appt.save();
        console.log(`⏰ 1-day reminder sent flag updated for appointment ${appt._id}`);
      } catch (apptErr) {
        console.error(`❌ Error sending 1-day reminder for appt ${appt._id}:`, apptErr);
      }
    }

    // 2. Check for 1-hour reminders (50 to 70 minutes from now)
    const start1Hour = new Date(Date.now() + 50 * 60 * 1000);
    const end1Hour = new Date(Date.now() + 70 * 60 * 1000);

    const appointments1Hour = await Appointment.find({
      status: { $in: ["Scheduled", "Rescheduled", "Reassigned"] },
      slotStartIso: { $gte: start1Hour, $lte: end1Hour },
      reminder1HourSent: { $ne: true }
    });

    if (appointments1Hour.length > 0) {
      console.log(`⏰ Found ${appointments1Hour.length} appointments requiring 1-hour reminders.`);
    }

    for (const appt of appointments1Hour) {
      try {
        const doctor = await Doctor.findById(appt.doctorId);
        const patient = await Patient.findById(appt.patientId);

        console.log(`⏰ Sending 1-hour reminder email for appointment ${appt._id}...`);
        await notificationService.sendAppointmentReminderEmail({
          appointment: appt,
          doctor,
          patient,
          reminderType: '1hour'
        });

        appt.reminder1HourSent = true;
        appt.reminderEmailSent = true;
        await appt.save();
        console.log(`⏰ 1-hour reminder sent flag updated for appointment ${appt._id}`);
      } catch (apptErr) {
        console.error(`❌ Error sending 1-hour reminder for appt ${appt._id}:`, apptErr);
      }
    }
  } catch (err) {
    console.error("❌ Error running reminder check:", err);
  }
}

function startReminderScheduler() {
  console.log("⏰ Starting background appointment reminder scheduler (5-minute interval)...");
  // Run once immediately on start
  checkAndSendReminders();
  
  // Run every 5 minutes
  setInterval(checkAndSendReminders, 5 * 60 * 1000);
}

module.exports = {
  startReminderScheduler,
  checkAndSendReminders
};
