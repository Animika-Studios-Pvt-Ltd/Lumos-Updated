function isDoctorCalendarConnected(doctor) {
  const gc = doctor?.googleCalendar;
  const mc = doctor?.microsoftCalendar;
  const googleConnected = !!(gc && gc.accessToken && gc.refreshToken);
  const microsoftConnected = !!(mc && mc.accessToken && mc.refreshToken);
  return googleConnected || microsoftConnected;
}

module.exports = { isDoctorCalendarConnected };
