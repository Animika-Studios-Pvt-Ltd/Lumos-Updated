const jwt = require('jsonwebtoken');

const GUEST_TOKEN_TTL = '30d';
const PURPOSE_RESCHEDULE = 'appointment-reschedule';
const PURPOSE_CANCEL = 'appointment-cancel';

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

/** Compare phones loosely (last 10 digits). */
function normalizePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length <= 10) return digits;
  return digits.slice(-10);
}

function phonesMatch(stored, provided) {
  const a = normalizePhone(stored);
  const b = normalizePhone(provided);
  if (!a || !b) return false;
  return a === b;
}

function signAppointmentGuestToken({ appointmentId, email, purpose }) {
  return jwt.sign(
    {
      purpose,
      appointmentId: String(appointmentId),
      email: normalizeEmail(email),
    },
    process.env.JWT_SECRET,
    { expiresIn: GUEST_TOKEN_TTL }
  );
}

function verifyAppointmentGuestToken(token, expectedPurpose) {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  if (decoded.purpose !== expectedPurpose) {
    throw new Error('Invalid appointment link');
  }
  return decoded;
}

function signRescheduleAccessToken({ appointmentId, email }) {
  return signAppointmentGuestToken({
    appointmentId,
    email,
    purpose: PURPOSE_RESCHEDULE,
  });
}

function signCancelAccessToken({ appointmentId, email }) {
  return signAppointmentGuestToken({
    appointmentId,
    email,
    purpose: PURPOSE_CANCEL,
  });
}

function issueGuestAppointmentTokens(appointmentId, email) {
  const payload = { appointmentId, email };
  return {
    rescheduleToken: signRescheduleAccessToken(payload),
    cancelToken: signCancelAccessToken(payload),
  };
}

function verifyRescheduleAccessToken(token) {
  return verifyAppointmentGuestToken(token, PURPOSE_RESCHEDULE);
}

function verifyCancelAccessToken(token) {
  return verifyAppointmentGuestToken(token, PURPOSE_CANCEL);
}

function frontendBase() {
  return (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
}

function buildReschedulePageUrl(appointmentId, token) {
  const q = new URLSearchParams({
    appointmentId: String(appointmentId),
    token: String(token),
  });
  return `${frontendBase()}/client/reschedule?${q.toString()}`;
}

function buildCancelPageUrl(appointmentId, token) {
  const q = new URLSearchParams({
    appointmentId: String(appointmentId),
    token: String(token),
  });
  return `${frontendBase()}/client/cancel?${q.toString()}`;
}

module.exports = {
  normalizeEmail,
  normalizePhone,
  phonesMatch,
  signAppointmentGuestToken,
  verifyAppointmentGuestToken,
  signRescheduleAccessToken,
  signCancelAccessToken,
  issueGuestAppointmentTokens,
  verifyRescheduleAccessToken,
  verifyCancelAccessToken,
  buildReschedulePageUrl,
  buildCancelPageUrl,
  PURPOSE_RESCHEDULE,
  PURPOSE_CANCEL,
  RESCHEDULE_TOKEN_PURPOSE: PURPOSE_RESCHEDULE,
};
