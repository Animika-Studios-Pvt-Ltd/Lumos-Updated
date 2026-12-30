export function formatAppointmentCelebrationDate(dateOrIso) {
  if (!dateOrIso) return "—";
  const d =
    typeof dateOrIso === "string" && dateOrIso.includes("T")
      ? new Date(dateOrIso)
      : dateOrIso instanceof Date
        ? dateOrIso
        : new Date(dateOrIso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatAppointmentCelebrationTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function getAppointmentLocationLabel(mode) {
  const m = String(mode || "").toLowerCase();
  if (m === "video call" || m === "online") {
    return "Online (Google Meet / Teams)";
  }
  return "Lumos Spiritual Center";
}

export const APPOINTMENT_SUCCESS_COPY = {
  booked: {
    title: "Appointment Confirmed!",
    message:
      "Your appointment has been successfully booked. We look forward to seeing you.",
  },
  rescheduled: {
    title: "Appointment Rescheduled!",
    message:
      "Your appointment has been successfully updated. We look forward to seeing you.",
  },
};
