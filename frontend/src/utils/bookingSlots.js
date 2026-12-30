/** Minimum time before slot start that a client can book (1 hour). */
export const BOOKING_MIN_ADVANCE_MS = 60 * 60 * 1000;

export function isSlotStartBookable(slotStartIso) {
  const slotStart = new Date(slotStartIso);
  if (Number.isNaN(slotStart.getTime())) return false;
  return slotStart.getTime() >= Date.now() + BOOKING_MIN_ADVANCE_MS;
}

/** Keep only slots that start at least 1 hour from now. */
export function filterSlotsByMinAdvance(slots) {
  if (!Array.isArray(slots)) return [];
  return slots.filter((s) => s?.start && isSlotStartBookable(s.start));
}

/** Slots the booking UI should render — available only, at least 1 hour ahead. */
export function getBookableAvailableSlots(slots) {
  if (!Array.isArray(slots)) return [];
  return slots.filter(
    (s) =>
      s?.start &&
      isSlotStartBookable(s.start) &&
      (s.status || "available") === "available"
  );
}

export function countBookableAvailableSlots(slots) {
  return getBookableAvailableSlots(slots).length;
}

/** All slots for display — expired/unavailable faded, only bookable ones clickable. */
export function getDisplaySlots(slots) {
  if (!Array.isArray(slots)) return [];
  return slots
    .filter((s) => s?.start)
    .map((s) => {
      const type = s.status || "available";
      const clickable =
        type === "available" && isSlotStartBookable(s.start);
      return {
        type,
        start: s.start,
        end: s.end,
        raw: s,
        clickable,
      };
    })
    .sort((a, b) => new Date(a.start) - new Date(b.start));
}

export function isSlotClickable(slot) {
  if (!slot?.start) return false;
  const type = slot.type || slot.status || "available";
  return type === "available" && isSlotStartBookable(slot.start);
}
