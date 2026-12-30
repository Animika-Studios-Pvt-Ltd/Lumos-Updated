const Patient = require('../modal/Patient');
const { normalizeEmail, normalizePhone } = require('./rescheduleAccess');

async function findOrCreateGuestPatient({ name, email, phone }) {
  const normalizedEmail = normalizeEmail(email);
  const trimmedName = String(name || '').trim();
  const trimmedPhone = String(phone || '').trim();

  if (!normalizedEmail || !trimmedName) {
    throw new Error('Name and email are required');
  }

  let patient = await Patient.findOne({ email: normalizedEmail });

  if (patient) {
    patient.name = trimmedName;
    if (trimmedPhone) patient.phone = trimmedPhone;
    patient.isVerified = true;
    patient.isActive = patient.isActive !== false;
    await patient.save();
    return patient;
  }

  patient = await Patient.create({
    name: trimmedName,
    email: normalizedEmail,
    phone: trimmedPhone,
    isVerified: true,
    isActive: true,
  });

  return patient;
}

function assertGuestPatientCanBook(patient) {
  const cancelCount = Number(patient.cancelCount || 0);
  const rescheduleCount = Number(patient.rescheduleCount || 0);
  const noShowCount = Number(patient.noShowCount || 0);
  const limits = { cancel: 3, reschedule: 3, noShow: 3 };

  if (patient.isBlocked) {
    return {
      allowed: false,
      message:
        'This email is locked for online booking. Please contact support at india.lumos@gmail.com or +91 91480 80000.',
    };
  }

  if (
    cancelCount >= limits.cancel ||
    rescheduleCount >= limits.reschedule ||
    noShowCount >= limits.noShow
  ) {
    return {
      allowed: false,
      message:
        'This email has reached the limit for online bookings due to past cancellations or reschedules. Please contact support.',
    };
  }

  return { allowed: true };
}

module.exports = {
  findOrCreateGuestPatient,
  assertGuestPatientCanBook,
  normalizePhone,
};
