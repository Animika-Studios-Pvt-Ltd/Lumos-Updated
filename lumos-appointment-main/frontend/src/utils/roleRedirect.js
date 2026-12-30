import {
  CLIENT_APPOINTMENTS_PATH,
  CLIENT_DASHBOARD_PATH,
  CLIENT_DASHBOARD_CONTENT_PATH,
  CLIENT_PROFILE_PATH,
  isClientAreaRoute,
  RESOURCE_PERSONS_PATH,
} from "@/lib/clientRoutes";

/** Normalize role from API user payload (type, userType, role, roles[]). */
export function normalizeRole(userOrRole) {
  if (!userOrRole) return "";
  if (typeof userOrRole === "string") {
    return userOrRole.toLowerCase().replace(/[\s_]/g, "");
  }
  const u = userOrRole;
  const raw =
    u.type ??
    u.userType ??
    u.role ??
    (Array.isArray(u.roles) && u.roles.length > 0 ? u.roles[0] : null) ??
    "";
  return String(raw).toLowerCase().replace(/[\s_]/g, "");
}

/** Landing path after login or visiting `/` while authenticated. */
export function getDashboardPathForUser(userOrRole) {
  const role = normalizeRole(userOrRole);
  if (!role) return RESOURCE_PERSONS_PATH;
  if (role.includes("superadmin") || role === "admin") return "/admin/dashboard";
  if (role === "doctor") return "/resourceperson/dashboard";
  if (role === "patient") return RESOURCE_PERSONS_PATH;
  return RESOURCE_PERSONS_PATH;
}

/** Profile menu dashboard link for clients and resource persons. */
export function getAccountMenuDashboardPath(userOrRole) {
  const role = normalizeRole(userOrRole);
  if (!role) return RESOURCE_PERSONS_PATH;
  if (role.includes("superadmin") || role === "admin") return "/admin/dashboard";
  if (role === "doctor") return "/resourceperson/dashboard";
  if (role === "patient") return RESOURCE_PERSONS_PATH;
  return RESOURCE_PERSONS_PATH;
}

export function getAccountMenuDashboardLabel(userOrRole) {
  const role = normalizeRole(userOrRole);
  if (role === "patient") return "Client dashboard";
  if (role === "doctor") return "My Dashboard";
  return "Dashboard";
}

export function isPatientAccount(userOrRole) {
  return normalizeRole(userOrRole) === "patient";
}

/** Show profile-menu dashboard link (clients: hide on client dashboard). */
export function shouldShowAccountDashboardLink(userOrRole, pathname) {
  const role = normalizeRole(userOrRole);
  if (role === "patient") return false;

  const path = String(pathname || "").replace(/\/$/, "") || "/";
  const dashboardPath = getAccountMenuDashboardPath(userOrRole).replace(/\/$/, "");

  if (!role && isClientAreaRoute(path)) {
    return false;
  }

  return path !== dashboardPath;
}

export function isRoleAllowed(user, allowedRoles = []) {
  if (!allowedRoles.length) return true;
  const role = normalizeRole(user);
  if (!role) return false;
  const allowed = allowedRoles.map((r) =>
    String(r).toLowerCase().replace(/[\s_]/g, "")
  );
  if (allowed.includes(role)) return true;
  return false;
}

export {
  CLIENT_APPOINTMENTS_PATH,
  CLIENT_DASHBOARD_PATH,
  CLIENT_DASHBOARD_CONTENT_PATH,
  CLIENT_PROFILE_PATH,
  RESOURCE_PERSONS_PATH,
};
