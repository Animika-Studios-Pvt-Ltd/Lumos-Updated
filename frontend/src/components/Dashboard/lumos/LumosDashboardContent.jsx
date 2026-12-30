// src/components/Dashboard/lumos/LumosDashboardContent.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { userAuthStore } from "@/store/authStore";
import { useLumosStore } from "@/store/lumosStore";
import { useAppointmentStore } from "@/store/appointmentStore";
import { useBlockedSlotStore } from "@/store/blockedSlotStore";
import BlockDateModal from "./BlockDateModal";
import PrescriptionModal from "./PrescriptionModal";
import AvailabilityModal from "./AvailabilityModal";
import GoogleCalendarConnect from "@/components/GoogleCalendarConnect";
import MicrosoftCalendarConnect from "@/components/MicrosoftCalendarConnect";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import { RESOURCE_PERSON_ROUTES } from "@/lib/resourcePersonRoutes";
import Footer from "@/components/HomePage/Footer";
import { performLogout } from "@/utils/api";

import {
  Ban,
  Calendar,
  CalendarCheck,
  ChevronRight,
  Clock,
  Activity,
  Settings,
  LogOut,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { formatAppointmentStatusLabel } from "@/lib/constant";
import { FiClock } from "react-icons/fi";

import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import { getImageUrl } from "@/utils/imageUrl";
import "./LumosDashboardContent.css";

const LUMOS_LOGO_URL = "/images/lumos-logo.png";

function formatShortDate(dateString) {
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

function CalendarInsightArt() {
  return (
    <div className="lumos-rp-dash-insight__art lumos-rp-dash-insight__art--calendar" aria-hidden>
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="78" cy="68" rx="16" ry="9" fill="#D6E6F8" />
        <ellipse cx="20" cy="72" rx="12" ry="7" fill="#FFE8D4" />
        <ellipse cx="50" cy="74" rx="20" ry="5" fill="#E8F0FA" opacity="0.6" />
        <g filter="url(#calShadow)">
          <rect x="26" y="18" width="48" height="44" rx="8" fill="#fff" stroke="#134E97" strokeWidth="1.75" />
          <path d="M26 26h48v8H26z" fill="#F28C33" />
          <rect x="26" y="18" width="48" height="10" rx="8" fill="#F28C33" />
          <circle cx="36" cy="15" r="2.5" fill="#134E97" />
          <circle cx="50" cy="15" r="2.5" fill="#134E97" />
          <circle cx="64" cy="15" r="2.5" fill="#134E97" />
          <path
            d="M42 44l5 5 11-13"
            stroke="#134E97"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <rect x="62" y="52" width="9" height="16" rx="2" fill="#7DD3A0" />
        <ellipse cx="66.5" cy="50" rx="7" ry="5" fill="#4ADE80" />
        <defs>
          <filter id="calShadow" x="20" y="12" width="60" height="56" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#134E97" floodOpacity="0.12" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

function PlanAheadTimelineArt() {
  return (
    <div className="lumos-rp-dash-insight__art lumos-rp-dash-insight__art--timeline" aria-hidden>
      <svg viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="36" cy="48" rx="28" ry="6" fill="#E8F0FA" opacity="0.5" />
        <path
          d="M6 40 C18 18 32 28 44 22 S62 14 58 10"
          stroke="#134E97"
          strokeWidth="2"
          strokeDasharray="4 5"
          strokeLinecap="round"
          opacity="0.45"
        />
        <circle cx="14" cy="34" r="3" fill="#134E97" opacity="0.2" />
        <circle cx="30" cy="26" r="2.5" fill="#F28C33" opacity="0.35" />
        <circle cx="46" cy="20" r="2.5" fill="#134E97" opacity="0.25" />
        <circle cx="58" cy="10" r="8" fill="#134E97" opacity="0.15" />
        <circle cx="58" cy="10" r="4" fill="#134E97" />
        <path
          d="M58 18v6c0 2.5-2 4.5-4.5 4.5h-1"
          stroke="#134E97"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="58" cy="10" r="2" fill="#fff" />
      </svg>
    </div>
  );
}

function InsightBanner({ variant, icon: Icon, title, count, unit, art }) {
  const modifier =
    variant === "today"
      ? "lumos-rp-dash-insight--today"
      : "lumos-rp-dash-insight--plan";

  return (
    <section className={`lumos-rp-dash-insight ${modifier}`} aria-label={title}>
      <div className="lumos-rp-dash-insight__glow" aria-hidden />
      <div className="lumos-rp-dash-insight__inner">
        <div className="lumos-rp-dash-insight__text">
          <div className="lumos-rp-dash-insight__heading-row">
            <div className="lumos-rp-dash-insight__icon-wrap">
              <Icon className="w-[0.9rem] h-[0.9rem]" strokeWidth={2.25} aria-hidden />
            </div>
            <p className="lumos-rp-dash-insight__title">{title}</p>
          </div>
          <p className="lumos-rp-dash-insight__desc">
            You have{" "}
            <strong className="lumos-rp-dash-insight__count">{count}</strong>{" "}
            {unit} scheduled{variant === "today" ? " for today" : ""}.
          </p>
        </div>
        {art}
      </div>
    </section>
  );
}

function formatScheduleTimeRange(start, end, isBlocked) {
  if (!start) return "Time not scheduled";
  if (isBlocked && end) {
    return `${formatTime(start)} — ${formatTime(end)}`;
  }
  if (end) return `${formatTime(start)} - ${formatTime(end)}`;
  return formatTime(start);
}

function getScheduleItemEndMs(item) {
  const endIso =
    item.slotEndIso ||
    item.end?.dateTime ||
    item.endDate ||
    item.slot?.end ||
    item.endTime;
  if (endIso) {
    const endMs = new Date(endIso).getTime();
    if (!Number.isNaN(endMs)) return endMs;
  }

  const startIso =
    item.slotStartIso ||
    item.start?.dateTime ||
    item.startDate ||
    item.slot?.start ||
    item.startTime;
  if (startIso) {
    const startMs = new Date(startIso).getTime();
    if (!Number.isNaN(startMs)) return startMs + 30 * 60 * 1000;
  }

  return null;
}

/** Hide today's schedule items once their slot end time has passed. */
function isScheduleItemStillVisible(item, nowMs) {
  const endMs = getScheduleItemEndMs(item);
  if (endMs == null) return true;
  return nowMs < endMs;
}

function resolveScheduleRowMeta(item, apptDetails = {}) {
  const isBlocked = !!item.isBlocked;
  const apptId = item._id || item.id || null;
  const backend = apptDetails[apptId] || {};
  const { patient: parsedPatient } = parsePatientAndSymptoms(item);
  const patientNameFinal =
    item?.patientId?.name ||
    item?.patientName ||
    backend?.patientName ||
    parsedPatient ||
    getPatientName(item) ||
    (isBlocked ? item.reason || item.summary || "Blocked" : "Client visit");
  const blockReason = item.reason || item.summary || "Consultation Blocked";
  const title = isBlocked ? blockReason : patientNameFinal;
  const statusText = isBlocked
    ? "Blocked"
    : formatAppointmentStatusLabel(item.status || "Scheduled");
  const start = item.slotStartIso || item.start?.dateTime;
  const end = item.slotEndIso || item.end?.dateTime;
  const timeLabel = formatScheduleTimeRange(start, end, isBlocked);

  return { isBlocked, title, statusText, timeLabel, start, end };
}

function TodayScheduleRow({ item, apptDetails }) {
  const { isBlocked, title, statusText, timeLabel, start } = resolveScheduleRowMeta(
    item,
    apptDetails
  );
  const dateLabel = start ? formatShortDate(start) : formatFullDate(new Date());
  const statusClass = isBlocked
    ? "lumos-rp-dash__list-badge lumos-rp-dash__list-badge--blocked"
    : "lumos-rp-dash__list-badge lumos-rp-dash__list-badge--scheduled";

  const RowTag = isBlocked ? "li" : Link;
  const rowProps = isBlocked
    ? { className: "lumos-rp-dash__list-item" }
    : {
        to: RESOURCE_PERSON_ROUTES.appointments,
        className: "lumos-rp-dash__list-item lumos-rp-dash__list-item--link",
      };

  return (
    <RowTag {...rowProps}>
      <div className="lumos-rp-dash__list-main">
        <p className="lumos-rp-dash__list-title" title={title}>
          {title}
        </p>
        {isBlocked ? (
          <p className="lumos-rp-dash__list-meta">Blocked time</p>
        ) : null}
        <p className="lumos-rp-dash__list-meta">
          {dateLabel}
          {timeLabel ? ` · ${timeLabel}` : ""}
        </p>
      </div>
      <span className={statusClass}>{statusText}</span>
    </RowTag>
  );
}

function UpcomingFeaturedCard({ item, apptDetails }) {
  const { isBlocked, title, statusText, start, end } = resolveScheduleRowMeta(
    item,
    apptDetails
  );
  const dateLabel = start ? formatShortDate(start) : "Date TBD";
  const timeOnly = start ? formatTime(start) : "Time TBD";
  const statusClass = isBlocked
    ? "lumos-rp-dash__status-badge lumos-rp-dash__status-badge--blocked"
    : "lumos-rp-dash__status-badge lumos-rp-dash__status-badge--scheduled-navy";

  if (isBlocked) {
    return (
      <div className="lumos-rp-dash__featured">
        <div className="lumos-rp-dash__item-logo-wrap">
          <Ban className="w-5 h-5 text-red-500" aria-hidden />
        </div>
        <div className="lumos-rp-dash__featured-main">
          <div className="lumos-rp-dash__featured-head">
            <p className="lumos-rp-dash__item-title">{title}</p>
            <span className={statusClass}>{statusText}</span>
          </div>
          <p className="lumos-rp-dash__featured-line">
            <Clock className="w-3.5 h-3.5" aria-hidden />
            {formatScheduleTimeRange(start, end, true)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Link to={RESOURCE_PERSON_ROUTES.appointments} className="lumos-rp-dash__featured">
      <div className="lumos-rp-dash__item-logo-wrap">
        <img src={LUMOS_LOGO_URL} alt="" className="lumos-rp-dash__item-logo" width={40} height={40} />
      </div>
      <div className="lumos-rp-dash__featured-main">
        <div className="lumos-rp-dash__featured-head">
          <p className="lumos-rp-dash__item-title" title={title}>
            {title}
          </p>
          <span className={statusClass}>{statusText}</span>
        </div>
        <div className="lumos-rp-dash__featured-meta">
          <p className="lumos-rp-dash__featured-line">
            <Calendar className="w-3.5 h-3.5" aria-hidden />
            {dateLabel}
          </p>
          <p className="lumos-rp-dash__featured-line">
            <Clock className="w-3.5 h-3.5" aria-hidden />
            {timeOnly}
          </p>
        </div>
      </div>
      <ChevronRight className="lumos-rp-dash__featured-chevron w-5 h-5" aria-hidden />
    </Link>
  );
}

// ✅ BACKEND constant — change if needed
const BACKEND = import.meta.env.VITE_API_URL;

const deriveStatusFromEvent = (event) => {
  if (!event) return null;
  if (event.description) {
    const match = event.description.match(/Status:\s*([^\n]+)/i);
    if (match && match[1]) return match[1].trim();
  }
  if (event.summary) {
    const match = event.summary.match(/\(([^)]+)\)\s*$/);
    if (match && match[1]) return match[1].trim();
  }
  if (event.status && event.status !== "confirmed") return event.status;
  return null;
};

function formatFullDate(d) {
  try {
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

function formatFullTime(d) {
  try {
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "—";
  }
}

const formatTime = (dateString) => {
  try {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return "-";
  }
};

function getPatientName(item) {
  if (!item) return null;
  if (item?.patientId?.name) return item.patientId.name;
  if (item?.patientName) return item.patientName;
  if (item?.patient) return item.patient;

  const raw = item?.summary || item?.title || "";
  if (!raw) return null;
  let t = String(raw);
  t = t.replace(/^\s*\([^)]+\)\s*/g, "");
  t = t.replace(/Appointment\s*Details[:\s\-–—]*/i, "");
  t = t.replace(/^(Details[:\s\-–—]*)/i, "");
  t = t.replace(/[\u2022\u00B7\-\–\—\|·•]\s*(?:Dr\.?\s*)?[A-Za-z0-9\s\.\-]+$/i, "");
  t = t.replace(/^[\s\|:\-–—]+|[\s\|:\-–—]+$/g, "").trim();
  const parts = t.split(/[\u2022\u00B7\-\–\—\|·•]/).map((s) => s.trim()).filter(Boolean);
  if (parts.length) return parts[0];
  return t || null;
}

function parsePatientAndSymptoms(item = {}) {
  const patientFromFields =
    item?.patientId?.name ||
    item?.patientName ||
    item?.patient ||
    null;

  const apptId = item._id || item.id || null;
  const extractLabel = (text = "", labelRegex) => {
    if (!text) return null;
    const m = text.match(labelRegex);
    if (m && m[1]) return m[1].trim();
    return null;
  };

  const descr = (item.description || item.notes || "").toString();
  const summ = (item.summary || item.title || "").toString();
  const combined = `${summ}\n${descr}`;

  const namePatterns = [
    /Patient(?: Name)?[:\-\s]+(.+?)(?:$|\n|,|·|\|)/i,
    /Name[:\-\s]+(.+?)(?:$|\n|,|·|\|)/i,
    /Patient[:\-\s]+(.+?)(?:$|\n|,|·|\|)/i,
    /For[:\-\s]+(.+?)(?:$|\n|,|·|\|)/i,
  ];

  let parsedName = null;
  for (const p of namePatterns) {
    parsedName = extractLabel(combined, p);
    if (parsedName) break;
  }

  if (!patientFromFields && parsedName) {
    parsedName = parsedName.replace(/Appointment\s*Details[:\s\-–—]*/i, "").trim();
  }

  const symptomPatterns = [
    /Meeting notes?[:\-\s]+(.+?)(?:$|\n)/i,
    /Symptoms?[:\-\s]+(.+?)(?:$|\n)/i,
    /Chief Complaint[:\-\s]+(.+?)(?:$|\n)/i,
    /Complaint[:\-\s]+(.+?)(?:$|\n)/i,
    /Notes?[:\-\s]+(.+?)(?:$|\n)/i,
  ];

  let parsedSymptoms = null;
  for (const p of symptomPatterns) {
    parsedSymptoms = extractLabel(descr, p);
    if (parsedSymptoms) break;
  }

  if (!parsedSymptoms && descr && descr.length < 180 && descr.split(/\n/).length <= 3) {
    parsedSymptoms = descr.trim();
  }

  return {
    patient: patientFromFields || parsedName || null,
    symptoms: parsedSymptoms || null,
    apptId,
  };
}

const sanitizeDescription = (text = "") => {
  if (Array.isArray(text)) {
    return text
      .map((it) => {
        if (!it) return null;
        if (typeof it === "string") return { text: it.trim() };
        if (typeof it === "object" && it.text) return { text: String(it.text).trim() };
        return { text: Object.values(it).filter(Boolean).join(" · ").trim() || null };
      })
      .filter(Boolean);
  }

  if (typeof text === "object" && text !== null) {
    const vals = Object.values(text).filter(Boolean);
    return vals.length ? vals.map((v) => ({ text: String(v).trim() })) : [];
  }

  let t = String(text || "");
  t = t.replace(/<[^>]*>/g, " ");
  t = t.replace(/([-_*.]{3,})/g, "\n");
  t = t.replace(/\r?\n+/g, "\n");
  t = t.replace(/[ ]{2,}/g, " ");
  t = t.trim();
  if (!t) return [];

  return t
    .split(/\n|•|—| - | \| /)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => ({ text: x }));
};

const LumosDashboardContent = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { user, loading: authLoading, initAuth } = userAuthStore();
  const { dashboardData, fetchDashboard, loading: dashLoading } = useLumosStore();
  const { endConsultation, fetchAppointmentById, currentAppointment } = useAppointmentStore();
  const { blockedSlots, fetchBlockedSlots } = useBlockedSlotStore();

  const [isInitialized, setIsInitialized] = useState(false);
  const [isCalendarConnected, setIsCalendarConnected] = useState(false);
  const [calendarLoading, setCalendarLoading] = useState(true);
  const [calendarEmail, setCalendarEmail] = useState(null);
  const [calendarEvents, setCalendarEvents] = useState([]);

  // Microsoft Calendar Integration
  const [isMsConnected, setIsMsConnected] = useState(false);
  const [msEmail, setMsEmail] = useState(null);
  const [msLoading, setMsLoading] = useState(true);
  const [preferredVideoProvider, setPreferredVideoProvider] = useState('google_meet');
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [completingAppointmentId, setCompletingAppointmentId] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const [now, setNow] = useState(new Date());
  const [apptDetails, setApptDetails] = useState({});
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const initialize = async () => {
      if (!isInitialized) {
        await initAuth();
        setIsInitialized(true);
      }
    };
    initialize();
  }, [isInitialized, initAuth]);

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const res = await fetch(`${BACKEND}/api/doctor/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        if (data.status === "success" && data.data) setDoctorLocal(data.data);
        else console.error("Failed to fetch doctor profile:", data.message);
      } catch (error) {
        console.error("Error fetching doctor profile:", error);
      }
    };

    async function setDoctorLocal(d) {
      // no-op
    }

    const isDoctor =
      user?.type === "doctor" || user?.userType === "doctor";
    if (user?._id && isDoctor) fetchDoctorProfile();
  }, [user?._id, user?.type, user?.userType]);

  useEffect(() => {
    const isDoctor =
      user?.type === "doctor" || user?.userType === "doctor";
    if (user?._id && isDoctor) {
      fetchDashboard(user.type || user.userType || "doctor");
      fetchBlockedSlots(user._id);
    }
  }, [user?._id, user?.type, user?.userType, fetchDashboard, fetchBlockedSlots]);

  useEffect(() => {
    if (user?._id) checkCalendarStatus();
    const handleMessage = (e) => {
      if (e.data?.type === "CALENDAR_CONNECTED" || e.data?.type === "MICROSOFT_CALENDAR_CONNECTED") checkCalendarStatus();
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [user?._id]);

  useEffect(() => {
    const completedCallId = searchParams.get("completedCall");
    if (completedCallId) {
      setCompletingAppointmentId(completedCallId);
      fetchAppointmentById(completedCallId);
      setShowPrescriptionModal(true);
    }
  }, [searchParams, fetchAppointmentById]);

  useEffect(() => {
    const id = setInterval(() => setCalendarEvents((ev) => [...ev]), 60000);
    return () => clearInterval(id);
  }, []);

  const checkCalendarStatus = async () => {
    try {
      setCalendarLoading(true);
      setMsLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        setCalendarLoading(false);
        setMsLoading(false);
        return;
      }

      // Google status check
      try {
        const res = await fetch(`${BACKEND}/api/google/status`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success) {
          setIsCalendarConnected(!!data?.data?.isConnected);
          setCalendarEmail(data?.data?.email || null);
        }
      } catch (err) {
        setIsCalendarConnected(false);
        setCalendarEmail(null);
      }

      // Microsoft status check
      try {
        const res = await fetch(`${BACKEND}/api/microsoft/status`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success) {
          setIsMsConnected(!!data?.data?.isConnected);
          setMsEmail(data?.data?.email || null);
          setPreferredVideoProvider(data?.data?.preferredVideoProvider || 'google_meet');
        }
      } catch (err) {
        setIsMsConnected(false);
        setMsEmail(null);
      }
    } finally {
      setCalendarLoading(false);
      setMsLoading(false);
    }
  };

  const handleDisconnectMicrosoft = async () => {
    try {
      const confirm = await Swal.fire({
        title: "Disconnect Outlook Calendar?",
        text: "This will stop syncing events with your Outlook Calendar.",
        icon: "warning",
        iconColor: "#ef4444",
        showCancelButton: true,
        confirmButtonText: "Disconnect Sync",
        cancelButtonText: "Keep Connected",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading font-extrabold text-slate-800 tracking-tight mb-2",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6",
          confirmButton: "bg-red-600 hover:bg-red-700 text-white font-body text-xs font-bold rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-sm outline-none mx-1.5",
          cancelButton: "bg-slate-100 hover:bg-slate-200 text-slate-700 font-body text-xs font-bold rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-sm outline-none mx-1.5"
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
      if (!confirm.isConfirmed) return;

      setMsLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        setIsMsConnected(false);
        setMsEmail(null);
        await checkCalendarStatus();
        return;
      }

      const res = await fetch(`${BACKEND}/api/microsoft/disconnect`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      if (data.success) {
        setIsMsConnected(false);
        setMsEmail(null);
        await Swal.fire({ icon: "success", title: "Disconnected", timer: 1200, showConfirmButton: false });
        await checkCalendarStatus();
      }
    } catch (err) {
      console.error("Error disconnecting Microsoft Calendar", err);
      Swal.fire({ icon: "error", title: "Error", text: err?.message || "Could not disconnect Outlook Calendar." });
    } finally {
      setMsLoading(false);
    }
  };

  const handleUpdateVideoProvider = async (provider) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch(`${BACKEND}/api/microsoft/preference`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ preferredVideoProvider: provider }),
      });

      const data = await res.json();
      if (data.success) {
        setPreferredVideoProvider(data.data.preferredVideoProvider);
        await Swal.fire({ icon: "success", title: "Preference updated", timer: 1000, showConfirmButton: false });
      }
    } catch (err) {
      console.error("Error updating video provider preference", err);
    }
  };

  const upcomingSchedule = useMemo(() => {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isAfterToday = (d) => {
      const dt = new Date(d);
      if (Number.isNaN(dt.getTime())) return false;
      return dt.getTime() >= startOfToday.getTime() + 24 * 60 * 60 * 1000;
    };

    const blocked = (blockedSlots || []).map((slot) => ({
      ...slot,
      id: `blocked_${slot._id}`,
      start: { dateTime: slot.startTime },
      end: { dateTime: slot.endTime },
      isBlocked: true,
      status: "Blocked",
      reason: slot.reason || slot.note || slot.title || null,
      summary: slot.reason || slot.title || "Blocked",
    }));

    const appts = (dashboardData?.upcomingAppointments || []).map((a) => ({
      ...a,
      start: { dateTime: a.slotStartIso },
      end: { dateTime: a.slotEndIso },
      isBlocked: false,
    }));

    const events = (calendarEvents || []).map((ev) => ({
      ...ev,
      start: ev.start || { dateTime: ev.start?.dateTime || ev.startDate || ev.startDateTime },
      end: ev.end || { dateTime: ev.end?.dateTime || ev.endDate || ev.endDateTime },
      isBlocked: !!ev.isBlocked,
    }));

    const combined = [...appts, ...events, ...blocked];

    const futureOnly = combined.filter((item) => {
      const s = item.slotStartIso || item.start?.dateTime;
      return s && isAfterToday(s);
    });

    return futureOnly
      .sort((a, b) => {
        const ta = new Date(a.slotStartIso || a.start?.dateTime).getTime();
        const tb = new Date(b.slotStartIso || b.start?.dateTime).getTime();
        return ta - tb;
      })
      .slice(0, 4);
  }, [dashboardData?.upcomingAppointments, calendarEvents, blockedSlots]);

  const todaySchedule = useMemo(() => {
    const today = new Date();

    const isSameDay = (d1, d2) =>
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();

    // 🔹 1) Blocked slots for today
    const blockedToday = (blockedSlots || [])
      .filter((slot) => {
        const start = slot.startTime ? new Date(slot.startTime) : null;
        return start && isSameDay(start, today);
      })
      .map((slot) => ({
        id: `blocked_${slot._id}`,
        start: { dateTime: slot.startTime },
        end: { dateTime: slot.endTime },
        isBlocked: true,
        reason: slot.reason || slot.note || slot.title || null,
        summary: slot.reason || slot.title || "Blocked",
      }));

    // 🔹 2) Try multiple possible today-* fields from backend
    let baseTodayAppts = [
      ...(dashboardData?.todayAppointments || []),
      ...(dashboardData?.appointmentsToday || []),
      ...(dashboardData?.todaysAppointments || []),
    ];

    // If still empty, derive “today” from upcomingAppointments
    if (
      baseTodayAppts.length === 0 &&
      Array.isArray(dashboardData?.upcomingAppointments)
    ) {
      baseTodayAppts = dashboardData.upcomingAppointments.filter((a) => {
        const s =
          a.slotStartIso ||
          a.start?.dateTime ||
          a.startDate ||
          a.slot?.start;
        if (!s) return false;
        const d = new Date(s);
        return !Number.isNaN(d.getTime()) && isSameDay(d, today);
      });
    }

    // Normalise to same shape as the blocked/calendar events
    const apptsToday = baseTodayAppts.map((a) => ({
      ...a,
      start: {
        dateTime:
          a.slotStartIso ||
          a.start?.dateTime ||
          a.startDate ||
          a.slot?.start,
      },
      end: {
        dateTime:
          a.slotEndIso || a.end?.dateTime || a.endDate || a.slot?.end,
      },
      isBlocked: false,
    }));

    // 🔹 3) Google calendar events for today only
    const calendarToday = (calendarEvents || []).filter((ev) => {
      const s =
        ev.slotStartIso ||
        ev.start?.dateTime ||
        ev.startDate ||
        ev.startDateTime;
      if (!s) return false;
      const d = new Date(s);
      return !Number.isNaN(d.getTime()) && isSameDay(d, today);
    });

    const nowMs = now.getTime();

    // 🔹 4) Combine, drop finished items (past end time), and sort
    return [...apptsToday, ...calendarToday, ...blockedToday]
      .filter((item) => isScheduleItemStillVisible(item, nowMs))
      .sort((a, b) => {
        const ta = new Date(a.slotStartIso || a.start?.dateTime).getTime();
        const tb = new Date(b.slotStartIso || b.start?.dateTime).getTime();
        return ta - tb;
      });
  }, [
    dashboardData?.todayAppointments,
    dashboardData?.appointmentsToday,
    dashboardData?.todaysAppointments,
    dashboardData?.upcomingAppointments,
    calendarEvents,
    blockedSlots,
    now,
  ]);

  const todaySchedulePreview = useMemo(
    () => todaySchedule.slice(0, 4),
    [todaySchedule]
  );

  async function fetchAppointmentDetail(id) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BACKEND}/api/appointments/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data?.data || data?.appointment || data;
    } catch (err) {
      console.warn("Failed to fetch appointment", id, err);
      return null;
    }
  }

  useEffect(() => {
    if (!todaySchedulePreview || !todaySchedulePreview.length) return;

    const idsToFetch = todaySchedulePreview
      .map((it) => it._id || it.id)
      .filter(Boolean)
      .filter((id) => {
        const cached = apptDetails[id];
        return !cached || (!cached.symptoms && !cached.fetchedAt);
      });

    if (idsToFetch.length === 0) return;

    (async () => {
      try {
        const promises = idsToFetch.map((id) => fetchAppointmentDetail(id));
        const results = await Promise.all(promises);

        setApptDetails((prev) => {
          const next = { ...prev };
          results.forEach((r, i) => {
            const id = idsToFetch[i];
            if (!id) return;
            if (!r) {
              next[id] = { ...(next[id] || {}), fetchedAt: Date.now() };
              return;
            }
            const symptoms =
              r.symptoms ||
              r.notes ||
              r.description ||
              r.appointment?.symptoms ||
              r.appointment?.notes ||
              "";
            next[id] = { ...(next[id] || {}), ...r, symptoms, fetchedAt: Date.now() };
          });
          return next;
        });
      } catch (e) {
        console.warn("Error fetching appointment details", e);
      }
    })();
  }, [todaySchedulePreview]);

  // --------------------------
  // Logout with SweetAlert2
  // --------------------------
  // --------------------------
  // Logout with SweetAlert2 + clear session
  // --------------------------
  const confirmLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      iconColor: "#ef4444",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
      buttonsStyling: false,
      customClass: {
        popup: "rounded-3xl border border-slate-100 bg-white shadow-2xl p-6 sm:p-8 max-w-sm font-body",
        title: "text-xl sm:text-2xl font-heading font-extrabold text-slate-800 mb-2",
        htmlContainer: "text-sm text-slate-500 font-body mb-6 leading-relaxed",
        confirmButton: "rounded-full px-6 py-2.5 bg-red-600 border border-transparent text-white font-medium text-xs sm:text-sm hover:bg-red-700 transition-all duration-300 hover:scale-102 shadow-md hover:shadow-lg focus:outline-none mx-2",
        cancelButton: "rounded-full px-6 py-2.5 bg-slate-100 border border-slate-200 text-slate-600 font-medium text-xs sm:text-sm hover:bg-slate-200 transition-all duration-300 hover:scale-102 focus:outline-none mx-2",
      }
    });

    if (!result.isConfirmed) return;

    try {
      await performLogout();
    } catch (err) {
      console.error("Logout failed", err);
      Swal.fire({
        icon: "error",
        title: "Logout failed",
        text: "Could not log out. Please try again.",
        buttonsStyling: false,
        customClass: {
          popup: "rounded-3xl border border-slate-100 bg-white shadow-2xl p-6 font-body",
          title: "text-lg sm:text-xl font-heading font-extrabold text-slate-800",
          htmlContainer: "text-sm text-slate-500 font-body mb-4",
          confirmButton: "rounded-full px-6 py-2.5 bg-red-600 text-white font-medium text-xs sm:text-sm hover:bg-red-700 transition-all duration-300 focus:outline-none",
        }
      });
    }
  };

  if (!isInitialized || authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#134e97] via-[#0b5c9b] to-[#06adc6] flex items-center justify-center font-body">
        <div className="text-center p-8 backdrop-blur-md bg-white/10 rounded-3xl border border-white/20 shadow-2xl max-w-sm w-full mx-4">
          <div className="relative mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-white/20 border-t-[#05dcfb] rounded-full animate-spin mx-auto"></div>
            <Activity className="w-8 h-8 text-[#05dcfb] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <h3 className="text-white text-xl font-heading mb-2">LUMOS Appointments</h3>
          <p className="text-blue-100 text-sm font-light">Securing your workspace...</p>
        </div>
      </div>
    );
  }

  // add this inside the component (near checkCalendarStatus)
  const handleDisconnectCalendar = async () => {
    try {
      // quick confirm
      const confirm = await Swal.fire({
        title: "Disconnect Google Calendar?",
        text: "This will stop syncing events with your Google Calendar.",
        icon: "warning",
        iconColor: "#ef4444",
        showCancelButton: true,
        confirmButtonText: "Disconnect Sync",
        cancelButtonText: "Keep Connected",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading font-extrabold text-slate-800 tracking-tight mb-2",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6",
          confirmButton: "bg-red-600 hover:bg-red-700 text-white font-body text-xs font-bold rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-sm outline-none mx-1.5",
          cancelButton: "bg-slate-100 hover:bg-slate-200 text-slate-700 font-body text-xs font-bold rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-sm outline-none mx-1.5"
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
      if (!confirm.isConfirmed) return;

      setCalendarLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        setIsCalendarConnected(false);
        setCalendarEmail(null);
        await checkCalendarStatus();
        return;
      }

      // inside handleDisconnectCalendar()
      const res = await fetch(`${BACKEND}/api/google/disconnect`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        // no body required for DELETE here
      });


      // network / non-JSON handling
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        console.warn("Disconnect returned non-OK:", res.status, text);
        await Swal.fire({ icon: "error", title: "Disconnect failed", text: `Server responded ${res.status}.` });
        return;
      }

      const data = await res.json().catch(() => ({}));

      // If backend returns a success flag, respect it
      if (data && (data.success === true || data.status === "success")) {
        // immediately update UI and re-check authoritative status
        setIsCalendarConnected(false);
        setCalendarEmail(null);

        // Give visual feedback then re-check the server-side status
        await Swal.fire({ icon: "success", title: "Disconnected", timer: 1200, showConfirmButton: false });
        await checkCalendarStatus(); // authoritative re-check
      } else {
        console.warn("Disconnect response body:", data);
        await Swal.fire({ icon: "info", title: "Disconnect attempted", text: data?.message || "Server did not confirm disconnect. Check logs." });
        await checkCalendarStatus();
      }
    } catch (err) {
      console.error("Error disconnecting calendar", err);
      Swal.fire({ icon: "error", title: "Error", text: err?.message || "Could not disconnect calendar." });
    } finally {
      setCalendarLoading(false);
    }
  };


  if (authLoading || !isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#134e97]/10 via-white to-[#06adc6]/10 flex items-center justify-center p-4 font-body">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-[3px] border-[#134e97]/20 border-t-[#134e97]" />
          <p className="text-sm text-slate-600">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#134e97]/10 via-white to-[#06adc6]/10 flex items-center justify-center p-4 font-body">
        <Card className="w-full max-w-md shadow-2xl border-t-4 border-t-red-500 rounded-3xl overflow-hidden bg-white/95 backdrop-blur-xl">
          <CardContent className="p-8 sm:p-10 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-red-100">
              <Ban className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-heading  text-slate-900 mb-3">Authentication Required</h2>
            <p className="text-slate-600 text-sm mb-6">Please log in to access your resource person dashboard.</p>
            <Button
              onClick={() => navigate("/login?role=doctor")}
              className="bg-[#134e97] hover:bg-[#013473] text-white w-full py-4 text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Sign In to Portal
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isDoctorAccount =
    user.type === "doctor" || user.userType === "doctor";

  if (!isDoctorAccount) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#134e97]/10 via-white to-[#06adc6]/10 flex items-center justify-center p-4 font-body">
        <Card className="w-full max-w-md shadow-2xl border-t-4 border-t-amber-500 rounded-3xl overflow-hidden bg-white/95 backdrop-blur-xl">
          <CardContent className="p-8 sm:p-10 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-amber-100">
              <Ban className="w-8 h-8 text-amber-600" />
            </div>
            <h2 className="text-2xl font-heading  text-slate-900 mb-3">Access Denied</h2>
            <p className="text-slate-600 text-sm mb-2">This secure dashboard is only accessible to doctor accounts.</p>
            <p className="text-xs text-slate-500 mb-6 bg-slate-100 py-1.5 px-3 rounded-full inline-block">
              Current Account Role:{" "}
              <strong className="text-slate-800 uppercase">
                {user.type || user.userType || user.role || "unknown"}
              </strong>
            </p>
            <Button
              onClick={() => navigate("/")}
              className="bg-[#134e97] hover:bg-[#013473] text-white w-full py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
            >
              Go to Home Page
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (dashLoading || !dashboardData) {
    return (
      <div className="lumos-rp-dash-page min-h-screen flex items-center justify-center font-body">
        <div className="text-center px-6">
          <div className="w-12 h-12 border-4 border-[#f28c33]/25 border-t-[#f28c33] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#134e97] font-semibold">Loading your schedule…</p>
        </div>
      </div>
    );
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const patientName = currentAppointment?.patientId?.name || "";

  return (
    <div className="lumos-rp-dash-page min-h-screen flex flex-col font-body text-slate-800">



      {/* 2. MAIN SECURE WORKSPACE */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* A. CLINICAL HERO WELCOME BANNER */}
          <Card
            className="mb-8 border-0 bg-gradient-to-r from-[#c9561a] via-[#f28c33] to-[#ffbb55] text-white shadow-2xl shadow-orange-500/25 relative rounded-3xl overflow-hidden group"
          >
            <div
              className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/15 filter blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none"
            />
            <div
              className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-[#ffd54f]/30 filter blur-2xl pointer-events-none"
            />

            <CardContent className="p-6 sm:p-8 md:p-10 relative z-10">
              <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap items-center md:items-start lg:items-center justify-between gap-6 md:gap-4 lg:gap-8 md:max-[850px]:flex-col md:max-[850px]:items-center md:max-[850px]:justify-start">

                {/* LEFT COLUMN: Avatar + Professional Credentials */}
                <div className="flex flex-col md:flex-row items-center md:items-center gap-5 min-w-0 w-full md:w-auto md:flex-1 md:min-w-[15rem] md:max-[850px]:w-full md:max-[850px]:max-w-xl md:max-[850px]:justify-center">
                  <div className="relative flex-shrink-0">
                    <Avatar
                      className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 
                       ring-4 ring-white/80 shadow-2xl rounded-2xl 
                       bg-white/10 backdrop-blur-md transition-all duration-300 hover:scale-102"
                    >
                      <AvatarImage src={getImageUrl(dashboardData?.user?.profileImage, dashboardData?.user?.name)} alt={dashboardData?.user?.name} className="object-cover" />
                      <AvatarFallback
                        className="text-3xl bg-[#c9561a] text-white font-body rounded-2xl"
                      >
                        {dashboardData?.user?.name?.charAt(0)?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="min-w-0 text-center md:text-left">
                    <p className="text-xs sm:text-sm text-white/85 font-light uppercase tracking-widest mb-1">
                      {getGreeting()},
                    </p>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold mb-2 tracking-wide text-white drop-shadow-sm">
                      {resourcePersonTitle(dashboardData?.user?.name)}
                    </h1>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                      <span
                        className="bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-medium rounded-full px-3.5 py-1 backdrop-blur-sm"
                      >
                        {dashboardData?.user?.specialization || "Resource person"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* MIDDLE COLUMN: Glassmorphic Clock Widget with Availability Button */}
                <div className="w-full max-w-xl md:max-w-none md:w-[15rem] lg:w-auto flex flex-col items-center justify-center backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 sm:p-5 shadow-inner gap-3 md:max-[850px]:w-full md:max-[850px]:max-w-xl">
                  <div className="text-center min-w-[140px]">
                    <p className="text-2xl sm:text-3xl font-heading font-black text-white tracking-widest leading-none drop-shadow-sm">
                      {formatFullTime(now)}
                    </p>
                    <p className="text-[10px] sm:text-xs text-white font-body uppercase tracking-widest mt-2">
                      {formatFullDate(now)}
                    </p>
                  </div>

                  <Button
                    onClick={() => setIsAvailabilityModalOpen(true)}
                    className="w-full rounded-full px-5 py-2 text-xs sm:text-sm font-body
                     bg-white/95 border-2 border-white text-[#c9561a] hover:bg-white hover:text-[#8b3a12] hover:border-white
                     shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-102 flex items-center justify-center font-semibold"
                  >
                    <FiClock className="w-4 h-4 mr-2" /> Set Availability
                  </Button>
                </div>

                {/* RIGHT COLUMN: Interactive Control Center */}
                <div className="flex-shrink-0 flex flex-col gap-3 w-full max-w-xl md:max-w-none md:w-56 lg:w-64 items-stretch md:ml-auto md:max-[850px]:w-full md:max-[850px]:max-w-xl md:max-[850px]:ml-0">
                  <Button
                    onClick={() => setIsBlockModalOpen(true)}
                    variant="outline"
                    className="w-full rounded-full px-5 py-2.5 text-xs sm:text-sm font-body
                     border-2 border-white/40 bg-white/10 text-white hover:bg-red-500 hover:text-white hover:border-red-500
                     shadow-md hover:shadow-lg transition-all duration-300 hover:scale-102"
                  >
                    <Ban className="w-4 h-4 mr-2" /> Block Dates
                  </Button>

                  <Link to={RESOURCE_PERSON_ROUTES.profileEdit} className="w-full">
                    <Button
                      className="w-full rounded-full px-5 py-2.5 text-xs sm:text-sm font-body
                       bg-white/95 border-2 border-white text-[#c9561a] hover:bg-white hover:text-[#8b3a12] hover:border-white
                       shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-102 font-semibold"
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </Link>

                  <Button
                    onClick={confirmLogout}
                    variant="outline"
                    className="w-full rounded-full px-5 py-2.5 text-xs sm:text-sm font-body
                     border-2 border-red-400/60 bg-red-500/50 text-white hover:bg-red-600 hover:text-white hover:border-red-600
                     shadow-md hover:shadow-lg transition-all duration-300 hover:scale-102 flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>

              </div>
            </CardContent>
          </Card>

          {/* B. CALENDAR SYNC GRID */}
          {(!calendarLoading || !msLoading) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Google Connection Card */}
              <Card className="border border-[#134e97]/15 bg-white shadow-xl rounded-3xl overflow-hidden relative group">
                <CardContent className="p-0">
                  <div className="w-full">
                    {isCalendarConnected && calendarEmail ? (
                      <div className="w-full p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 border-b border-emerald-500/10 relative overflow-hidden min-h-[140px]">
                        <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-emerald-500/5 filter blur-2xl pointer-events-none" />
                        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left relative z-10 w-full justify-between">
                          <div className="flex-1 min-w-0">
                            <h4 className="text-base font-heading text-emerald-950 tracking-tight leading-tight flex items-center justify-center sm:justify-start gap-2 font-semibold">
                              Google Calendar Connected
                              <span className="inline-flex items-center w-2.5 h-2.5 rounded-full bg-emerald-500 relative flex-shrink-0">
                                <span className="absolute w-full h-full rounded-full bg-emerald-400 animate-ping opacity-75" />
                              </span>
                            </h4>
                            <p className="text-xs sm:text-sm text-emerald-800/90 font-body mt-1.5 leading-relaxed truncate font-normal" title={calendarEmail}>
                              {calendarEmail}
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleDisconnectCalendar}
                              className="rounded-full px-5 py-2 border border-red-200 bg-white text-red-600 hover:bg-red-600 hover:text-white hover:border-transparent font-body text-xs font-semibold shadow-sm transition-all duration-300 hover:scale-102"
                            >
                              DISCONNECT
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-br from-[#134e97]/5 via-white to-[#06adc6]/5 relative overflow-hidden min-h-[140px]">
                        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left relative z-10">
                          <div>
                            <h4 className="text-lg font-heading font-extrabold text-[#134e97] leading-tight">
                              Google Calendar Integration
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 font-body mt-1.5 leading-relaxed">
                              Sync appointments to a dedicated work calendar.
                            </p>
                          </div>
                        </div>
                        <div className="flex-shrink-0 relative z-10">
                          <GoogleCalendarConnect
                            onConnect={() => {
                              setIsCalendarConnected(true);
                              checkCalendarStatus();
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Microsoft Connection Card */}
              <Card className="border border-[#134e97]/15 bg-white shadow-xl rounded-3xl overflow-hidden relative group">
                <CardContent className="p-0">
                  <div className="w-full">
                    {isMsConnected && msEmail ? (
                      <div className="w-full p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 border-b border-emerald-500/10 relative overflow-hidden min-h-[140px]">
                        <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-emerald-500/5 filter blur-2xl pointer-events-none" />
                        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left relative z-10 w-full justify-between">
                          <div className="flex-1 min-w-0">
                            <h4 className="text-base font-heading text-emerald-950 tracking-tight leading-tight flex items-center justify-center sm:justify-start gap-2 font-semibold">
                              Outlook Calendar Connected
                              <span className="inline-flex items-center w-2.5 h-2.5 rounded-full bg-emerald-500 relative flex-shrink-0">
                                <span className="absolute w-full h-full rounded-full bg-emerald-400 animate-ping opacity-75" />
                              </span>
                            </h4>
                            <p className="text-xs sm:text-sm text-emerald-800/90 font-body mt-1.5 leading-relaxed truncate font-normal" title={msEmail}>
                              {msEmail}
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleDisconnectMicrosoft}
                              className="rounded-full px-5 py-2 border border-red-200 bg-white text-red-600 hover:bg-red-600 hover:text-white hover:border-transparent font-body text-xs font-semibold shadow-sm transition-all duration-300 hover:scale-102"
                            >
                              DISCONNECT
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-br from-[#107c41]/5 via-white to-[#107c41]/5 relative overflow-hidden min-h-[140px]">
                        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left relative z-10">
                          <div>
                            <h4 className="text-lg font-heading font-extrabold text-[#107c41] leading-tight">
                              Microsoft Calendar Integration
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 font-body mt-1.5 leading-relaxed">
                              Sync appointments and generate Teams meeting links.
                            </p>
                          </div>
                        </div>
                        <div className="flex-shrink-0 relative z-10">
                          <MicrosoftCalendarConnect
                            onConnect={() => {
                              setIsMsConnected(true);
                              checkCalendarStatus();
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* C. Today's schedule + upcoming visit */}
          <div className="lumos-rp-dash-schedule-grid">
            <section className="lumos-rp-dash-card lumos-rp-dash-card--today-list" aria-labelledby="rp-dash-today-title">
              <header className="lumos-rp-dash-card__head lumos-rp-dash-card__head--compact">
                <h2 id="rp-dash-today-title" className="lumos-rp-dash-card__title lumos-rp-dash-card__title--plain">
                  Today&apos;s Schedule
                </h2>
                <Link
                  to={RESOURCE_PERSON_ROUTES.appointments}
                  className="lumos-rp-dash-card__view-all-link"
                >
                  View all
                </Link>
              </header>

              <div className="lumos-rp-dash-card__body lumos-rp-dash-card__body--list">
                {todaySchedulePreview.length > 0 ? (
                  <ul className="lumos-rp-dash__list">
                    {todaySchedulePreview.map((item, index) => (
                      <TodayScheduleRow
                        key={item._id || item.id || `today-${index}`}
                        item={item}
                        apptDetails={apptDetails}
                      />
                    ))}
                  </ul>
                ) : (
                  <div className="lumos-rp-dash__empty">
                    <div className="lumos-rp-dash-card__icon lumos-rp-dash-card__icon--orange mx-auto mb-3">
                      <Calendar className="w-6 h-6" aria-hidden />
                    </div>
                    <p className="lumos-rp-dash__empty-title">No appointments today</p>
                    <p className="lumos-rp-dash__empty-text">
                      Your schedule is clear for today. Block dates or set availability from the banner above.
                    </p>
                  </div>
                )}
              </div>

              {todaySchedule.length > 0 && (
                <InsightBanner
                  variant="today"
                  icon={CalendarCheck}
                  title="Stay on top of your day"
                  count={todaySchedule.length}
                  unit={todaySchedule.length === 1 ? "event" : "events"}
                  art={<CalendarInsightArt />}
                />
              )}
            </section>

            <div className="lumos-rp-dash-col-right">
              <section className="lumos-rp-dash-card" aria-labelledby="rp-dash-upcoming-title">
                <header className="lumos-rp-dash-card__head">
                  <div className="lumos-rp-dash-card__head-left">
                    <div className="lumos-rp-dash-card__icon lumos-rp-dash-card__icon--navy lumos-rp-dash-card__icon--navy-round">
                      <Clock className="w-5 h-5" aria-hidden />
                    </div>
                    <div>
                      <h2 id="rp-dash-upcoming-title" className="lumos-rp-dash-card__title">
                        Upcoming Visit
                      </h2>
                    </div>
                  </div>
                  <span className="lumos-rp-dash-card__badge lumos-rp-dash-card__badge--navy">
                    {upcomingSchedule.length} Left
                  </span>
                </header>

                <div className="lumos-rp-dash-card__body lumos-rp-dash-card__body--upcoming">
                  {upcomingSchedule.length > 0 ? (
                    <UpcomingFeaturedCard
                      item={upcomingSchedule[0]}
                      apptDetails={apptDetails}
                    />
                  ) : (
                    <div className="lumos-rp-dash__empty">
                      <div className="lumos-rp-dash-card__icon lumos-rp-dash-card__icon--navy mx-auto mb-3">
                        <Clock className="w-6 h-6" aria-hidden />
                      </div>
                      <p className="lumos-rp-dash__empty-title">No upcoming visits</p>
                      <p className="lumos-rp-dash__empty-text">
                        Future appointments will appear here once clients book with you.
                      </p>
                    </div>
                  )}

                  {upcomingSchedule.length > 0 && (
                    <Link
                      to={RESOURCE_PERSON_ROUTES.appointments}
                      className="lumos-rp-dash__gradient-btn"
                    >
                      <Calendar className="w-4 h-4" aria-hidden />
                      View Upcoming Appointments
                      <ChevronRight className="w-4 h-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </section>

              {upcomingSchedule.length > 0 && (
                <InsightBanner
                  variant="plan"
                  icon={Calendar}
                  title="Plan ahead, stay ahead"
                  count={upcomingSchedule.length}
                  unit={
                    upcomingSchedule.length === 1
                      ? "upcoming visit"
                      : "upcoming visits"
                  }
                  art={<PlanAheadTimelineArt />}
                />
              )}
            </div>
          </div>

        </div>
      </main>

      <Footer />

      {/* Modals */}
      <PrescriptionModal isOpen={showPrescriptionModal} onClose={() => { setShowPrescriptionModal(false); setCompletingAppointmentId(null); }} onSave={async (prescription, notes) => {
        if (!completingAppointmentId) return;
        setModalLoading(true);
        try {
          await endConsultation(completingAppointmentId, prescription, notes);
          setShowPrescriptionModal(false);
          setCompletingAppointmentId(null);
          if (user?.type) fetchDashboard(user.type);
          const url = new URL(window.location.href);
          url.searchParams.delete("completedCall");
          window.history.replaceState({}, "", url.pathname);
        } catch (error) {
          console.error("Failed to complete consultation", error);
        } finally {
          setModalLoading(false);
        }
      }} patientName={patientName} loading={modalLoading} />

      <BlockDateModal isOpen={isBlockModalOpen} onClose={() => setIsBlockModalOpen(false)} doctorId={user?._id || ""} onSuccess={() => { if (user?._id) fetchBlockedSlots(user._id); }} />

      <AvailabilityModal
        isOpen={isAvailabilityModalOpen}
        onClose={() => setIsAvailabilityModalOpen(false)}
        doctorId={user?._id}
        currentAvailability={{
          availabilityMode: dashboardData?.user?.availabilityMode,  // ✅ ADD THIS LINE
          dailyTimeRanges: dashboardData?.user?.dailyTimeRanges,
          availabilityRange: dashboardData?.user?.availabilityRange,
          appointmentDuration: dashboardData?.user?.appointmentDuration,
        }}
        onSuccess={() => {
          if (user?.type) fetchDashboard(user.type);
          setIsAvailabilityModalOpen(false);
        }}
      />

    </div>
  );
};

export default LumosDashboardContent;