import { Navigate, useParams } from "react-router-dom";
import LumosAppointmentPage from "./LumosAppointmentPage";
import {
  RESOURCE_PERSON_RESERVED_SEGMENTS,
  RESOURCE_PERSON_ROUTES,
} from "@/lib/resourcePersonRoutes";

const RESERVED_ROUTE_REDIRECTS = {
  dashboard: RESOURCE_PERSON_ROUTES.dashboard,
  appointments: RESOURCE_PERSON_ROUTES.appointments,
  profile: RESOURCE_PERSON_ROUTES.profileEdit,
};

/** Public booking page at /resourceperson/:id — reserved paths redirect to dashboard routes. */
export default function LumosProfileWrapper() {
  const { id } = useParams();

  if (RESOURCE_PERSON_RESERVED_SEGMENTS.has(id)) {
    const target =
      RESERVED_ROUTE_REDIRECTS[id] || RESOURCE_PERSON_ROUTES.dashboard;
    return <Navigate to={target} replace />;
  }

  return <LumosAppointmentPage />;
}
