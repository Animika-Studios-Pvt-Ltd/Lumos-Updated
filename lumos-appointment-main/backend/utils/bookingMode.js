const BOOKING_MODES = ["In Person", "Video Call"];

function normalizeBookingMode(mode) {
  const value = String(mode || "").trim();
  if (!value) return "";
  if (value === "offline") return "In Person";
  if (value === "online") return "Video Call";
  if (BOOKING_MODES.includes(value)) return value;
  return "";
}

function isVideoCallMode(mode) {
  const normalized = normalizeBookingMode(mode);
  return normalized === "Video Call";
}

function shouldIncludeMeetLinkInEmail(appointment) {
  return isVideoCallMode(appointment?.mode);
}

module.exports = {
  BOOKING_MODES,
  normalizeBookingMode,
  isVideoCallMode,
  shouldIncludeMeetLinkInEmail,
};
