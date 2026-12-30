/** User-facing labels — Lumos meeting scheduler (not medical/hospital). */

const MEETING_CALENDAR_NAME = 'Meeting Appointment';

/** Legacy Google Calendar names still matched when syncing. */
const LEGACY_CALENDAR_NAMES = [
  MEETING_CALENDAR_NAME,
  'LUMOS Appointments',
  'Medical Appointments',
];

module.exports = {
  MEETING_CALENDAR_NAME,
  LEGACY_CALENDAR_NAMES,
  APP_NAME: process.env.APP_NAME || 'LUMOS Appointments',
};
