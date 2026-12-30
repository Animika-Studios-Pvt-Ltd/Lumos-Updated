import { Navigate, useParams } from "react-router-dom";

/** Resource person (doctor role) — URL paths (not API). */
export const RESOURCE_PERSON_ROUTES = {
  dashboard: "/resourceperson/dashboard",
  appointments: "/resourceperson/appointments",
  profileEdit: "/resourceperson/profile/edit",
  book: (id) => `/resourceperson/${id}`,
};

export const RESOURCE_PERSON_RESERVED_SEGMENTS = new Set([
  "dashboard",
  "appointments",
  "profile",
  "detail",
]);

export function LegacyLumosDashboardRedirect() {
  return <Navigate to={RESOURCE_PERSON_ROUTES.dashboard} replace />;
}

export function LegacyLumosAppointmentsRedirect() {
  return <Navigate to={RESOURCE_PERSON_ROUTES.appointments} replace />;
}

export function LegacyLumosProfileEditRedirect() {
  return <Navigate to={RESOURCE_PERSON_ROUTES.profileEdit} replace />;
}

export function LegacyLumosDetailRedirect() {
  const { id } = useParams();
  return <Navigate to={RESOURCE_PERSON_ROUTES.book(id)} replace />;
}

export function LegacyLumosBookRedirect() {
  const { id } = useParams();
  return <Navigate to={RESOURCE_PERSON_ROUTES.book(id)} replace />;
}
