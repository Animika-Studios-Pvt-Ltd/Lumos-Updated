/**
 * Timezone constants for IST
 */
const IST_OFFSET_MINUTES = 5 * 60 + 30; // +05:30
const IST_OFFSET_MS = IST_OFFSET_MINUTES * 60 * 1000;

/** Minimum time before slot start that a client can book (1 hour). */
const BOOKING_MIN_ADVANCE_MS = 60 * 60 * 1000;

const getEarliestBookableInstant = () =>
  new Date(Date.now() + BOOKING_MIN_ADVANCE_MS);

/** True when slot start is at least 1 hour from now. */
const isSlotStartBookableByTime = (slotStartIso) => {
  const slotStart = new Date(slotStartIso);
  if (Number.isNaN(slotStart.getTime())) return false;
  return slotStart >= getEarliestBookableInstant();
};

/**
 * Convert UTC instant to IST wall-clock parts
 */
const toIstParts = (dateUtc) => {
  const ist = new Date(dateUtc.getTime() + IST_OFFSET_MS);
  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth() + 1, // 1-12
    day: ist.getUTCDate(),
    hour: ist.getUTCHours(),
    minute: ist.getUTCMinutes(),
    weekday: ist.getUTCDay() // 0=Sunday, 6=Saturday
  };
};

/**
 * Check if a given time slot falls within doctor's available time ranges
 * Takes availabilityMode into account
 */
const isTimeSlotAvailable = (slotStart, slotEnd, dailyTimeRanges, availabilityMode = 'default') => {
  if (!dailyTimeRanges || dailyTimeRanges.length === 0) {
    return true; // If no ranges set, allow all times
  }

  const startParts = toIstParts(new Date(slotStart));
  const endParts = toIstParts(new Date(slotEnd));
  
  const slotStartMinutes = startParts.hour * 60 + startParts.minute;
  const slotEndMinutes = endParts.hour * 60 + endParts.minute;
  const weekday = startParts.weekday;

  // Filter ranges based on mode
  let applicableRanges;
  if (availabilityMode === 'custom') {
    // Custom mode: only use ranges matching the weekday
    applicableRanges = dailyTimeRanges.filter(range => range.day === weekday);
  } else {
    // Default mode: use all ranges (ignore day field)
    applicableRanges = dailyTimeRanges.filter(range => !range.hasOwnProperty('day') || range.day === undefined || range.day === null);
  }

  if (applicableRanges.length === 0) {
    return false; // No applicable ranges for this day
  }

  // Check if slot falls within any of the applicable time ranges
  return applicableRanges.some(range => {
    const [startHour, startMin] = range.start.split(':').map(Number);
    const [endHour, endMin] = range.end.split(':').map(Number);
    const rangeStartMinutes = startHour * 60 + startMin;
    const rangeEndMinutes = endHour * 60 + endMin;
    
    return slotStartMinutes >= rangeStartMinutes && slotEndMinutes <= rangeEndMinutes;
  });
};

/**
 * Check if a date falls within doctor's availability range (IST)
 */
const isDateInRange = (date, availabilityRange) => {
  if (!availabilityRange || !availabilityRange.startDate) {
    return true; // If no range set, allow all dates
  }

  const checkParts = toIstParts(new Date(date));
  const checkCode = checkParts.year * 10000 + checkParts.month * 100 + checkParts.day;

  // Check start date
  if (availabilityRange.startDate) {
    let startCode;
    if (availabilityRange.startDate instanceof Date) {
      const startParts = toIstParts(availabilityRange.startDate);
      startCode = startParts.year * 10000 + startParts.month * 100 + startParts.day;
    } else if (typeof availabilityRange.startDate === 'string') {
      const [y, m, d] = availabilityRange.startDate.split('-').map(Number);
      if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
        startCode = y * 10000 + m * 100 + d;
      }
    }
    if (startCode && checkCode < startCode) {
      return false;
    }
  }

  // Check end date if exists
  if (availabilityRange.endDate) {
    let endCode;
    if (availabilityRange.endDate instanceof Date) {
      const endParts = toIstParts(availabilityRange.endDate);
      endCode = endParts.year * 10000 + endParts.month * 100 + endParts.day;
    } else if (typeof availabilityRange.endDate === 'string') {
      const [y, m, d] = availabilityRange.endDate.split('-').map(Number);
      if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
        endCode = y * 10000 + m * 100 + d;
      }
    }
    if (endCode && checkCode > endCode) {
      return false;
    }
  }

  return true;
};

/**
 * Check if a weekday is excluded (IST timezone)
 */
const isWeekdayExcluded = (date, excludedWeekdays) => {
  if (!excludedWeekdays || excludedWeekdays.length === 0) {
    return false;
  }

  const parts = toIstParts(new Date(date));
  return excludedWeekdays.includes(parts.weekday);
};

/**
 * Main validation function
 */
const validateAppointmentAvailability = (doctor, slotStartIso, slotEndIso) => {
  const { availabilityRange, dailyTimeRanges, availabilityMode = 'default' } = doctor;

  if (!isSlotStartBookableByTime(slotStartIso)) {
    return {
      available: false,
      reason: 'Appointments must be booked at least 1 hour in advance',
    };
  }

  // Check if date is within availability range
  if (!isDateInRange(slotStartIso, availabilityRange)) {
    return {
      available: false,
      reason: 'Selected date is outside doctor\'s availability period'
    };
  }

  // Check if weekday is excluded
  if (isWeekdayExcluded(slotStartIso, availabilityRange?.excludedWeekdays)) {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const parts = toIstParts(new Date(slotStartIso));
    const dayName = dayNames[parts.weekday];
    return {
      available: false,
      reason: `Doctor is not available on ${dayName}s`
    };
  }

  // Check if time slot falls within daily time ranges (respecting availabilityMode)
  if (!isTimeSlotAvailable(slotStartIso, slotEndIso, dailyTimeRanges, availabilityMode)) {
    return {
      available: false,
      reason: 'Selected time is outside doctor\'s working hours'
    };
  }

  return {
    available: true,
    reason: null
  };
};

module.exports = {
  BOOKING_MIN_ADVANCE_MS,
  getEarliestBookableInstant,
  isSlotStartBookableByTime,
  validateAppointmentAvailability,
  isTimeSlotAvailable,
  isDateInRange,
  isWeekdayExcluded
};
