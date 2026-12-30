import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Login from "./components/auth/Login";
import OAuthCallback from "./components/auth/OAuthCallback";
import ForgotPassword from "./components/auth/ForgotPassword";
import ResetPassword from "./components/auth/ResetPassword";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { websiteRouteElements } from "./website/websiteRoutes.jsx";
import WebsiteNotFoundPage from "./website/pages/WebsiteNotFoundPage.jsx";

import AdminDashboard from "./components/Dashboard/admin/dashboard/AdminDashboard";
import AdminUsersPage from "./components/Dashboard/admin/users/AdminUsersPage";
import AdminAnalyticsPage from "./components/Dashboard/admin/analytics/AdminAnalyticsPage";

import LumosListPage from "./components/Dashboard/lumos/LumosListPage";
import RescheduleAppointmentPage from "./components/Dashboard/Client/RescheduleAppointmentPage";
import CancelAppointmentPage from "./components/Dashboard/Client/CancelAppointmentPage";

import LumosDashboardContent from "./components/Dashboard/lumos/LumosDashboardContent";
import LumosProfileEdit from "./components/Dashboard/lumos/LumosProfileEdit";
import LumosAppointmentContent from "./components/Dashboard/lumos/LumosAppointmentContent";
import LumosProfileWrapper from "./components/Dashboard/lumos/LumosProfileWrapper";

import AdminLumosListPage from "./components/Dashboard/admin/appointments/AdminLumosListPage";
import AdminLumosAppointmentsListPage from "./components/Dashboard/admin/appointments/AdminLumosAppointmentsListPage";
import AdminLumosCalendar from "./components/Dashboard/admin/appointments/AdminLumosCalendar";
import LumosAppointmentPage from "./components/Dashboard/lumos/LumosAppointmentPage";
import ManagePatientsPage from "./components/Dashboard/admin/ManagePatientsPage";
import InstallPWAPrompt from "./components/InstallPWAPrompt";
import IOSInstallPrompt from "./components/IOSInstallPrompt";
import {
  LegacyLumosAppointmentsRedirect,
  LegacyLumosBookRedirect,
  LegacyLumosDashboardRedirect,
  LegacyLumosDetailRedirect,
  LegacyLumosProfileEditRedirect,
} from "./lib/resourcePersonRoutes";
import {
  CLIENT_APPOINTMENTS_PATH,
  CLIENT_DASHBOARD_PATH,
  CLIENT_DASHBOARD_CONTENT_PATH,
  CLIENT_PROFILE_PATH,
  CLIENT_RESCHEDULE_PATH,
  CLIENT_CANCEL_PATH,
  LEGACY_CLIENT_ROUTE_REDIRECTS,
  RESOURCE_PERSONS_PATH,
  BOOK_MEETING_PATH,
} from "./lib/clientRoutes";

const SCHEDULER_PREFIXES = [
  "/login",
  "/auth",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/admin",
  "/client",
  "/resourceperson",
  "/doctor",
  "/patient",
  "/book",
];

function SchedulerPrompts() {
  const { pathname } = useLocation();
  const isScheduler = SCHEDULER_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  if (!isScheduler) return null;
  return (
    <>
      <InstallPWAPrompt />
      <IOSInstallPrompt />
    </>
  );
}

function App() {
  return (
    <>
      <Routes>
        {websiteRouteElements}

        <Route path="/login" element={<Login />} />
        <Route path="/auth/callback" element={<OAuthCallback />} />
        <Route path="/register" element={<Navigate to={RESOURCE_PERSONS_PATH} replace />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminUsersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/manage-patients"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <ManagePatientsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/appointments"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLumosListPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/appointments/doctor/:doctorId"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLumosAppointmentsListPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/doctor-calendar/:doctorId"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLumosCalendar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminAnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/doctor/:id/reschedule"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <LumosAppointmentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path={CLIENT_DASHBOARD_PATH}
          element={<Navigate to={RESOURCE_PERSONS_PATH} replace />}
        />
        <Route path={RESOURCE_PERSONS_PATH} element={<LumosListPage />} />
        <Route path={BOOK_MEETING_PATH} element={<LumosListPage />} />
        <Route
          path={CLIENT_DASHBOARD_CONTENT_PATH}
          element={<Navigate to={RESOURCE_PERSONS_PATH} replace />}
        />
        <Route
          path={CLIENT_PROFILE_PATH}
          element={<Navigate to={RESOURCE_PERSONS_PATH} replace />}
        />
        <Route
          path={CLIENT_APPOINTMENTS_PATH}
          element={<Navigate to={CLIENT_RESCHEDULE_PATH} replace />}
        />
        <Route path={CLIENT_RESCHEDULE_PATH} element={<RescheduleAppointmentPage />} />
        <Route path={CLIENT_CANCEL_PATH} element={<CancelAppointmentPage />} />

        {LEGACY_CLIENT_ROUTE_REDIRECTS.map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}

        <Route
          path="/resourceperson/dashboard"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <LumosDashboardContent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resourceperson/appointments"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <LumosAppointmentContent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resourceperson/profile/edit"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <LumosProfileEdit />
            </ProtectedRoute>
          }
        />

        <Route path="/resourceperson/detail/:id" element={<LegacyLumosDetailRedirect />} />
        <Route path="/resourceperson/:id" element={<LumosProfileWrapper />} />

        <Route path="/doctor/dashboard" element={<LegacyLumosDashboardRedirect />} />
        <Route path="/doctor/appointments" element={<LegacyLumosAppointmentsRedirect />} />
        <Route path="/doctor/profile/edit" element={<LegacyLumosProfileEditRedirect />} />
        <Route path="/doctor/detail/:id" element={<LegacyLumosDetailRedirect />} />
        <Route path="/doctor/:id" element={<LegacyLumosBookRedirect />} />

        <Route path="*" element={<WebsiteNotFoundPage />} />
      </Routes>

      <SchedulerPrompts />
    </>
  );
}

export default App;
