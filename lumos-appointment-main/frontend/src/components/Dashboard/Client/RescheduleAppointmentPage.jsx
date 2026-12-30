import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Swal from "sweetalert2";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Mail,
  MapPin,
  User,
  Video,
} from "lucide-react";
import Header from "@/components/HomePage/Header";
import Footer from "@/components/HomePage/Footer";
import PageBackButton from "@/components/common/PageBackButton";
import { BOOK_APPOINTMENT_PAGE_CONTAINER } from "@/config/lumosPublicPageLayout";
import {
  CLIENT_CANCEL_PATH,
  CLIENT_RESCHEDULE_PATH,
  RESOURCE_PERSONS_PATH,
} from "@/lib/clientRoutes";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import { getImageUrl, hasRealProfilePhoto } from "@/utils/imageUrl";
import {
  getDisplaySlots,
  countBookableAvailableSlots,
  isSlotStartBookable,
} from "@/utils/bookingSlots";
import { getApiOrigin, formatFetchError } from "@/utils/api";
import {
  getBlockedMetaForDate,
  ymdLocal,
  formatSlotTime12h,
} from "@/components/Dashboard/lumos/LumosAppointmentPage";
import "./RescheduleAppointmentPage.css";
import AppointmentSuccessPopup from "@/components/booking/AppointmentSuccessPopup";
import {
  formatAppointmentCelebrationDate,
  formatAppointmentCelebrationTime,
  getAppointmentLocationLabel,
} from "@/utils/appointmentSuccessFormat";

const RESCHEDULE_LIMIT = 3;
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const WEEKDAYS_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

function formatDateLong(value) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatMonthYear(date) {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function formatTimeRange(startIso, endIso) {
  if (!startIso) return "—";
  const start = formatSlotTime12h(startIso);
  const end = endIso ? formatSlotTime12h(endIso) : "";
  return end ? `${start} – ${end}` : start;
}

function formatAppointmentMode(mode) {
  const value = String(mode || "").trim();
  if (value === "offline") return "In Person";
  if (value === "online") return "Video Call";
  return value || "—";
}

function doctorInitials(name) {
  return (
    (name || "RP")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "RP"
  );
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function monthIndex(date) {
  return date.getFullYear() * 12 + date.getMonth();
}

function LookupForm({ loading, onSubmit }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <form
      className="reschedule-lookup"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ email: email.trim(), phone: phone.trim() });
      }}>
      <h2 className="reschedule-lookup__title">Find your appointment</h2>
      <p className="reschedule-lookup__hint">
        Enter the email you used when booking.
      </p>
      <label className="reschedule-lookup__field">
        <span>Email</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </label>
      <label className="reschedule-lookup__field">
        <span>Phone (optional)</span>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
        />
      </label>
      <button type="submit" className="reschedule-lookup__submit" disabled={loading}>
        {loading ? "Searching…" : "Find appointment"}
      </button>
    </form>
  );
}

function CurrentBookingCard({ appointment, doctor, patient }) {
  if (!appointment || !doctor) return null;

  const clientName = patient?.name || "Client";
  const serviceLabel = appointment.symptoms || doctor.specialization || "—";
  const modeLabel = formatAppointmentMode(appointment.mode);

  return (
    <aside className="rsx-current">
      <h2 className="rsx-current__heading">
        <span className="rsx-current__heading-icon" aria-hidden>
          <Calendar className="h-4 w-4" />
        </span>
        Current booking
      </h2>
      <div className="rsx-current__card">
        {/* Under 1024px — reference card layout */}
        <div className="rsx-current__stack">
          <div className="rsx-current__top">
            <div className="rsx-current__provider">
              {hasRealProfilePhoto(doctor.profileImage) ? (
                <img
                  src={getImageUrl(doctor.profileImage, doctor.name)}
                  alt=""
                  className="rsx-current__avatar rsx-current__avatar--lg"
                />
              ) : (
                <span className="rsx-current__avatar-fallback rsx-current__avatar--lg" aria-hidden>
                  {doctorInitials(doctor.name)}
                </span>
              )}
              <div className="rsx-current__provider-text">
                <p className="rsx-current__doctor-name">
                  {resourcePersonTitle(doctor.name)}
                </p>
                {appointment.mode ? (
                  <span className="rsx-current__mode-pill">
                    <User className="h-3 w-3" aria-hidden />
                    {modeLabel}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="rsx-current__scheduled">
              <Calendar className="rsx-current__scheduled-icon" aria-hidden />
              <div className="rsx-current__scheduled-body">
                <span className="rsx-current__scheduled-label">Scheduled for</span>
                <p className="rsx-current__scheduled-date">
                  {formatDateLong(appointment.slotStartIso)}
                </p>
                <p className="rsx-current__scheduled-time">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {formatTimeRange(appointment.slotStartIso, appointment.slotEndIso)}
                </p>
              </div>
              <div className="rsx-current__scheduled-art" aria-hidden>
                <CalendarDays className="rsx-current__scheduled-art-icon" />
              </div>
            </div>
          </div>

          <div className="rsx-current__meta rsx-current__meta--grid">
            <div className="rsx-current__meta-cell" aria-label={`Name: ${clientName}`}>
              <span className="rsx-current__meta-icon" aria-hidden>
                <User className="h-4 w-4" />
              </span>
              <span className="rsx-current__meta-label">Name</span>
              <span className="rsx-current__meta-value" title={clientName}>
                {clientName}
              </span>
            </div>
            <div
              className="rsx-current__meta-cell"
              aria-label={`Email: ${patient?.email || "—"}`}>
              <span className="rsx-current__meta-icon" aria-hidden>
                <Mail className="h-4 w-4" />
              </span>
              <span className="rsx-current__meta-label">Email</span>
              <span className="rsx-current__meta-value" title={patient?.email || undefined}>
                {patient?.email || "—"}
              </span>
            </div>
            <div className="rsx-current__meta-cell" aria-label={`Service: ${serviceLabel}`}>
              <span className="rsx-current__meta-icon" aria-hidden>
                <Briefcase className="h-4 w-4" />
              </span>
              <span className="rsx-current__meta-label">Service</span>
              <span className="rsx-current__meta-value" title={serviceLabel}>
                {serviceLabel}
              </span>
            </div>
            <div className="rsx-current__meta-cell" aria-label={`Mode: ${modeLabel}`}>
              <span className="rsx-current__meta-icon" aria-hidden>
                <Video className="h-4 w-4" />
              </span>
              <span className="rsx-current__meta-label">Mode</span>
              <span className="rsx-current__meta-value" title={modeLabel}>
                {modeLabel}
              </span>
            </div>
          </div>

          <p className="rsx-current__note">
            <Info className="rsx-current__note-icon" aria-hidden />
            <span>You&apos;re all set! We look forward to meeting you.</span>
          </p>
        </div>

        {/* Desktop — horizontal banner */}
        <div className="rsx-current__banner">
          <div className="rsx-current__banner-client">
            {hasRealProfilePhoto(patient?.profileImage) ? (
              <img
                src={getImageUrl(patient.profileImage, clientName)}
                alt=""
                className="rsx-current__avatar"
              />
            ) : (
              <span className="rsx-current__avatar-fallback" aria-hidden>
                {doctorInitials(clientName)}
              </span>
            )}
            <div className="rsx-current__banner-text">
              <p className="rsx-current__banner-name">{clientName}</p>
              <p className="rsx-current__banner-service">
                Service: <strong>{serviceLabel}</strong>
              </p>
            </div>
          </div>

          <div className="rsx-current__banner-datetime">
            <Calendar className="rsx-current__banner-icon" aria-hidden />
            <div>
              <p className="rsx-current__banner-date">
                {formatDateLong(appointment.slotStartIso)}
              </p>
              <p className="rsx-current__banner-time">
                {formatTimeRange(appointment.slotStartIso, appointment.slotEndIso)}
              </p>
            </div>
          </div>

          <div className="rsx-current__banner-contact">
            <p className="rsx-current__banner-line">
              <User className="rsx-current__banner-icon" aria-hidden />
              <span>{patient?.email || "—"}</span>
            </p>
            {appointment.mode ? (
              <p className="rsx-current__banner-line">
                <MapPin className="rsx-current__banner-icon" aria-hidden />
                <span>{formatAppointmentMode(appointment.mode)}</span>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function RescheduleAppointmentPage() {
  const [searchParams] = useSearchParams();
  const appointmentIdParam = searchParams.get("appointmentId");
  const tokenParam = searchParams.get("token");

  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResults, setLookupResults] = useState([]);
  const [pageError, setPageError] = useState(null);

  const [details, setDetails] = useState(null);
  const [rescheduleToken, setRescheduleToken] = useState(tokenParam || "");
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [blockedSlots, setBlockedSlots] = useState([]);
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(null);
  const [availabilityMap, setAvailabilityMap] = useState({});
  const [availableSlots, setAvailableSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [slotTimeTick, setSlotTimeTick] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [successPopup, setSuccessPopup] = useState(null);

  const loadedKeyRef = useRef(null);
  const slotsFetchKeyRef = useRef(null);
  const slotsAbortRef = useRef(null);
  const slotsPanelRef = useRef(null);
  const availabilityMapRef = useRef({});
  const apiBaseRef = useRef(getApiOrigin());
  apiBaseRef.current = getApiOrigin();

  const authToken =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const doctor = details?.doctor || null;
  const doctorId = doctor?._id ? String(doctor._id) : null;
  const availabilityRange = doctor?.availabilityRange || null;
  const selectedYmd = selectedDate ? ymdLocal(selectedDate) : "";

  const loadDetails = useCallback(
    async (appointmentId, token, { force = false } = {}) => {
      const loadKey = `${appointmentId}:${token || "auth"}`;
      if (!force && loadedKeyRef.current === loadKey) return;

      setDetailsLoading(true);
      setPageError(null);

      try {
        const q = new URLSearchParams();
        if (token) q.set("token", token);
        const headers = {};
        if (!token && authToken) {
          headers.Authorization = `Bearer ${authToken}`;
        }

        const res = await fetch(
          `${apiBaseRef.current}/api/appointment/reschedule/details/${appointmentId}?${q.toString()}`,
          { headers }
        );
        const json = await res.json().catch(() => ({}));

        if (!res.ok || json.status !== "success" || !json.data) {
          throw new Error(json.message || "Could not load appointment");
        }

        const data = json.data;
        setDetails(data);
        setRescheduleToken(data.rescheduleToken || token || "");
        loadedKeyRef.current = loadKey;

        if (data.appointment?.slotStartIso) {
          const s = new Date(data.appointment.slotStartIso);
          const day = new Date(s.getFullYear(), s.getMonth(), s.getDate());
          setSelectedDate(day);
          setViewMonth(startOfMonth(day));
        }
        setSelectedSlot(null);
      } catch (err) {
        setDetails(null);
        loadedKeyRef.current = null;
        setPageError(formatFetchError(err, "Failed to load appointment"));
      } finally {
        setDetailsLoading(false);
      }
    },
    [authToken]
  );

  const loadDetailsRef = useRef(loadDetails);
  loadDetailsRef.current = loadDetails;

  useEffect(() => {
    if (!appointmentIdParam) return;
    const loadKey = `${appointmentIdParam}:${tokenParam || "auth"}`;
    if (loadedKeyRef.current === loadKey) return;
    loadDetailsRef.current(appointmentIdParam, tokenParam || undefined);
  }, [appointmentIdParam, tokenParam]);

  useEffect(() => {
    if (!doctorId) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(
          `${apiBaseRef.current}/api/blocked-slots/doctor/${doctorId}`
        );
        const json = await res.json().catch(() => ({}));
        if (!cancelled) {
          setBlockedSlots(Array.isArray(json?.data) ? json.data : []);
        }
      } catch {
        if (!cancelled) setBlockedSlots([]);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [doctorId]);

  useEffect(() => {
    const timer = setInterval(() => setSlotTimeTick((t) => t + 1), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    availabilityMapRef.current = availabilityMap;
  }, [availabilityMap]);

  const dayMeta = useCallback(
    (date) => {
      const local = new Date(date);
      local.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let selectable = true;
      let isPast = local < today;
      if (isPast) selectable = false;

      if (availabilityRange) {
        if (availabilityRange.startDate) {
          const s = new Date(availabilityRange.startDate);
          s.setHours(0, 0, 0, 0);
          if (local < s) selectable = false;
        }
        if (availabilityRange.endDate) {
          const e = new Date(availabilityRange.endDate);
          e.setHours(23, 59, 59, 999);
          if (local > e) selectable = false;
        }
        const excluded = availabilityRange.excludedWeekdays || [];
        if (excluded.includes(local.getDay())) selectable = false;
      }

      const ymd = ymdLocal(local);
      const blockMeta = getBlockedMetaForDate(blockedSlots, ymd);
      if (blockMeta.isFullDayBlocked) selectable = false;

      const entry = availabilityMap[ymd];
      const hasAvailability = (entry?.availableCount ?? 0) > 0;

      return { ymd, isPast, selectable, hasAvailability };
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
    const d = new Date();
    return monthIndex(d) + 3;
  }, [availabilityRange]);

  const canPrevMonth = monthIndex(viewMonth) > minMonthIndex;
  const canNextMonth = monthIndex(viewMonth) < maxMonthIndex;

  const fetchSlots = useCallback(
    async (dateObj) => {
      if (!doctorId || !dateObj) return;

      const ymd = ymdLocal(dateObj);
      const fetchKey = `${doctorId}:${ymd}`;
      if (slotsFetchKeyRef.current === fetchKey) {
        const cached = availabilityMapRef.current[ymd];
        if (cached?.fetched && Array.isArray(cached.slots)) {
          setAvailableSlots(cached.slots);
        }
        return;
      }

      slotsAbortRef.current?.abort();
      const controller = new AbortController();
      slotsAbortRef.current = controller;
      slotsFetchKeyRef.current = fetchKey;

      const cached = availabilityMapRef.current[ymd];
      if (cached?.fetched && Array.isArray(cached.slots)) {
        setAvailableSlots(cached.slots);
        setSlotsError(null);
        setSlotsLoading(false);
        return;
      }

      setSlotsLoading(true);
      setSlotsError(null);

      try {
        const res = await fetch(
          `${apiBaseRef.current}/api/appointment/available-slots/${doctorId}/${ymd}`,
          { signal: controller.signal }
        );
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(json?.message || "Failed to load slots");
        }
        const slots = Array.isArray(json?.data) ? json.data : [];
        if (controller.signal.aborted) return;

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
      } catch (err) {
        if (controller.signal.aborted) return;
        setSlotsError(formatFetchError(err, "Failed to load slots"));
        setAvailableSlots([]);
      } finally {
        if (!controller.signal.aborted) {
          setSlotsLoading(false);
        }
      }
    },
    [doctorId]
  );

  useEffect(() => {
    if (!selectedDate || !doctorId) return;
    setSelectedSlot(null);
    fetchSlots(selectedDate);
  }, [selectedDate, doctorId, fetchSlots]);

  // Prefetch the visible month's selectable days so availability dots render.
  useEffect(() => {
    if (!doctorId) return;

    let cancelled = false;
    const PREFETCH_BATCH_SIZE = 4;

    const prefetchDay = async (ymd) => {
      if (availabilityMapRef.current[ymd]?.fetched) return;
      try {
        const res = await fetch(
          `${apiBaseRef.current}/api/appointment/available-slots/${doctorId}/${ymd}`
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
      const targets = monthCells
        .filter((cell) => cell.inMonth)
        .map((cell) => cell.date)
        .filter((date) => {
          const meta = dayMeta(date);
          return meta.selectable && !availabilityMapRef.current[meta.ymd]?.fetched;
        })
        .map((date) => ymdLocal(date));

      if (!targets.length) return;

      for (let i = 0; i < targets.length; i += PREFETCH_BATCH_SIZE) {
        if (cancelled) break;
        const batch = targets.slice(i, i + PREFETCH_BATCH_SIZE);
        await Promise.allSettled(batch.map(prefetchDay));
      }
    };

    const timer = setTimeout(run, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctorId, viewMonth, blockedSlots, availabilityRange]);

  function handleSelectDate(date) {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    if (selectedDate) {
      const cur = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate()
      );
      if (cur.getTime() === next.getTime()) return;
    }
    setSelectedDate(next);
  }

  function goPrevMonth() {
    if (!canPrevMonth) return;
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  }

  function goNextMonth() {
    if (!canNextMonth) return;
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));
  }

  function handleCalendarConfirm() {
    if (!selectedDate) return;
    slotsPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const displaySlots = useMemo(
    () => getDisplaySlots(availableSlots),
    [availableSlots, slotTimeTick]
  );

  const limitReached = (details?.patientRescheduleCount ?? 0) >= RESCHEDULE_LIMIT;
  const showLookup = !details && !detailsLoading && !appointmentIdParam;
  const canSubmit = !!selectedSlot && isSlotStartBookable(selectedSlot.start);

  async function handleLookup({ email, phone }) {
    setLookupLoading(true);
    setPageError(null);
    setLookupResults([]);

    try {
      const res = await fetch(
        `${apiBaseRef.current}/api/appointment/reschedule/lookup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, phone }),
        }
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.status !== "success") {
        throw new Error(json.message || "No appointments found");
      }

      const list = json.data?.appointments || [];
      if (list.length === 1) {
        await loadDetails(list[0].appointment._id, list[0].rescheduleToken, {
          force: true,
        });
      } else {
        setLookupResults(list);
      }
    } catch (err) {
      setPageError(formatFetchError(err, "Lookup failed"));
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleRescheduleSubmit() {
    if (!details?.appointment?._id || !selectedSlot || !rescheduleToken) {
      setPageError("Please select a new time slot.");
      return;
    }
    if (!isSlotStartBookable(selectedSlot.start)) {
      setPageError("Choose a slot at least 1 hour from now.");
      return;
    }

    const confirm = await Swal.fire({
      title: "Confirm reschedule?",
      html: `Move your appointment to<br/><strong>${formatDateLong(selectedSlot.start)}</strong><br/>at <strong>${formatSlotTime12h(selectedSlot.start)}</strong>?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, reschedule",
      cancelButtonText: "Go back",
      confirmButtonColor: "#134e97",
    });
    if (!confirm.isConfirmed) return;

    setSubmitting(true);
    setPageError(null);

    try {
      const res = await fetch(
        `${apiBaseRef.current}/api/appointment/guest-reschedule/${details.appointment._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token: rescheduleToken,
            date: selectedYmd,
            slotStartIso: selectedSlot.start,
            slotEndIso: selectedSlot.end,
          }),
        }
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.status !== "success") {
        throw new Error(json.message || "Reschedule failed");
      }

      setSuccessPopup({
        variant: "rescheduled",
        dateLabel: formatAppointmentCelebrationDate(selectedSlot.start),
        timeLabel: formatAppointmentCelebrationTime(selectedSlot.start),
        locationLabel: getAppointmentLocationLabel(details?.appointment?.mode),
      });

      if (json.data?.rescheduleToken) {
        setRescheduleToken(json.data.rescheduleToken);
      }
      slotsFetchKeyRef.current = null;
      setAvailabilityMap({});
      availabilityMapRef.current = {};
      await loadDetails(
        details.appointment._id,
        json.data?.rescheduleToken || rescheduleToken,
        { force: true }
      );
      setSelectedSlot(null);
    } catch (err) {
      setPageError(formatFetchError(err, "Reschedule failed"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="reschedule-page min-h-screen flex flex-col">
      <Header />
      <main className={`reschedule-page__main ${BOOK_APPOINTMENT_PAGE_CONTAINER} flex-1`}>
        <PageBackButton className="reschedule-page__back" to={RESOURCE_PERSONS_PATH} />

        <header className="reschedule-page__hero">
          <p className="reschedule-page__eyebrow">
            <Calendar className="h-3.5 w-3.5" aria-hidden />
            Manage booking
          </p>
          <h1 className="reschedule-page__title">Reschedule appointment</h1>
          <p className="reschedule-page__subtitle">
            Select a new date and time. We'll email you a confirmation.
          </p>
        </header>

        {pageError ? (
          <div className="reschedule-page__error" role="alert">
            {pageError}
          </div>
        ) : null}

        {detailsLoading ? (
          <div className="reschedule-page__loading">
            <div className="reschedule-page__spinner" aria-hidden />
            <p>Loading your appointment…</p>
          </div>
        ) : null}

        {showLookup ? (
          <LookupForm loading={lookupLoading} onSubmit={handleLookup} />
        ) : null}

        {lookupResults.length > 1 ? (
          <div className="reschedule-pick-list">
            <h2 className="reschedule-pick-list__title">Select an appointment</h2>
            <ul>
              {lookupResults.map((item) => (
                <li key={item.appointment._id}>
                  <button
                    type="button"
                    onClick={() =>
                      loadDetails(item.appointment._id, item.rescheduleToken, {
                        force: true,
                      })
                    }>
                    <span className="reschedule-pick-list__name">
                      {resourcePersonTitle(item.doctor?.name)}
                    </span>
                    <span className="reschedule-pick-list__time">
                      {formatDateLong(item.appointment.slotStartIso)} ·{" "}
                      {formatSlotTime12h(item.appointment.slotStartIso)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {details && !detailsLoading ? (
          <div className="rsx-layout">
            <CurrentBookingCard
              appointment={details.appointment}
              doctor={details.doctor}
              patient={details.patient}
            />

            <section className="rsx-picker">
              <h2 className="rsx-picker__heading rsx-picker__heading--mobile">
                Pick a new date &amp; time
              </h2>

              {limitReached ? (
                <p className="rsx-limit">
                  You have reached the reschedule limit. Contact{" "}
                  <a href="mailto:india.lumos@gmail.com">india.lumos@gmail.com</a> or
                  call +91 91480 80000.
                </p>
              ) : (
                <>
                  <div className="rsx-panels">
                    <div className="rsx-panel rsx-panel--cal">
                      <div className="rsx-panel__head rsx-panel__head--cal">
                        <span className="rsx-panel__head-label rsx-panel__head-label--desktop">
                          <Calendar className="h-4 w-4" aria-hidden />
                          Pick a new date
                        </span>
                        <div className="rsx-cal__toolbar">
                          <button
                            type="button"
                            className="rsx-cal__nav-btn"
                            onClick={goPrevMonth}
                            disabled={!canPrevMonth}
                            aria-label="Previous month">
                            <ChevronLeft className="h-4 w-4" aria-hidden />
                          </button>
                          <span className="rsx-cal__month">
                            {formatMonthYear(viewMonth)}
                          </span>
                          <button
                            type="button"
                            className="rsx-cal__nav-btn"
                            onClick={goNextMonth}
                            disabled={!canNextMonth}
                            aria-label="Next month">
                            <ChevronRight className="h-4 w-4" aria-hidden />
                          </button>
                        </div>
                      </div>

                      <div className="rsx-cal__weekdays">
                        {WEEKDAYS.map((d, i) => (
                          <div key={d} className="rsx-cal__wd-cell">
                            <span className="rsx-cal__wd rsx-cal__wd--full">{d}</span>
                            <span className="rsx-cal__wd rsx-cal__wd--short" aria-hidden>
                              {WEEKDAYS_SHORT[i]}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="rsx-cal__grid">
                        {monthCells.map((cell) => {
                          const meta = dayMeta(cell.date);
                          const isSelected =
                            selectedDate &&
                            selectedDate.toDateString() === cell.date.toDateString();
                          const disabled = !cell.inMonth || !meta.selectable;

                          const cls = [
                            "rsx-cal__day",
                            !cell.inMonth ? "rsx-cal__day--outside" : "",
                            disabled ? "rsx-cal__day--disabled" : "",
                            isSelected ? "rsx-cal__day--selected" : "",
                          ]
                            .filter(Boolean)
                            .join(" ");

                          return (
                            <button
                              key={cell.ymd}
                              type="button"
                              className={cls}
                              disabled={disabled}
                              onClick={() => handleSelectDate(cell.date)}
                              aria-pressed={isSelected || false}>
                              <span className="rsx-cal__day-num">
                                {cell.date.getDate()}
                              </span>
                              {cell.inMonth &&
                              meta.selectable &&
                              meta.hasAvailability &&
                              !isSelected ? (
                                <span className="rsx-cal__dot" aria-hidden />
                              ) : null}
                              {isSelected ? (
                                <span className="rsx-cal__dot" aria-hidden />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        className="rsx-cal__select"
                        disabled={!selectedDate}
                        onClick={handleCalendarConfirm}>
                        Select
                      </button>
                    </div>

                    <div className="rsx-panel rsx-panel--slots" ref={slotsPanelRef}>
                      <div className="rsx-panel__head">
                        <span className="rsx-panel__head-label">
                          <Clock className="h-4 w-4" aria-hidden />
                          Available time slots
                        </span>
                      </div>

                      <div className="rsx-slots__body">
                        {!selectedDate ? (
                          <p className="rsx-slots__hint">Select a date to see slots.</p>
                        ) : slotsLoading ? (
                          <div className="rsx-slots__grid">
                            {Array.from({ length: 9 }).map((_, i) => (
                              <span
                                key={i}
                                className="rsx-slot rsx-slot--skeleton"
                                aria-hidden
                              />
                            ))}
                          </div>
                        ) : slotsError ? (
                          <p className="rsx-slots__hint rsx-slots__hint--error">
                            {slotsError}
                          </p>
                        ) : displaySlots.length === 0 ? (
                          <p className="rsx-slots__hint">
                            No slots available for this date.
                          </p>
                        ) : (
                          <div className="rsx-slots__grid">
                            {displaySlots.map((slot) => {
                              const isSel =
                                selectedSlot &&
                                selectedSlot.start === slot.start &&
                                selectedSlot.end === slot.end;
                              const cls = [
                                "rsx-slot",
                                !slot.clickable ? "rsx-slot--disabled" : "",
                                isSel ? "rsx-slot--selected" : "",
                              ]
                                .filter(Boolean)
                                .join(" ");
                              return (
                                <button
                                  key={`${slot.type}-${slot.start}`}
                                  type="button"
                                  className={cls}
                                  disabled={!slot.clickable}
                                  onClick={() =>
                                    setSelectedSlot({
                                      start: slot.start,
                                      end: slot.end,
                                    })
                                  }
                                  aria-pressed={isSel || false}>
                                  <span>{formatSlotTime12h(slot.start)}</span>
                                  {isSel ? (
                                    <Check className="rsx-slot__check" aria-hidden />
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="rsx-footer">
                    <div className="rsx-tz-note">
                      <Info className="h-4 w-4 shrink-0" aria-hidden />
                      <span>All times are shown in your local time zone.</span>
                    </div>

                    <div className="rsx-actions">
                      <button
                        type="button"
                        className="rsx-btn rsx-btn--primary"
                        disabled={!canSubmit || submitting}
                        onClick={handleRescheduleSubmit}>
                        <span>{submitting ? "Rescheduling…" : "Confirm new time"}</span>
                        <ArrowRight className="rsx-btn__icon h-5 w-5" aria-hidden />
                      </button>
                      {details.cancelToken && details.appointment?._id ? (
                        <Link
                          className="rsx-btn rsx-btn--cancel"
                          to={`${CLIENT_CANCEL_PATH}?appointmentId=${details.appointment._id}&token=${encodeURIComponent(details.cancelToken)}`}>
                          Cancel appointment
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>
        ) : null}

        {!details && !showLookup && !detailsLoading && appointmentIdParam ? (
          <p className="reschedule-page__loading">
            Unable to load this appointment.{" "}
            <Link to={CLIENT_RESCHEDULE_PATH}>Find with email</Link>
          </p>
        ) : null}
      </main>
      <Footer />
      <AppointmentSuccessPopup
        open={!!successPopup}
        variant={successPopup?.variant}
        dateLabel={successPopup?.dateLabel}
        timeLabel={successPopup?.timeLabel}
        locationLabel={successPopup?.locationLabel}
        onClose={() => setSuccessPopup(null)}
      />
    </div>
  );
}
