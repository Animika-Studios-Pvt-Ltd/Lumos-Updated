// frontend/src/components/Dashboard/lumos/LumosAppointmentPage.jsx
import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
  useRef,
} from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import { useBlockedSlotStore } from "../../../store/blockedSlotStore";
import Swal from "sweetalert2";
import Footer from "@/components/HomePage/Footer";
import PageBackButton from "@/components/common/PageBackButton";
import Header from "@/components/HomePage/Header";
import { getImageUrl, hasRealProfilePhoto } from "@/utils/imageUrl";
import { BOOK_APPOINTMENT_PAGE_CONTAINER } from "@/config/lumosPublicPageLayout";
import {
  BadgeCheck,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Code,
  Megaphone,
  Search,
  MoreHorizontal,
  MapPin,
  Video,
} from "lucide-react";
import { RESOURCE_PERSONS_PATH } from "@/lib/clientRoutes";
import { getApiOrigin } from "@/utils/api";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import {
  getDisplaySlots,
  countBookableAvailableSlots,
  isSlotStartBookable,
} from "@/utils/bookingSlots";
import "./LumosAppointmentPage.css";
import "@/components/HomePage/lumosPageShield.css";
import GuestContactDetailsModal from "@/components/booking/GuestContactDetailsModal";
import AppointmentSuccessPopup from "@/components/booking/AppointmentSuccessPopup";
import {
  formatAppointmentCelebrationDate,
  formatAppointmentCelebrationTime,
  getAppointmentLocationLabel,
} from "@/utils/appointmentSuccessFormat";

const BACKEND = getApiOrigin();
const OTHER_SERVICE_VALUE = "Other";

const SERVICE_OPTIONS = [
  {
    value: "Branding",
    title: "Branding",
    description: "Build a strong and memorable brand identity",
    Icon: PenLine,
    iconBg: "rgba(168, 85, 247, 0.14)",
    iconColor: "#7c3aed",
  },
  {
    value: "Technology",
    title: "Technology",
    description: "Modern solutions to power your business",
    Icon: Code,
    iconBg: "rgba(34, 197, 94, 0.14)",
    iconColor: "#16a34a",
  },
  {
    value: "Marketing",
    title: "Marketing",
    description: "Strategies to grow your audience and reach",
    Icon: Megaphone,
    iconBg: "rgba(245, 158, 11, 0.14)",
    iconColor: "#d97706",
  },
  {
    value: "Content & SEO Strategy",
    title: "Content & SEO Strategy",
    description: "Content that ranks and converts",
    Icon: Search,
    iconBg: "rgba(59, 130, 246, 0.14)",
    iconColor: "#2563eb",
  },
  {
    value: OTHER_SERVICE_VALUE,
    title: "Other",
    description: "Describe the service you need",
    Icon: MoreHorizontal,
    iconBg: "rgba(100, 116, 139, 0.14)",
    iconColor: "#64748b",
  },
];

const MODE_OPTIONS = [
  {
    value: "In Person",
    title: "In Person",
    description: "Meet at the office or on-site",
    Icon: MapPin,
    iconBg: "rgba(19, 78, 151, 0.12)",
    iconColor: "#134e97",
  },
  {
    value: "Video Call",
    title: "Video Call",
    description: "Online meeting via Google Meet or Teams",
    Icon: Video,
    iconBg: "rgba(6, 173, 198, 0.14)",
    iconColor: "#0891b2",
  },
];

function buildServiceSymptoms(service, otherNotes) {
  if (!service) return "";
  if (service === OTHER_SERVICE_VALUE) {
    const notes = (otherNotes || "").trim();
    return notes ? `Other: ${notes}` : "Other";
  }
  return service;
}

function parseServiceFromSymptoms(symptomsStr) {
  if (!symptomsStr || typeof symptomsStr !== "string") {
    return { service: "", otherNotes: "" };
  }

  const trimmed = symptomsStr.trim();
  const preset = SERVICE_OPTIONS.find(
    (s) => s.value !== OTHER_SERVICE_VALUE && s.value === trimmed
  );
  if (preset) return { service: preset.value, otherNotes: "" };

  if (trimmed.startsWith("Other:")) {
    return {
      service: OTHER_SERVICE_VALUE,
      otherNotes: trimmed.replace(/^Other:\s*/, ""),
    };
  }
  if (trimmed === OTHER_SERVICE_VALUE) {
    return { service: OTHER_SERVICE_VALUE, otherNotes: "" };
  }

  return { service: OTHER_SERVICE_VALUE, otherNotes: trimmed };
}

/* ---------- network helper (tries multiple endpoints) ---------- */
async function tryEndpoints(endpoints, options = {}) {
  let lastErr = null;
  for (const url of endpoints) {
    try {
      const res = await fetch(url, options);
      const text = await res.text().catch(() => "");
      let json = null;
      try {
        json = text ? JSON.parse(text) : null;
      } catch (e) {
        json = text;
      }

      if (!res.ok) {
        lastErr =
          json?.message ||
          `HTTP ${res.status} ${res.statusText} — ${text || url}`;
        continue;
      }
      return { ok: true, url, json, res };
    } catch (err) {
      lastErr = err?.message || String(err);
    }
  }
  return { ok: false, lastErr };
}

/* ---------- small format helpers ---------- */

function formatLocalDate(isoOrDate) {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  return d.toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatLocalTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatSlotTime12h(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatSelectedDateLong(date) {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function doctorInitials(name) {
  return (
    (name || "DR")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "DR"
  );
}

function ymdLocal(dateObj) {
  const d = new Date(dateObj);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function monthIndex(date) {
  return date.getFullYear() * 12 + date.getMonth();
}

function formatMonthYear(date) {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function formatFullDateTime(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  return `${d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })} · ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

function extractOldSlotIso(res) {
  if (!res) return null;
  const candidates = [
    res.slotStartIso,
    res.start,
    res.slot?.start,
    res.__orig?.slotStartIso,
    res.__orig?.start,
    res.__orig?.slot?.start,
  ];
  for (const c of candidates) if (c) return c;
  return null;
}

/* ---------- blocked-slot helpers (copied) ---------- */
function getBlockedMetaForDate(blockedSlots, ymd) {
  if (!Array.isArray(blockedSlots) || blockedSlots.length === 0) {
    return { intervals: [], isFullDayBlocked: false };
  }

  const dayStart = new Date(`${ymd}T00:00:00`);
  const dayEnd = new Date(`${ymd}T23:59:59.999`);

  const intervals = blockedSlots
    .map((slot) => {
      const s = slot.startTime ? new Date(slot.startTime) : null;
      const e = slot.endTime ? new Date(slot.endTime) : null;
      if (!s || !e || Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()))
        return null;
      if (e < dayStart || s > dayEnd) return null;
      const clippedStart = s < dayStart ? new Date(dayStart) : s;
      const clippedEnd = e > dayEnd ? new Date(dayEnd) : e;
      return {
        start: clippedStart,
        end: clippedEnd,
        reason: slot.reason || "Blocked",
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.start.getTime() - b.start.getTime());

  if (!intervals.length) return { intervals: [], isFullDayBlocked: false };

  const merged = [];
  for (const it of intervals) {
    if (!merged.length) {
      merged.push({ start: it.start, end: it.end });
      continue;
    }
    const last = merged[merged.length - 1];
    if (it.start.getTime() <= last.end.getTime()) {
      last.end = new Date(Math.max(last.end.getTime(), it.end.getTime()));
    } else {
      merged.push({ start: it.start, end: it.end });
    }
  }

  const coversWhole =
    merged.length === 1 &&
    merged[0].start.getTime() <= dayStart.getTime() &&
    merged[0].end.getTime() >= dayEnd.getTime();

  const mergedIso = merged.map((m) => ({
    start: m.start.toISOString(),
    end: m.end.toISOString(),
  }));

  return { intervals: mergedIso, isFullDayBlocked: coversWhole };
}

/* ---------- small UI components ---------- */
function BookingLegend() {
  return (
    <div className="book-legend" aria-label="Calendar legend">
      <span className="book-legend__item">
        <span className="book-legend__swatch book-legend__swatch--available" />
        Available
      </span>
      <span className="book-legend__item">
        <span className="book-legend__swatch book-legend__swatch--blocked" />
        Blocked / Fully Booked
      </span>
      <span className="book-legend__item">
        <span className="book-legend__swatch book-legend__swatch--selected" />
        Selected
      </span>
    </div>
  );
}

function ErrorBanner({ children }) {
  return (
    <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-sm">
      {children}
    </div>
  );
}

function InfoBanner({ tone = "amber", children }) {
  const tones = {
    amber: "bg-amber-50 text-amber-800 border-amber-200",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };
  return (
    <div className={`p-3 rounded-xl border text-sm ${tones[tone]}`}>
      {children}
    </div>
  );
}

function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse rounded-xl bg-gray-100 ${className}`} />
  );
}

function BookSlotsSkeleton() {
  return (
    <>
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="book-time-slot book-time-slot--skeleton"
          aria-hidden
        />
      ))}
    </>
  );
}

/* ---------- main component ---------- */
export default function LumosAppointmentPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState(null);
  const [error, setError] = useState(null);

  const [availabilityRange, setAvailabilityRange] = useState(null);
  const blockedSlots = useBlockedSlotStore((s) => s.blockedSlots);
  const fetchBlockedSlots = useBlockedSlotStore((s) => s.fetchBlockedSlots);

  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [slotTimeTick, setSlotTimeTick] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // require user to actively choose a slot for reschedule/reassign
  const [selectedSlotTouched, setSelectedSlotTouched] = useState(false);

  const [selectedService, setSelectedService] = useState("");
  const [otherServiceNotes, setOtherServiceNotes] = useState("");
  const [selectedMode, setSelectedMode] = useState("");
  const [serviceOpen, setServiceOpen] = useState(false);
  const serviceSelectRef = useRef(null);
  const [bookingMsg, setBookingMsg] = useState(null);
  const [bookingErr, setBookingErr] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [guestModalOpen, setGuestModalOpen] = useState(false);
  const guestResolveRef = useRef(null);
  const [successPopup, setSuccessPopup] = useState(null);

  const [availabilityMap, setAvailabilityMap] = useState({});
  const [calendarFetching, setCalendarFetching] = useState(false);

  const token = localStorage.getItem("token");

  const slotsSectionRef = useRef(null);
  const slotsFetchAbortRef = useRef(null);
  const availabilityMapRef = useRef({});

  // existing reschedule flow:
  const rescheduleAppointment = location?.state?.rescheduleAppointment || null;

  // NEW: admin reassign flow:
  const adminReassign = location?.state?.adminReassign === true;
  const reassignAppointment = location?.state?.reassignAppointment || null;

  // Turnstile related
  const [turnstileToken, setTurnstileToken] = useState(null);
  const turnstileWidgetRef = useRef(null);
  const rawSiteKey =
    import.meta.env.VITE_CLOUDFLARE_TURNSTILE_SITEKEY ||
    process.env.REACT_APP_CLOUDFLARE_TURNSTILE_SITEKEY ||
    null;
  const turnstileSiteKey = rawSiteKey ? rawSiteKey.trim() : null;

  function dismissSuccessPopup() {
    const afterClose = successPopup?.afterClose;
    setSuccessPopup(null);
    afterClose?.();
  }

  // For UI: compute the old slot label from either rescheduleAppointment or reassignAppointment
  const oldIso = extractOldSlotIso(
    rescheduleAppointment || reassignAppointment
  );
  const oldSlotLabel = oldIso ? formatFullDateTime(oldIso) : null;

  // Align a given ISO datetime to the nearest slot boundary (round down)
  // e.g. 10:17 with slotMinutes=30 -> 10:00. Alignment is computed relative to local day start.
  function alignToSlotStart(iso, slotMinutes) {
    const d = new Date(iso);
    // compute minutes since local midnight
    const midnight = new Date(d);
    midnight.setHours(0, 0, 0, 0);
    const minsSinceMidnight = Math.floor((d - midnight) / 60000);
    const slotIndex = Math.floor(minsSinceMidnight / slotMinutes);
    const aligned = new Date(
      midnight.getTime() + slotIndex * slotMinutes * 60000
    );
    return aligned;
  }

  // Split interval [startIso, endIso) into slot-sized chunks aligned to slot boundaries.
  // If end isn't exactly on a boundary we still create only full slots that fit wholly inside the interval.
  function splitIntoSlotChunks(startIso, endIso, slotMinutes) {
    if (!startIso || !endIso) return [];
    const startRaw = new Date(startIso);
    const endRaw = new Date(endIso);
    if (Number.isNaN(startRaw.getTime()) || Number.isNaN(endRaw.getTime()))
      return [];

    // Align start to slot boundary (round DOWN)
    let cursor = alignToSlotStart(startRaw.toISOString(), slotMinutes);
    if (cursor < startRaw) {
      const maybeNext = new Date(cursor.getTime() + slotMinutes * 60000);
      if (maybeNext <= startRaw) {
        cursor = maybeNext;
      } else {
        const slotEnd = new Date(cursor.getTime() + slotMinutes * 60000);
        if (slotEnd <= startRaw) {
          cursor = new Date(cursor.getTime() + slotMinutes * 60000);
        }
      }
    }

    const chunks = [];
    while (true) {
      const next = new Date(cursor.getTime() + slotMinutes * 60000);
      if (next > endRaw) break;
      chunks.push({
        start: cursor.toISOString(),
        end: next.toISOString(),
      });
      cursor = next;
    }
    return chunks;
  }

  useEffect(() => {
    const timer = setInterval(() => setSlotTimeTick((t) => t + 1), 60_000);
    return () => clearInterval(timer);
  }, []);

  const unifiedSlots = useMemo(() => {
    return getDisplaySlots(availableSlots);
  }, [availableSlots, slotTimeTick]);

  // Turnstile script loader (unchanged)
  useEffect(() => {
    if (!turnstileSiteKey) {
      console.warn("Turnstile sitekey missing — widget will not be shown.");
      return;
    }

    let mounted = true;
    let attempts = 0;
    const maxAttempts = 8;
    const attemptIntervalMs = 300;
    let widgetId = null;

    function renderWidgetIfReady() {
      attempts += 1;
      const targetEl = document.getElementById("cf-turnstile");
      if (!targetEl) {
        if (attempts < maxAttempts && mounted) {
          setTimeout(renderWidgetIfReady, attemptIntervalMs);
        } else {
          console.warn(
            "Turnstile: target element #cf-turnstile not found after retries."
          );
        }
        return;
      }

      if (!window.turnstile) {
        if (attempts < maxAttempts && mounted) {
          setTimeout(renderWidgetIfReady, attemptIntervalMs);
        } else {
          console.warn("Turnstile script not loaded after retries.");
        }
        return;
      }

      try {
        const already = targetEl.getAttribute("data-turnstile-rendered");
        if (already) {
          turnstileWidgetRef.current = already;
          return;
        }

        const wid = window.turnstile.render(targetEl, {
          sitekey: turnstileSiteKey,
          theme: "light",
          callback: (token) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(null),
        });

        if (wid !== undefined && wid !== null) {
          targetEl.setAttribute("data-turnstile-rendered", String(wid));
          turnstileWidgetRef.current = wid;
        }
      } catch (e) {
        console.warn("Turnstile render failed (exception):", e);
      }
    }

    if (
      !document.querySelector(
        'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
      )
    ) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      script.onload = () => {
        if (mounted) renderWidgetIfReady();
      };
      script.onerror = () =>
        console.warn("Failed to load Turnstile script (network/adblock).");
      document.head.appendChild(script);
    } else {
      renderWidgetIfReady();
    }

    return () => {
      mounted = false;
      try {
        if (turnstileWidgetRef.current && window.turnstile) {
          if (window.turnstile.remove) {
            window.turnstile.remove(turnstileWidgetRef.current);
          } else {
            window.turnstile.reset(turnstileWidgetRef.current);
          }
        }
        turnstileWidgetRef.current = null;
        const target = document.getElementById("cf-turnstile");
        if (target) {
          target.removeAttribute("data-turnstile-rendered");
        }
      } catch (e) { }
    };
  }, [turnstileSiteKey]);

  function resetTurnstileWidget() {
    try {
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetRef.current);
        setTurnstileToken(null);
      } else {
        setTurnstileToken(null);
      }
    } catch (e) {
      console.warn("Failed to reset turnstile widget:", e);
      setTurnstileToken(null);
    }
  }

  /** Fresh token from widget (avoids stale token after confirm dialog) */
  function getTurnstileTokenForSubmit() {
    if (!turnstileSiteKey) return null;
    try {
      const wid = turnstileWidgetRef.current;
      if (wid != null && window.turnstile?.getResponse) {
        const live = window.turnstile.getResponse(wid);
        if (live) return live;
      }
    } catch (e) {
      console.warn("Turnstile getResponse failed:", e);
    }
    return turnstileToken;
  }

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${BACKEND}/api/patient/doctors/${id}`, {
          signal: controller.signal,
        });

        const json = await res.json();
        if (!res.ok || json.status === "error") {
          throw new Error(json.message || `Failed to load doctor`);
        }

        setDoctor(json.data);
        setAvailabilityRange(json?.data?.availabilityRange || null);
      } catch (e) {
        if (e?.name !== "AbortError") {
          setError(e?.message || "Failed to load doctor");
        }
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (!id) return;
    fetchBlockedSlots(id).catch(() => { });
  }, [id, fetchBlockedSlots]);

  const dayMetaForDate = useCallback(
    (date) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const local = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      local.setHours(0, 0, 0, 0);

      let selectable = true;
      let isBlocked = false;
      let isUnavailable = false;
      const isPast = local < today;

      if (isPast) selectable = false;

      if (availabilityRange) {
        const s = availabilityRange?.startDate
          ? new Date(availabilityRange.startDate)
          : null;
        const e = availabilityRange?.endDate
          ? new Date(availabilityRange.endDate)
          : null;

        if (s) {
          const sClone = new Date(s);
          sClone.setHours(0, 0, 0, 0);
          if (local < sClone) {
            selectable = false;
            isUnavailable = true;
          }
        }
        if (e) {
          const eClone = new Date(e);
          eClone.setHours(23, 59, 59, 999);
          if (local > eClone) {
            selectable = false;
            isUnavailable = true;
          }
        }

        const excluded = availabilityRange?.excludedWeekdays || [];
        if (excluded.includes(local.getDay())) {
          selectable = false;
          isUnavailable = true;
        }
      }

      const ymd = ymdLocal(local);
      const blockMeta = getBlockedMetaForDate(blockedSlots, ymd);
      const isFullDayBlocked = blockMeta.isFullDayBlocked;
      const isPartiallyBlocked = !isFullDayBlocked && blockMeta.intervals.length > 0;

      if (isFullDayBlocked) {
        selectable = false;
        isBlocked = true;
      }

      const entry = availabilityMap[ymd];
      const availableCount = entry?.availableCount ?? 0;
      const hasAvailability = availableCount > 0;

      const partiallyBlockedNoSlots =
        isPartiallyBlocked && entry?.fetched && availableCount === 0;

      const fullyBooked =
        entry?.fetched &&
        availableCount === 0 &&
        !isBlocked &&
        !isPartiallyBlocked &&
        !isUnavailable &&
        !isPast;

      if (partiallyBlockedNoSlots || fullyBooked) {
        selectable = false;
      }

      return {
        ymd,
        isPast,
        selectable: selectable && !isBlocked && !isUnavailable,
        isBlocked,
        isPartiallyBlocked,
        isUnavailable,
        hasAvailability,
        availableCount,
        fullyBooked,
        partiallyBlockedNoSlots,
        blockedIntervals: blockMeta.intervals,
      };
    },
    [availabilityRange, blockedSlots, availabilityMap]
  );

  const monthCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const first = new Date(year, month, 1);
    const startWeekday = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;
    const gridStart = new Date(year, month, 1 - startWeekday);

    return Array.from({ length: totalCells }, (_, i) => {
      const date = new Date(
        gridStart.getFullYear(),
        gridStart.getMonth(),
        gridStart.getDate() + i
      );
      const inMonth = date.getMonth() === month;
      return { date, inMonth, ymd: ymdLocal(date) };
    });
  }, [viewMonth]);

  const minMonthIndex = useMemo(() => monthIndex(new Date()), []);
  const maxMonthIndex = useMemo(() => {
    if (availabilityRange?.endDate) {
      return monthIndex(new Date(availabilityRange.endDate));
    }
    return monthIndex(new Date()) + 3;
  }, [availabilityRange]);

  const canPrevMonth = monthIndex(viewMonth) > minMonthIndex;
  const canNextMonth = monthIndex(viewMonth) < maxMonthIndex;

  function goPrevMonth() {
    if (!canPrevMonth) return;
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  }

  function goNextMonth() {
    if (!canNextMonth) return;
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));
  }

  const fetchSlots = useCallback(
    async (
      dateObj,
      { clearSlots = false, resetSelection = true, skipIfCached = false } = {}
    ) => {
      const ymd = ymdLocal(dateObj);
      const cached = availabilityMapRef.current[ymd];

      if (skipIfCached && cached?.fetched && Array.isArray(cached.slots)) {
        setAvailableSlots(cached.slots);
        setSlotsError(null);
        setSlotsLoading(false);
        return;
      }

      slotsFetchAbortRef.current?.abort();
      const controller = new AbortController();
      slotsFetchAbortRef.current = controller;

      setSlotsLoading(true);
      setSlotsError(null);
      if (clearSlots) setAvailableSlots([]);
      if (resetSelection) {
        setSelectedSlot(null);
        setSelectedSlotTouched(false);
      }

      try {
        const res = await fetch(
          `${BACKEND}/api/appointment/available-slots/${id}/${ymd}`,
          { signal: controller.signal }
        );

        const json = await res.json();

        if (!res.ok) {
          throw new Error(json?.message || "Failed to load slots");
        }

        const slots = Array.isArray(json?.data) ? json.data : [];
        setAvailableSlots(slots);
        setAvailabilityMap((prev) => {
          const next = {
            ...prev,
            [ymd]: {
              fetched: true,
              availableCount: countBookableAvailableSlots(slots),
              slots,
            },
          };
          availabilityMapRef.current = next;
          return next;
        });
      } catch (e) {
        if (e?.name === "AbortError") return;
        setSlotsError(e?.message || "Failed to load slots");
      } finally {
        if (!controller.signal.aborted) {
          setSlotsLoading(false);
        }
      }
    },
    [id]
  );

  useEffect(() => {
    availabilityMapRef.current = availabilityMap;
  }, [availabilityMap]);

  useEffect(() => {
    if (!serviceOpen) return;

    const handleMouseDown = (e) => {
      const target = e?.target;
      if (!serviceSelectRef.current) return;
      if (target && serviceSelectRef.current.contains(target)) return;
      setServiceOpen(false);
    };

    const handleKeyDown = (e) => {
      if (e?.key === "Escape") setServiceOpen(false);
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [serviceOpen]);

  useEffect(() => {
    if (!selectedDate) return;
    fetchSlots(selectedDate, {
      clearSlots: false,
      resetSelection: true,
      skipIfCached: true,
    });
  }, [selectedDate, fetchSlots]);

  useEffect(() => {
    const appointment = reassignAppointment || rescheduleAppointment;
    if (!appointment) return;

    if (appointment.symptoms) {
      const parsed = parseServiceFromSymptoms(appointment.symptoms);
      setSelectedService(parsed.service);
      setOtherServiceNotes(parsed.otherNotes);
    }

    if (appointment.mode) {
      const normalizedMode = MODE_OPTIONS.find(
        (m) =>
          m.value === appointment.mode ||
          (appointment.mode === "offline" && m.value === "In Person") ||
          (appointment.mode === "online" && m.value === "Video Call")
      );
      setSelectedMode(normalizedMode?.value || "");
    }

    const startIso =
      appointment.slotStartIso ||
      appointment.start ||
      appointment.slot?.start ||
      null;
    const endIso =
      appointment.slotEndIso ||
      appointment.end ||
      appointment.slot?.end ||
      null;
    if (startIso) {
      const s = new Date(startIso);
      const e = endIso ? new Date(endIso) : null;
      setSelectedDate(new Date(s.getFullYear(), s.getMonth(), s.getDate()));
      setSelectedSlot(
        e
          ? { start: s.toISOString(), end: e.toISOString() }
          : { start: s.toISOString(), end: null }
      );
      setSelectedSlotTouched(false);
    } else if (appointment.date) {
      setSelectedDate(new Date(appointment.date));
      setSelectedSlot(null);
      setSelectedSlotTouched(false);
    }
  }, [reassignAppointment, rescheduleAppointment]);

  function formatFullDate(dateObj) {
    const d = new Date(dateObj);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const handleSelectDate = useCallback((date) => {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    setSelectedDate(next);
    setViewMonth(startOfMonth(next));
  }, []);

  function handleCalendarConfirm() {
    if (!selectedDate) return;
    slotsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function collectGuestDetails() {
    return new Promise((resolve) => {
      guestResolveRef.current = resolve;
      setGuestModalOpen(true);
    });
  }

  function handleGuestModalSubmit(details) {
    setGuestModalOpen(false);
    guestResolveRef.current?.(details);
    guestResolveRef.current = null;
  }

  function handleGuestModalCancel() {
    setGuestModalOpen(false);
    guestResolveRef.current?.(null);
    guestResolveRef.current = null;
  }

  async function submitBooking(e) {
    e.preventDefault();
    setBookingMsg(null);
    setBookingErr(null);

    const isReschedule = !!rescheduleAppointment && !adminReassign;
    const isReassign = adminReassign && !!reassignAppointment;
    const needsAuth = isReschedule || isReassign;

    if (needsAuth && !token) {
      await Swal.fire({
        icon: "info",
        title: "Please Log In.",
        text: "You must be logged in to reschedule or reassign an appointment.",
        confirmButtonText: "Login",
        allowOutsideClick: false,
      });
      navigate("/login", { replace: true });
      return;
    }

    if (!selectedSlot) {
      setBookingErr("Please select a slot.");
      return;
    }

    if (!isSlotStartBookable(selectedSlot.start)) {
      setBookingErr(
        "Appointments must be booked at least 1 hour in advance. Please choose a later slot."
      );
      return;
    }

    if ((isReschedule || isReassign) && !selectedSlotTouched) {
      setBookingErr("Please select a new slot to continue.");
      return;
    }

    if (!selectedService) {
      setBookingErr("Please select a service.");
      return;
    }

    if (selectedService === OTHER_SERVICE_VALUE && !otherServiceNotes.trim()) {
      setBookingErr("Please describe your service in the text area.");
      return;
    }

    if (!selectedMode) {
      setBookingErr("Please select a mode.");
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      await Swal.fire({
        icon: "info",
        title: "Human verification required",
        text: "Please complete the Cloudflare verification (the widget below) and try again.",
      });
      resetTurnstileWidget();
      return;
    }

    let guestDetails = null;
    if (!isReschedule && !isReassign) {
      guestDetails = await collectGuestDetails();
      if (!guestDetails) return;
    }

    const dateLabel = formatFullDate(selectedDate);
    const timeLabel = formatSlotTime12h(selectedSlot.start);
    const confirmHtml = isReassign
      ? `Reassign appointment to ${resourcePersonTitle(doctor?.name) || id} on ${dateLabel}<br>at ${timeLabel}?`
      : isReschedule
        ? `Reschedule the appointment to ${dateLabel}<br>at ${timeLabel}?`
        : `Book an appointment on ${dateLabel}<br>at ${timeLabel}?`;

    const confirmation = await Swal.fire({
      title: isReassign
        ? "Confirm Reassign?"
        : isReschedule
          ? "Confirm Reschedule?"
          : "Confirm Booking?",
      html: confirmHtml,
      showCancelButton: true,
      confirmButtonText: isReassign
        ? "Yes, reassign"
        : isReschedule
          ? "Yes, reschedule"
          : "Yes, book",
      cancelButtonText: "No, cancel",
      confirmButtonColor: "#059669",
      customClass: {
        confirmButton: "swal-round-btn",
        cancelButton: "swal-round-btn",
      },
      buttonsStyling: false,
      width: "520px",
      padding: "1.5rem",
      allowOutsideClick: () => !Swal.isLoading(),
    });

    if (!confirmation || !confirmation.isConfirmed) return;

    const submitTurnstileToken = getTurnstileTokenForSubmit();
    if (turnstileSiteKey && !submitTurnstileToken) {
      await Swal.fire({
        icon: "info",
        title: "Verification expired",
        text: "Please complete the Cloudflare check again, then confirm booking.",
      });
      resetTurnstileWidget();
      return;
    }

    const finalSymptoms =
      buildServiceSymptoms(selectedService, otherServiceNotes) ||
      rescheduleAppointment?.symptoms ||
      reassignAppointment?.symptoms ||
      "";

    try {
      setBookingLoading(true);

      if (isReassign) {
        const candidates = [
          `${BACKEND}/api/admin/appointments/${reassignAppointment._id}/reassign`,
          `${BACKEND}/api/appointment/${reassignAppointment._id}/reassign`,
          `${BACKEND}/api/appointment/reassign/${reassignAppointment._id}`,
          `${BACKEND}/api/admin/appointments/${reassignAppointment._id}/move`,
        ];

        const body = {
          newDoctorId: id,
          date: ymdLocal(selectedDate),
          slotStartIso: selectedSlot.start,
          slotEndIso: selectedSlot.end,
          symptoms: finalSymptoms,
          mode: selectedMode,
        };

        if (submitTurnstileToken) body.turnstileToken = submitTurnstileToken;

        const res = await tryEndpoints(candidates, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        });

        if (!res.ok) {
          if (
            String(res.lastErr || "")
              .toLowerCase()
              .includes("verification")
          ) {
            resetTurnstileWidget();
          }
          throw new Error(res.lastErr || "Reassign failed");
        }

        await Swal.fire({
          icon: "success",
          title: "Reassigned",
          text: "Appointment reassigned successfully.",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate(-1);
        return;
      }

      if (isReschedule) {
        const res = await fetch(
          `${BACKEND}/api/appointment/reschedule/${rescheduleAppointment._id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              date: ymdLocal(selectedDate),
              slotStartIso: selectedSlot.start,
              slotEndIso: selectedSlot.end,
              symptoms: finalSymptoms,
              mode: selectedMode,
              ...(submitTurnstileToken ? { turnstileToken: submitTurnstileToken } : {}),
            }),
          }
        );

        const json = await res.json();
        if (!res.ok) {
          if (
            res.status === 403 &&
            String(json?.message || "")
              .toLowerCase()
              .includes("verification")
          ) {
            resetTurnstileWidget();
          }
          throw new Error(json?.message || "Reschedule failed");
        }

        setSuccessPopup({
          variant: "rescheduled",
          dateLabel: formatAppointmentCelebrationDate(selectedSlot.start),
          timeLabel: formatAppointmentCelebrationTime(selectedSlot.start),
          locationLabel: getAppointmentLocationLabel(selectedMode),
          afterClose: () => navigate(-1),
        });
        return;
      }

      {
        const res = await fetch(`${BACKEND}/api/appointment/guest-book`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: guestDetails.name,
            email: guestDetails.email,
            phone: guestDetails.phone,
            doctorId: id,
            date: ymdLocal(selectedDate),
            slotStartIso: selectedSlot.start,
            slotEndIso: selectedSlot.end,
            symptoms: finalSymptoms,
            mode: selectedMode,
            ...(submitTurnstileToken ? { turnstileToken: submitTurnstileToken } : {}),
          }),
        });

        const json = await res.json();

        if (!res.ok) {
          if (
            res.status === 403 &&
            (String(json?.message || "")
              .toLowerCase()
              .includes("verification") ||
              Array.isArray(json?.errorCodes))
          ) {
            resetTurnstileWidget();
            throw new Error(json?.message || "Verification failed");
          }

          throw new Error(json?.message || "Booking failed");
        }

        setSuccessPopup({
          variant: "booked",
          dateLabel: formatAppointmentCelebrationDate(selectedDate),
          timeLabel: formatAppointmentCelebrationTime(selectedSlot.start),
          locationLabel: getAppointmentLocationLabel(selectedMode),
          afterClose: () => {
            navigate(RESOURCE_PERSONS_PATH);
            setSelectedService("");
            setOtherServiceNotes("");
            setSelectedMode("");
          },
        });
        setSelectedSlot(null);
        setSelectedSlotTouched(false);
        fetchSlots(selectedDate, { clearSlots: true });
        setAvailabilityMap((m) => ({
          ...m,
          [ymdLocal(selectedDate)]: { fetched: false },
        }));
        if (turnstileSiteKey) {
          resetTurnstileWidget();
        }
      }
    } catch (err) {
      const msg = err?.message || "Operation failed";
      setBookingErr(msg);

      if (msg.includes("Locked for online booking")) {
        await Swal.fire({
          icon: "info",
          title: "Online Booking Locked",
          html: `
        Your account is Locked for online booking due to repeated cancellations/reschedules.
        Please contact the support team for further assistance.
        <div style="margin-top:10px; font-size:0.9em; color:#374151;">
          Call: <strong>+91 9148080000</strong><br/>
          Email: <strong>india.lumos@gmail.com</strong>
        </div>
      `,
          showCloseButton: true,
          showCancelButton: false,
          confirmButtonText: "OK",
          width: 520,
        });
      } else {
        await Swal.fire({
          icon: "error",
          title: "Regarding Appointment Booking",
          text: msg || "Something went wrong",
        });
      }
    } finally {
      setBookingLoading(false);
    }
  }

  const selectedMeta = selectedDate
    ? getBlockedMetaForDate(blockedSlots, ymdLocal(selectedDate))
    : { intervals: [], isFullDayBlocked: false };

  const noSlotsButPartiallyBlocked =
    !slotsLoading &&
    !slotsError &&
    selectedMeta &&
    Array.isArray(selectedMeta.intervals) &&
    selectedMeta.intervals.length > 0 &&
    !selectedMeta.isFullDayBlocked &&
    countBookableAvailableSlots(availableSlots) === 0;

  useEffect(() => {
    if (!doctor || !monthCells.length) return;

    let cancelled = false;
    const selectedYmd = ymdLocal(selectedDate);
    const PREFETCH_BATCH_SIZE = 4;

    const prefetchDay = async (ymd) => {
      if (availabilityMapRef.current[ymd]?.fetched) return;

      try {
        const res = await fetch(
          `${BACKEND}/api/appointment/available-slots/${id}/${ymd}`
        );
        const json = await res.json();
        const slots = Array.isArray(json?.data) ? json.data : [];
        if (cancelled) return;

        setAvailabilityMap((prev) => {
          if (prev[ymd]?.fetched) return prev;
          const next = {
            ...prev,
            [ymd]: {
              fetched: true,
              availableCount: countBookableAvailableSlots(slots),
              slots,
            },
          };
          availabilityMapRef.current = next;
          return next;
        });
      } catch {
        /* ignore prefetch errors */
      }
    };

    const run = async () => {
      const daysToPrefetch = monthCells
        .filter((cell) => cell.inMonth)
        .map((cell) => cell.date)
        .filter((date) => {
          const meta = dayMetaForDate(date);
          return meta.selectable && !availabilityMapRef.current[meta.ymd]?.fetched;
        })
        .map((date) => ymdLocal(date))
        .filter((ymd) => ymd !== selectedYmd);

      if (!daysToPrefetch.length) return;

      setCalendarFetching(true);
      try {
        for (let i = 0; i < daysToPrefetch.length; i += PREFETCH_BATCH_SIZE) {
          if (cancelled) break;
          const batch = daysToPrefetch.slice(i, i + PREFETCH_BATCH_SIZE);
          await Promise.allSettled(batch.map(prefetchDay));
        }
      } finally {
        if (!cancelled) setCalendarFetching(false);
      }
    };

    const timer = setTimeout(run, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [doctor, monthCells, id, selectedDate, dayMetaForDate]);

  if (loading) {
    return (
      <div className="lumos-appointment-surface book-appointment-page min-h-screen flex flex-col">
        <Header />
        <div className={`${BOOK_APPOINTMENT_PAGE_CONTAINER} py-6 flex-1`}>
          <Skeleton className="h-10 w-24 mb-6" />
          <Skeleton className="h-36 mb-6 rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-96 rounded-2xl" />
            <Skeleton className="h-96 rounded-2xl" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${BOOK_APPOINTMENT_PAGE_CONTAINER} py-8`}>
        <ErrorBanner>{error}</ErrorBanner>
        <Link
          to={RESOURCE_PERSONS_PATH}
          className="inline-flex mt-4 px-4 py-2 rounded-full bg-white ring-1 ring-blue-200 text-blue-900 hover:bg-blue-50">
          Back
        </Link>
      </div>
    );
  }

  if (!doctor) return null;

  const canSubmit =
    !!selectedSlot &&
    isSlotStartBookable(selectedSlot.start) &&
    (!(rescheduleAppointment || reassignAppointment) || selectedSlotTouched);

  const appointmentForMeta = reassignAppointment || rescheduleAppointment;
  const patientName =
    appointmentForMeta?.patientId?.name ||
    appointmentForMeta?.patient?.name ||
    appointmentForMeta?.patientName ||
    "Client";

  const headerTitle = adminReassign
    ? `Reassign: ${patientName} → ${resourcePersonTitle(doctor.name)}`
    : rescheduleAppointment
      ? `Reschedule: ${patientName}`
      : "Book an Appointment";

  const headerSubtitle = adminReassign
    ? `Current slot : ${oldSlotLabel || "—"}. Choose a new slot.`
    : rescheduleAppointment
      ? `Current slot: ${oldSlotLabel || "—"}. Select a new slot.`
      : "Pick a date and time to proceed.";

  const showPhoto = hasRealProfilePhoto(doctor.profileImage);
  const expLabel =
    doctor.experience != null && doctor.experience !== ""
      ? `${doctor.experience} yrs Experience`
      : null;

  const confirmLabel = adminReassign
    ? "Reassign"
    : rescheduleAppointment
      ? "Reschedule"
      : "Confirm Booking";

  const confirmLoadingLabel = adminReassign
    ? "Reassigning…"
    : rescheduleAppointment
      ? "Rescheduling…"
      : "Booking…";

  return (
    <div className="lumos-appointment-surface book-appointment-page min-h-screen flex flex-col">
      <Header />
      <div
        className={`book-appointment-page__content ${BOOK_APPOINTMENT_PAGE_CONTAINER} py-4 sm:py-6 lg:py-8 flex-1`}>
        <PageBackButton
          className="book-appointment-page__back mb-4 sm:mb-5"
          onClick={() => navigate(-1)}
        />

        <div className="book-doctor-card">
          <div className="book-doctor-card__avatar-wrap">
            {showPhoto ? (
              <img
                src={getImageUrl(doctor.profileImage, doctor.name)}
                alt={doctor.name}
                className="book-doctor-card__avatar"
              />
            ) : (
              <span className="book-doctor-card__avatar-fallback" aria-hidden>
                {doctorInitials(doctor.name)}
              </span>
            )}
          </div>

          <div className="book-doctor-card__body">
            <div className="book-doctor-card__name-row">
              <h1 className="book-doctor-card__name">{resourcePersonTitle(doctor.name)}</h1>
              <BadgeCheck className="book-doctor-card__verified h-5 w-5" aria-label="Verified" />
            </div>
            <p className="book-doctor-card__meta">
              <span>
                {doctor.leadership || doctor.qualification || ""}
                {expLabel && (doctor.leadership || doctor.qualification) ? ` | ${expLabel}` : expLabel || ""}
              </span>
            </p>
          </div>

          <div className="book-doctor-card__brand">
            <img src="/images/lumos-logo.png" alt="LUMOS" />
          </div>
        </div>

        <div className="book-appointment-layout">
          <section className="book-panel book-panel--calendar" aria-labelledby="availability-heading">
            <div className="book-panel__head book-panel__head--calendar">
              <h2 id="availability-heading" className="book-panel__title">
                Availability
              </h2>
              <BookingLegend />
            </div>
            <div className="book-panel__body">
              <div className="book-cal-card">
                <div className="book-cal-card__toolbar">
                  <button
                    type="button"
                    className="book-cal-card__nav"
                    onClick={goPrevMonth}
                    disabled={!canPrevMonth}
                    aria-label="Previous month">
                    <ChevronLeft className="h-4 w-4" aria-hidden />
                  </button>
                  <p className="book-cal-card__month">{formatMonthYear(viewMonth)}</p>
                  <button
                    type="button"
                    className="book-cal-card__nav"
                    onClick={goNextMonth}
                    disabled={!canNextMonth}
                    aria-label="Next month">
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>

                <CalendarGrid
                  monthCells={monthCells}
                  selectedDate={selectedDate}
                  onSelectDate={handleSelectDate}
                  dayMetaForDate={dayMetaForDate}
                />

                <button
                  type="button"
                  className="book-cal-card__select"
                  disabled={!selectedDate}
                  onClick={handleCalendarConfirm}>
                  Select
                </button>
              </div>
            </div>
          </section>

          <section className="book-panel book-panel--booking" aria-labelledby="booking-heading">
            <div className="book-panel__head">
              <div>
                <div className="book-panel__title-row">
                  <Calendar className="book-panel__title-icon h-5 w-5" aria-hidden />
                  <h2 id="booking-heading" className="book-panel__title">
                    {headerTitle}
                  </h2>
                </div>
                <p className="book-panel__subtitle">{headerSubtitle}</p>
              </div>
            </div>

            <div className="book-panel__body">
              <form onSubmit={submitBooking}>
                <div ref={slotsSectionRef} className="book-slots-area">
                  <div className="book-date-field">
                    <Calendar className="book-date-field__icon h-5 w-5" aria-hidden />
                    <span className="book-date-field__text">
                      {selectedDate
                        ? formatSelectedDateLong(selectedDate)
                        : "Select a date"}
                    </span>
                    {selectedDate && (
                      <Check className="book-date-field__check h-5 w-5" aria-hidden />
                    )}
                  </div>

                  <div className="book-slots-messages">
                    {slotsError && <ErrorBanner>{slotsError}</ErrorBanner>}
                    {!slotsLoading &&
                      !slotsError &&
                      unifiedSlots.length === 0 && (
                        <>
                          {selectedMeta.isFullDayBlocked ? (
                            <ErrorBanner>
                              This resource person has blocked this date — no appointments can be
                              booked. If you think this is an error, please contact
                              support.
                            </ErrorBanner>
                          ) : noSlotsButPartiallyBlocked ? (
                            <ErrorBanner>
                              Partially blocked — the available time ranges are fully
                              booked for this date. Please choose another date or
                              contact support.
                            </ErrorBanner>
                          ) : selectedMeta.intervals &&
                            selectedMeta.intervals.length > 0 ? (
                            <InfoBanner tone="emerald">
                              Partially blocked: some time ranges are unavailable.
                              Available slots (if any) are shown below.
                            </InfoBanner>
                          ) : (
                            <InfoBanner>No available slots for this date.</InfoBanner>
                          )}
                        </>
                      )}
                  </div>

                  {selectedDate && (
                    <>
                      <p className="book-time-label">Select Time</p>
                      <div
                        className={`book-time-grid-wrap ${slotsLoading ? "book-time-grid-wrap--loading" : ""}`}
                        aria-busy={slotsLoading}>
                        {slotsLoading && unifiedSlots.length > 0 && (
                          <div
                            className="book-time-grid-overlay"
                            aria-hidden
                          />
                        )}
                        <div className="book-time-grid">
                          {slotsLoading && unifiedSlots.length === 0 ? (
                            <BookSlotsSkeleton />
                          ) : unifiedSlots.length === 0 ? (
                            <p className="book-slots-empty">No slots for this date.</p>
                          ) : (
                            unifiedSlots.map((slotItem) => {
                              const isSel =
                                selectedSlot &&
                                selectedSlot.start === slotItem.start &&
                                selectedSlot.end === slotItem.end;
                              const timeLabel = formatSlotTime12h(slotItem.start);
                              const slotClass = [
                                "book-time-slot",
                                isSel ? "book-time-slot--selected" : "",
                              ]
                                .filter(Boolean)
                                .join(" ");

                              if (slotItem.clickable) {
                                return (
                                  <button
                                    key={`av-${slotItem.start}`}
                                    type="button"
                                    onClick={() => {
                                      setSelectedSlot(slotItem.raw);
                                      setSelectedSlotTouched(true);
                                    }}
                                    className={slotClass}
                                    aria-label={`${timeLabel}, ${formatLocalTime(slotItem.start)} to ${formatLocalTime(slotItem.end)}`}
                                    aria-pressed={isSel}>
                                    {timeLabel}
                                  </button>
                                );
                              }

                              return (
                                <button
                                  key={`${slotItem.type}-${slotItem.start}`}
                                  type="button"
                                  disabled
                                  className="book-time-slot book-time-slot--expired"
                                  aria-label={`${timeLabel}, unavailable`}>
                                  {timeLabel}
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <label htmlFor="booking-service" className="book-symptoms-label">
                  Select a Service
                </label>

                {(() => {
                  const selectedServiceOption =
                    SERVICE_OPTIONS.find((s) => s.value === selectedService) ||
                    null;

                  return (
                    <div ref={serviceSelectRef} className="book-service-select">
                      <button
                        type="button"
                        id="booking-service"
                        className="book-service-trigger"
                        aria-haspopup="listbox"
                        aria-expanded={serviceOpen}
                        onClick={() => setServiceOpen((v) => !v)}>
                        <div className="book-service-trigger__left">
                          {selectedServiceOption ? (
                            <>
                              <span
                                className="book-service-icon"
                                style={{
                                  backgroundColor: selectedServiceOption.iconBg,
                                  color: selectedServiceOption.iconColor,
                                }}>
                                <selectedServiceOption.Icon size={18} />
                              </span>
                              <span className="book-service-trigger__value">
                                {selectedServiceOption.title}
                              </span>
                            </>
                          ) : (
                            <span className="book-service-placeholder">
                              Choose a service
                            </span>
                          )}
                        </div>

                        <ChevronDown
                          size={18}
                          className={`book-service-chevron ${serviceOpen ? "book-service-chevron--open" : ""
                            }`}
                        />
                      </button>

                      {serviceOpen && (
                        <div className="book-service-menu" role="listbox">
                          {SERVICE_OPTIONS.map((s) => {
                            const isSelected = selectedService === s.value;
                            return (
                              <button
                                key={s.value}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`book-service-option ${isSelected ? "book-service-option--selected" : ""
                                  }`}
                                onClick={() => {
                                  setSelectedService(s.value);
                                  if (s.value !== OTHER_SERVICE_VALUE) {
                                    setOtherServiceNotes("");
                                  }
                                  setServiceOpen(false);
                                }}>
                                <span
                                  className="book-service-icon"
                                  style={{
                                    backgroundColor: s.iconBg,
                                    color: s.iconColor,
                                  }}>
                                  <s.Icon size={16} />
                                </span>
                                <span className="book-service-option__text">
                                  <span className="book-service-option__title">
                                    {s.title}
                                  </span>
                                  <span className="book-service-option__desc">
                                    {s.description}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                <fieldset className="book-mode-fieldset">
                  <legend className="book-symptoms-label book-mode-label">
                    Select a Mode
                  </legend>
                  <div className="book-mode-grid" role="radiogroup" aria-label="Meeting mode">
                    {MODE_OPTIONS.map((m) => {
                      const isSelected = selectedMode === m.value;
                      return (
                        <button
                          key={m.value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          className={`book-mode-option ${isSelected ? "book-mode-option--selected" : ""}`}
                          onClick={() => setSelectedMode(m.value)}>
                          <span
                            className="book-service-icon book-mode-option__icon"
                            style={{
                              backgroundColor: m.iconBg,
                              color: m.iconColor,
                            }}>
                            <m.Icon size={16} />
                          </span>
                          <span className="book-mode-option__text">
                            <span className="book-mode-option__title">{m.title}</span>
                            <span className="book-mode-option__desc">{m.description}</span>
                          </span>
                          <Check
                            className={`book-mode-option__check ${isSelected ? "book-mode-option__check--visible" : ""}`}
                            size={16}
                            aria-hidden
                          />
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {selectedService === OTHER_SERVICE_VALUE && (
                  <>
                    <label
                      htmlFor="booking-other-service"
                      className="book-symptoms-label book-service-other-label">
                      Describe your service
                    </label>
                    <textarea
                      id="booking-other-service"
                      value={otherServiceNotes}
                      onChange={(e) => setOtherServiceNotes(e.target.value)}
                      className="book-symptoms-input book-service-other-input"
                      placeholder="Please describe the service you need"
                      rows={3}
                    />
                  </>
                )}

                {turnstileSiteKey ? (
                  <div className="book-turnstile-section">
                    <div className="book-turnstile-wrap">
                      <div id="cf-turnstile" className="book-turnstile-widget" />
                    </div>
                    <p className="book-turnstile-hint">
                      Complete the verification above before confirming booking.
                    </p>
                  </div>
                ) : null}

                {bookingErr && (
                  <div className="mt-3">
                    <ErrorBanner>{bookingErr}</ErrorBanner>
                  </div>
                )}
                {bookingMsg && (
                  <div className="mt-3">
                    <InfoBanner tone="emerald">{bookingMsg}</InfoBanner>
                  </div>
                )}

                <div className="book-actions">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="book-btn book-btn--ghost">
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={bookingLoading || !canSubmit}
                    className="book-btn book-btn--primary">
                    {bookingLoading ? confirmLoadingLabel : confirmLabel}
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>
      <Footer />
      <GuestContactDetailsModal
        open={guestModalOpen}
        onSubmit={handleGuestModalSubmit}
        onCancel={handleGuestModalCancel}
      />
      <AppointmentSuccessPopup
        open={!!successPopup}
        variant={successPopup?.variant}
        dateLabel={successPopup?.dateLabel}
        timeLabel={successPopup?.timeLabel}
        locationLabel={successPopup?.locationLabel}
        onClose={dismissSuccessPopup}
      />
    </div>
  );
}

/* ---------- CalendarGrid — month view ---------- */
const BOOK_WEEKDAYS_FULL = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const BOOK_WEEKDAYS_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

function CalendarGrid({
  monthCells,
  selectedDate,
  onSelectDate,
  dayMetaForDate,
}) {
  if (!monthCells?.length) return null;

  return (
    <>
      <div className="book-cal-weekdays">
        {BOOK_WEEKDAYS_FULL.map((d, i) => (
          <div key={d} className="book-cal-wd-cell">
            <span className="book-cal-wd book-cal-wd--full">{d}</span>
            <span className="book-cal-wd book-cal-wd--short" aria-hidden>
              {BOOK_WEEKDAYS_SHORT[i]}
            </span>
          </div>
        ))}
      </div>

      <div className="book-cal-grid">
        {monthCells.map((cell) => {
          const meta = dayMetaForDate(cell.date);
          const isSelected =
            selectedDate &&
            selectedDate.toDateString() === cell.date.toDateString();
          const disabled = !cell.inMonth || !meta.selectable;

          let stateClass = "book-cal-day--available";
          if (!cell.inMonth) {
            stateClass = "book-cal-day--outside";
          } else if (meta.isPast) {
            stateClass = "book-cal-day--past";
          } else if (isSelected) {
            stateClass = "book-cal-day--selected";
          } else if (
            meta.isBlocked ||
            meta.partiallyBlockedNoSlots ||
            meta.fullyBooked ||
            (!meta.selectable && !meta.isPast)
          ) {
            stateClass = "book-cal-day--blocked";
          }

          const cls = ["book-cal-day", stateClass].filter(Boolean).join(" ");

          return (
            <button
              key={cell.ymd}
              type="button"
              onClick={() => !disabled && onSelectDate(cell.date)}
              disabled={disabled}
              className={cls}
              aria-pressed={isSelected || false}
              title={cell.inMonth ? cell.ymd : undefined}>
              <span className="book-cal-day__num">{cell.date.getDate()}</span>
              <span className="book-cal-day__mon">
                {cell.date.toLocaleString("en-US", { month: "short" })}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

export {
  CalendarGrid,
  getBlockedMetaForDate,
  ymdLocal,
  startOfMonth,
  monthIndex,
  formatMonthYear,
  BookingLegend,
  formatSelectedDateLong,
  formatSlotTime12h,
};
