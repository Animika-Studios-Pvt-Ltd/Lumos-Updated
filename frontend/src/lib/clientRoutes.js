/** Client dashboard URLs (user role in API remains `patient`). */
export const CLIENT_DASHBOARD_PATH = "/client/dashboard";
export const CLIENT_PROFILE_PATH = "/client/profile";
export const CLIENT_APPOINTMENTS_PATH = "/client/appointments";
export const CLIENT_RESCHEDULE_PATH = "/client/reschedule";
export const CLIENT_CANCEL_PATH = "/client/cancel";
export const CLIENT_DASHBOARD_CONTENT_PATH = "/client/dashboard-content";

/** Public resource persons list. */
export const RESOURCE_PERSONS_PATH = "/client/resourcePersonpage";
export const BOOK_MEETING_PATH = "/book";

export function isClientAreaRoute(pathname) {
  if (!pathname) return false;
  const path = String(pathname).replace(/\/$/, "") || "/";
  return (
    path === CLIENT_DASHBOARD_PATH ||
    path === CLIENT_PROFILE_PATH ||
    path === CLIENT_DASHBOARD_CONTENT_PATH ||
    path === RESOURCE_PERSONS_PATH ||
    path === BOOK_MEETING_PATH ||
    path.startsWith(CLIENT_APPOINTMENTS_PATH) ||
    path.startsWith(CLIENT_RESCHEDULE_PATH) ||
    path.startsWith(CLIENT_CANCEL_PATH)
  );
}

/** Legacy `/patient/*` client URLs → redirect targets */
export const LEGACY_CLIENT_ROUTE_REDIRECTS = [
  ["/patient/dashboard", RESOURCE_PERSONS_PATH],
  ["/patient/profile", RESOURCE_PERSONS_PATH],
  ["/patient/appointments", CLIENT_RESCHEDULE_PATH],
  ["/patient/PatientDashboardContent", RESOURCE_PERSONS_PATH],
  ["/patient/DoctorListPage", RESOURCE_PERSONS_PATH],
  ["/patient/LumosListPage", RESOURCE_PERSONS_PATH],
];
