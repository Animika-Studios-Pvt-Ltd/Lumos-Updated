/** User-facing labels — Lumos appointment scheduler (not hospital booking). */

export const APP_NAME = "LUMOS Appointments";
export const APP_TAGLINE = "Schedule and manage appointments with Lumos.";
export const MEETING_CALENDAR_NAME = "Meeting Appointment";
export const MEETING_NOTES = "Meeting notes";
export const MEETING_AGENDA = "Meeting agenda";
export const MEETING_SUMMARY = "Meeting summary";

export const RESOURCE_PERSON = "Resource Person";
export const RESOURCE_PERSONS = "Resource persons";
/** Client dashboard carousel above appointments */
export const TEAM_CAROUSEL_TITLE = "Lumos team";
export const POSITION = "Position";
export const CLIENT = "Client";
export const CLIENTS = "Clients";
export const CLIENT_DASHBOARD = "Client dashboard";
export const MY_CLIENT_DASHBOARD = "My client dashboard";

export const SUPPORT_EMAIL = "india.lumos@gmail.com";
export const SUPPORT_PHONE = "+91-9980806803";
export const SUPPORT_PHONE_TEL = "tel:+919980806803";

export function resourcePersonTitle(name) {
  if (!name) return "";
  return String(name).replace(/^Dr\.?\s+/i, "").trim();
}
