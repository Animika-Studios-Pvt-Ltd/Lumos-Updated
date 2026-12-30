const Doctor = require('../modal/Doctor');
const Appointment = require('../modal/Appointment');

/**
 * Normalize and persist resource person availability (shared by doctor + super admin).
 */
async function saveDoctorAvailability(doctorId, body) {
  const {
    availabilityMode,
    dailyTimeRanges,
    availabilityRange,
    excludedWeekdays,
    appointmentDuration,
    customDailySchedule,
  } = body || {};

  if (!['default', 'custom'].includes(availabilityMode)) {
    return {
      ok: false,
      statusCode: 400,
      message: "availabilityMode must be 'default' or 'custom'",
    };
  }

  if (
    appointmentDuration &&
    ![15, 30, 45, 60].includes(Number(appointmentDuration))
  ) {
    return {
      ok: false,
      statusCode: 400,
      message: 'appointmentDuration must be one of 15, 30, 45, 60',
    };
  }

  let normalizedRanges = [];
  let customScheduleToSave = undefined;

  const incomingAvailRange = availabilityRange || {};
  const incomingExcluded = Array.isArray(incomingAvailRange.excludedWeekdays)
    ? incomingAvailRange.excludedWeekdays.map((v) => Number(v))
    : Array.isArray(excludedWeekdays)
      ? excludedWeekdays.map(Number)
      : [];

  if (availabilityMode === 'default') {
    normalizedRanges = Array.isArray(dailyTimeRanges)
      ? dailyTimeRanges
          .filter((r) => r && r.start && r.end)
          .map((r) => ({ start: r.start, end: r.end }))
      : [];

    const baseRanges =
      normalizedRanges.length > 0 ? normalizedRanges : [{ start: '10:00', end: '17:00' }];

    customScheduleToSave = {};
    for (let day = 0; day <= 6; day++) {
      if (incomingExcluded.includes(day)) {
        customScheduleToSave[day] = [];
      } else {
        customScheduleToSave[day] = baseRanges.map((r) => ({ ...r }));
      }
    }
  } else if (availabilityMode === 'custom') {
    if (Array.isArray(dailyTimeRanges) && dailyTimeRanges.length > 0) {
      normalizedRanges = dailyTimeRanges
        .filter(
          (r) =>
            r &&
            typeof r.day === 'number' &&
            r.day >= 0 &&
            r.day <= 6 &&
            r.start &&
            r.end
        )
        .map((r) => ({
          day: Number(r.day),
          start: r.start,
          end: r.end,
        }));

      customScheduleToSave = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
      for (const r of normalizedRanges) {
        if (!customScheduleToSave[r.day]) customScheduleToSave[r.day] = [];
        customScheduleToSave[r.day].push({ start: r.start, end: r.end });
      }
    } else if (customDailySchedule && typeof customDailySchedule === 'object') {
      normalizedRanges = [];
      customScheduleToSave = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
      for (const [dayKey, ranges] of Object.entries(customDailySchedule)) {
        const dayIndex = Number(dayKey);
        if (!Array.isArray(ranges)) continue;
        for (const r of ranges) {
          if (!r || !r.start || !r.end) continue;
          normalizedRanges.push({ day: dayIndex, start: r.start, end: r.end });
          if (!customScheduleToSave[dayIndex]) customScheduleToSave[dayIndex] = [];
          customScheduleToSave[dayIndex].push({ start: r.start, end: r.end });
        }
      }
    }
  }

  for (const r of normalizedRanges) {
    if (!r.start || !r.end) {
      return {
        ok: false,
        statusCode: 400,
        message: 'Each time range must have start and end',
      };
    }
  }

  const updatedDoctor = await Doctor.findByIdAndUpdate(
    doctorId,
    {
      availabilityMode,
      dailyTimeRanges: normalizedRanges,
      customDailySchedule: availabilityMode === 'custom' ? customScheduleToSave : undefined,
      availabilityRange: {
        startDate: incomingAvailRange.startDate || null,
        endDate: incomingAvailRange.endDate || null,
        excludedWeekdays: incomingExcluded,
      },
      excludedWeekdays: incomingExcluded,
      appointmentDuration,
    },
    { new: true, runValidators: true }
  )
    .select('-password')
    .lean();

  if (!updatedDoctor) {
    return {
      ok: false,
      statusCode: 404,
      message: 'Doctor not found',
    };
  }

  const now = new Date();
  const upcomingCount = await Appointment.countDocuments({
    doctorId: updatedDoctor._id,
    status: { $in: ['Scheduled', 'In Progress', 'Rescheduled', 'Reassigned'] },
    slotEndIso: { $gt: now },
  });

  return {
    ok: true,
    data: {
      doctor: updatedDoctor,
      preview: { upcomingAppointments: upcomingCount },
    },
  };
}

module.exports = { saveDoctorAvailability };
