// frontend/src/components/HomePage/Header.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { performLogout } from "../../utils/api";
import { parseStoredUser, USER_STORAGE_UPDATED } from "../../utils/authStorage";
import { getImageUrl, hasRealProfilePhoto } from "@/utils/imageUrl";
import LumosSiteNavbar from "./LumosSiteNavbar";
import "./HospitalHeader.css";
import { isHospitalSiteHeaderRoute } from "@/config/hospitalNavLinks";
import {
  getAccountMenuDashboardLabel,
  getAccountMenuDashboardPath,
  shouldShowAccountDashboardLink,
} from "@/utils/roleRedirect";
import { verifyAuthToken } from "../../utils/api";

import { RESOURCE_PERSONS_PATH } from "@/lib/clientRoutes";
import { normalizeRole } from "@/utils/roleRedirect";

const DOCTOR_LIST_PATH = RESOURCE_PERSONS_PATH;

function isStaffUser(user) {
  const role = normalizeRole(user);
  return (
    role.includes("admin") ||
    role.includes("superadmin") ||
    role === "doctor"
  );
}

function userInitials(name) {
  return (
    (name || "U")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U"
  );
}

function UserNavPill({ user, onLogout, inHospitalHeader = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  const dashboardRoute = getAccountMenuDashboardPath(user);
  const showDashboardLink = shouldShowAccountDashboardLink(
    user,
    location.pathname
  );
  const dashboardLabel = getAccountMenuDashboardLabel(user);
  const displayName = user?.name?.split(" ")[0] || user?.name || "User";
  const hasPhoto = hasRealProfilePhoto(user?.profileImage);
  const showPhoto = hasPhoto && !photoFailed;
  const photoUrl = getImageUrl(user?.profileImage, user?.name);
  const initials = userInitials(user?.name);

  useEffect(() => {
    setPhotoFailed(false);
  }, [user?.profileImage, photoUrl]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`hospital-user-nav relative shrink-0 ${inHospitalHeader ? "hospital-user-nav--site hospital-user-nav--lumos" : ""}`}
      ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`${displayName} account menu`}
        className="hospital-user-nav__trigger">
        <span
          className={`hospital-user-nav__avatar ${showPhoto ? "hospital-user-nav__avatar--photo" : "hospital-user-nav__avatar--initials"}`}>
          {showPhoto ? (
            <img
              key={photoUrl}
              src={photoUrl}
              alt=""
              className="hospital-user-nav__photo"
              onError={() => setPhotoFailed(true)}
            />
          ) : (
            <span className="hospital-user-nav__initials" aria-hidden>
              {initials}
            </span>
          )}
        </span>
        {!inHospitalHeader ? (
          <span className="hospital-user-nav__name">{displayName}</span>
        ) : null}
        <ChevronDown
          className={`hospital-user-nav__chevron ${open ? "hospital-user-nav__chevron--open" : ""}`}
        />
      </button>
      {open && (
        <div
          role="menu"
          className="hospital-user-nav__menu absolute right-0 top-[calc(100%+8px)] z-50 min-w-[200px] rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg">
          {showDashboardLink && (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  navigate(dashboardRoute);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-[#134e97] hover:bg-[#06adc6]/8">
                <LayoutDashboard className="h-4 w-4" />
                {dashboardLabel}
              </button>
              <div className="my-1 border-t border-slate-100" />
            </>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userRevision, setUserRevision] = useState(0);
  const showHospitalHeader = isHospitalSiteHeaderRoute(location.pathname);

  useEffect(() => {
    const bump = () => setUserRevision((n) => n + 1);
    window.addEventListener(USER_STORAGE_UPDATED, bump);
    return () => window.removeEventListener(USER_STORAGE_UPDATED, bump);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    let cancelled = false;
    verifyAuthToken()
      .then((result) => {
        if (!cancelled && result?.success) setUserRevision((n) => n + 1);
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, [location.pathname]);

  const user = useMemo(
    () => parseStoredUser(),
    [location.pathname, location.key, userRevision]
  );

  const isHomePage = location.pathname === "/";

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    });
    if (result.isConfirmed) await performLogout();
  };

  const profileSlot =
    user && isStaffUser(user) ? (
      <UserNavPill user={user} onLogout={handleLogout} inHospitalHeader />
    ) : null;

  const defaultProfileSlot =
    user && isStaffUser(user) ? (
      <UserNavPill user={user} onLogout={handleLogout} />
    ) : null;

  return (
    <div className="w-full sticky top-0 z-[1000] bg-white">
      <LumosSiteNavbar profileSlot={profileSlot || defaultProfileSlot} />
    </div>
  );
};

export default Header;
