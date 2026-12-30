export const PATIENT_ACTIVE_APPOINTMENT_STATUSES = new Set([
  "scheduled",
  "in progress",
  "rescheduled",
  "reassigned",
]);

export const PATIENT_RECENT_APPOINTMENT_STATUSES = new Set([
  "completed",
  "cancelled",
  "no show",
  "noshow",
  "missed",
  "expired",
]);

/** End of slot (or start/date fallback) in ms — used to hide expired upcoming rows. */
export function getPatientAppointmentEndMs(apt) {
  const endIso =
    apt?.slotEndIso ||
    apt?.original?.slotEndIso ||
    apt?.__orig?.slotEndIso ||
    apt?.original?.endTime ||
    apt?.__orig?.endTime ||
    apt?.original?.slot?.end ||
    apt?.__orig?.slot?.end ||
    null;

  if (endIso) {
    const endMs = new Date(endIso).getTime();
    if (!Number.isNaN(endMs)) return endMs;
  }

  const startIso =
    apt?.slotStartIso ||
    apt?.original?.slotStartIso ||
    apt?.__orig?.slotStartIso ||
    apt?.original?.startTime ||
    apt?.__orig?.startTime ||
    apt?.original?.slot?.start ||
    apt?.__orig?.slot?.start ||
    null;

  if (startIso) {
    const startMs = new Date(startIso).getTime();
    if (!Number.isNaN(startMs)) return startMs;
  }

  const dateObj = apt?.dateObj || apt?.rawDate || null;
  if (dateObj instanceof Date && !Number.isNaN(dateObj.getTime())) {
    return dateObj.getTime();
  }

  return null;
}

export function isPatientUpcomingAppointment(
  apt,
  nowMs,
  activeStatuses = PATIENT_ACTIVE_APPOINTMENT_STATUSES
) {
  const status = String(apt?.status || "").toLowerCase();
  if (!activeStatuses.has(status)) return false;

  const endMs = getPatientAppointmentEndMs(apt);
  if (endMs == null) return false;
  return nowMs < endMs;
}
