// frontend/src/components/Dashboard/admin/appointments/AdminLumosCalendar.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useBlockedSlotStore } from "../../../../store/blockedSlotStore";
import { Card } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Swal from "sweetalert2";

import { resourcePersonTitle } from "@/lib/lumosTerminology";
import {
  getDisplaySlots,
  countBookableAvailableSlots,
} from "@/utils/bookingSlots";

const API = import.meta.env.VITE_API_URL;

import {
  getBlockedMetaForDate,
  ymdLocal,
} from "../../lumos/LumosAppointmentPage";
import BlockDateModal from "../../lumos/BlockDateModal";
import Footer from "@/components/HomePage/Footer";


function CalendarGrid({
  days,
  selectedDate,
  onSelectDate,
  availabilityMap = {},
  doctor = {},
}) {
  if (!days || !days.length) return null;

  const firstDay = days[0];
  const weekday = new Date(firstDay.date).getDay();
  const blanks = Array.from({ length: weekday }, (_, i) => i);

  function dayHasWorkingHours(ymd) {
    const ranges = Array.isArray(doctor.dailyTimeRanges)
      ? doctor.dailyTimeRanges
      : [];
    return ranges.length > 0;
  }

  return (
    <div className="grid grid-cols-7 gap-2">
      {blanks.map((i) => (
        <div key={`b-${i}`} />
      ))}
      {days.map((meta) => {
        const d = new Date(meta.date);
        const isSelected =
          selectedDate &&
          new Date(selectedDate).toDateString() === d.toDateString();
        const ymd = meta.ymd;
        const availEntry = availabilityMap[ymd] || {
          fetched: false,
          availableCount: 0,
          slots: [],
        };
        const availableCount = availEntry.availableCount ?? 0;
        const blockedFull =
          meta.isBlocked ||
          (meta.isUnavailable &&
            !meta.selectable &&
            meta.isPartiallyBlocked === false);

        const partiallyBlockedNoSlots =
          meta.isPartiallyBlocked && availableCount === 0;

        const fullyBooked =
          availableCount === 0 &&
          !blockedFull &&
          !meta.isPartiallyBlocked &&
          !meta.isUnavailable &&
          dayHasWorkingHours(ymd);

        const forceRedDisabled =
          blockedFull || partiallyBlockedNoSlots || fullyBooked;

        const isCalendarConnected = doctor?.googleCalendar?.isConnected || doctor?.googleCalendar?.connected;
        const clickable = isCalendarConnected && !meta.isPast && !forceRedDisabled && (meta.selectable || false);

        let cls =
          "aspect-square flex flex-col items-center justify-center rounded-xl border text-xs transition";

        if (!isCalendarConnected || meta.isPast) {
          cls +=
            " bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60";
        } else if (forceRedDisabled) {
          cls +=
            " bg-rose-100 text-rose-700 border-rose-200 cursor-not-allowed";
        } else if (isSelected) {
          cls += " bg-blue-100 text-blue-900 border-blue-300";
        } else {
          cls +=
            " bg-teal-100 text-teal-800 border-teal-300 hover:brightness-95 cursor-pointer";
        }

        return (
          <button
            key={ymd}
            type="button"
            onClick={() => clickable && onSelectDate(new Date(meta.date))}
            disabled={!clickable}
            className={cls}
            title={
              meta.isPast
                ? "Past Date"
                : partiallyBlockedNoSlots
                ? "Partially blocked — available ranges are fully booked"
                : fullyBooked
                  ? "All slots booked"
                  : ymd
            }
            aria-pressed={isSelected}>
            <span className="text-[10px] sm:text-sm font-normal">
              {d.getDate()}
            </span>
            <span className="text-[9px] sm:text-xs">
              {d.toLocaleString("en-US", { month: "short" })}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function AdminLumosCalendar() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const [, payload] = token.split(".");
      const decoded = JSON.parse(atob(payload));

      const role =
        decoded.role ||
        decoded.type ||
        decoded.userType ||
        decoded.user_type ||
        null;

      setUserRole(role);
    } catch (err) {
      console.error("Failed to decode token for role", err);
    }
  }, []);

  const mode = location?.state?.mode || null;
  const isRescheduleMode = mode === "reschedule" && !!location?.state?.apptId;
  const isReassignMode = mode === "reassign" && !!location?.state?.apptId;
  const rescheduleApptId =
    isRescheduleMode || isReassignMode ? location.state.apptId : null;
  const preselectStartIso =
    isRescheduleMode || isReassignMode ? location.state.currentSlotStart : null;

  const [doctor, setDoctor] = useState(null);
  const [loadingDoctor, setLoadingDoctor] = useState(true);
  const [error, setError] = useState(null);

  const blockedSlots = useBlockedSlotStore((s) => s.blockedSlots);
  const fetchBlockedSlots = useBlockedSlotStore((s) => s.fetchBlockedSlots);

  const [isBlockOpen, setIsBlockOpen] = useState(false);

  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const [selectedDate, setSelectedDate] = useState(
    preselectStartIso ? new Date(preselectStartIso) : new Date()
  );

  const [availableSlots, setAvailableSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedSlotTouched, setSelectedSlotTouched] = useState(false);

  const [patientId, setPatientId] = useState("");
  const [patients, setPatients] = useState([]);

  const [showAddPatient, setShowAddPatient] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [newPatient, setNewPatient] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [symptoms, setSymptoms] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState(null);

  const [availabilityMap, setAvailabilityMap] = useState({});
  const [bookedSlots, setBookedSlots] = useState([]);
  const searchTimeout = React.useRef(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isPrevDisabled =
    viewMonth.getFullYear() < today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() <= today.getMonth());
  // --------------------------------------------------------------------

  // fetch doctor info
  const fetchDoctor = async () => {
    try {
      setLoadingDoctor(true);
      setError(null);
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Unauthorized");

      const res = await fetch(`${API}/api/admin/doctors/${doctorId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.message || "Failed to fetch doctor");
      setDoctor(json.data);
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setLoadingDoctor(false);
    }
  };

  // patient search (local first, then server)
  const handleSearchPatients = async (q) => {
    const query = (q ?? searchQuery).trim();
    if (!query) {
      setSearchResults([]);
      return;
    }

    const term = query.toLowerCase().replace(/\s+/g, "");

    if (patients && patients.length) {
      const results = patients.filter((p) => {
        const name = String(p.raw?.name ?? p.name ?? "")
          .toLowerCase()
          .replace(/\s+/g, "");
        const email = String(
          p.raw?.email ?? p.raw?.user?.email ?? p.raw?.user?.username ?? ""
        )
          .toLowerCase()
          .replace(/\s+/g, "");
        const phone = String(p.raw?.phone ?? p.raw?.user?.phone ?? "")
          .toLowerCase()
          .replace(/\s+/g, "");

        return `${name} ${email} ${phone}`.includes(term);
      });

      setSearchResults(results);
      return;
    }

    try {
      setSearching(true);
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${API}/api/admin/patients?search=${encodeURIComponent(query)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const json = await res.json().catch(() => null);
      const list =
        json?.data?.patients ?? json?.data ?? (Array.isArray(json) ? json : []);
      const normalized = (list || []).map((raw) => {
        const r = raw || {};
        return {
          _id:
            r._id ??
            r.id ??
            r.userId ??
            r.patientId ??
            Math.random().toString(36).slice(2),
          name:
            r.name ??
            r.fullName ??
            r.displayName ??
            r.patientName ??
            r.user?.name ??
            "Client",
          raw: r,
        };
      });

      setSearchResults(normalized);
    } catch (e) {
      console.error("Patient search failed", e);
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectPatient = (p) => {
    setPatientId(p._id);

    const phone = p.raw?.phone ?? p.raw?.user?.phone ?? "";
    const email = p.raw?.email ?? p.raw?.user?.email ?? "";

    setSearchQuery(`${p.name} | ${email} | ${phone}`);
    setSearchResults([]);
  };

  const handleClearSelectedPatient = () => {
    setPatientId("");
    setSearchQuery("");
    setSearchResults([]);
  };

  useEffect(() => {
    return () => {
      if (searchTimeout.current) {
        clearTimeout(searchTimeout.current);
      }
    };
  }, []);

  useEffect(() => {
    fetchDoctor();
    fetchBlockedSlots(doctorId).catch(() => {});
  }, [doctorId, fetchBlockedSlots]);

  // fetch appointment details for reschedule/reassign
  const [apptDetails, setApptDetails] = useState(null);
  useEffect(() => {
    if (!(isRescheduleMode || isReassignMode) || !rescheduleApptId) return;

    (async () => {
      try {
        const token = localStorage.getItem("token");
        const candidates = [
          `${API}/api/appointment/${rescheduleApptId}`,
        ];
        let json = null;
        for (const url of candidates) {
          try {
            const r = await fetch(url, {
              headers: { Authorization: `Bearer ${token}` },
            });
            const j = await r.json().catch(() => null);
            if (r.ok && j) {
              json = j;
              break;
            }
          } catch (e) {
            // continue
          }
        }
        if (json) {
          const appt =
            json.data?.appointment ?? json.data ?? json.appointment ?? json;
          setApptDetails(appt);
          if (appt?.slotStartIso) {
            const d = new Date(appt.slotStartIso);
            setSelectedDate(
              new Date(d.getFullYear(), d.getMonth(), d.getDate())
            );
          }
        }
      } catch (e) {
        console.error(
          "Failed to fetch appointment details for reschedule/reassign:",
          e
        );
      }
    })();
  }, [isRescheduleMode, isReassignMode, rescheduleApptId]);

  // fetch patients list (if not in reschedule/reassign mode)
  useEffect(() => {
    if (isRescheduleMode || isReassignMode) return;

    const fetchPatients = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API}/api/admin/patients`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json().catch(() => null);

        let list = [];
        if (Array.isArray(json)) list = json;
        else if (Array.isArray(json?.data?.patients)) list = json.data.patients;
        else if (Array.isArray(json?.data)) list = json.data;
        else list = [];

        const normalized = (list || []).map((raw) => {
          const r = raw || {};
          return {
            _id:
              r._id ??
              r.id ??
              r.userId ??
              r.patientId ??
              Math.random().toString(36).slice(2),
            name:
              r.name ??
              r.fullName ??
              r.displayName ??
              r.patientName ??
              r.user?.name ??
              "Client",
            raw: r,
          };
        });

        setPatients(normalized);
      } catch (e) {
        console.error("Failed to fetch patients", e);
        setPatients([]);
      }
    };
    fetchPatients();
  }, [isRescheduleMode, isReassignMode]);

  // month -> days
  const monthDays = useMemo(() => {
    if (!viewMonth) return [];

    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      const isPast = date < today;
      const ymd =
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(date.getDate()).padStart(2, "0");

      let selectable = true;
      let isBlocked = false;
      let isUnavailable = false;
      let isPartiallyBlocked = false;

      const availabilityRange = doctor?.availabilityRange || null;

      if (availabilityRange) {
        const s = availabilityRange.startDate
          ? new Date(availabilityRange.startDate)
          : null;
        const e = availabilityRange.endDate
          ? new Date(availabilityRange.endDate)
          : null;
        if (s) {
          const sClone = new Date(s);
          sClone.setHours(0, 0, 0, 0);
          if (date < sClone) {
            selectable = false;
            isUnavailable = true;
          }
        }
        if (e) {
          const eClone = new Date(e);
          eClone.setHours(23, 59, 59, 999);
          if (date > eClone) {
            selectable = false;
            isUnavailable = true;
          }
        }
        const excluded = availabilityRange?.excludedWeekdays || [];
        if (excluded.includes(date.getDay())) {
          selectable = false;
          isUnavailable = true;
        }
      }

      const meta = getBlockedMetaForDate(blockedSlots, ymd);
      if (meta.isFullDayBlocked) {
        selectable = false;
        isBlocked = true;
      }
      if (
        !meta.isFullDayBlocked &&
        Array.isArray(meta.intervals) &&
        meta.intervals.length
      ) {
        isPartiallyBlocked = true;
      }

      days.push({
        date,
        ymd,
        day: d,
        selectable: selectable && !isBlocked && !isUnavailable && !isPast,
        isBlocked,
        isPartiallyBlocked,
        isUnavailable,
        isPast,
        blockedIntervals: meta.intervals || [],
      });
    }

    return days;
  }, [viewMonth, doctor, blockedSlots]);

  // prefetch availability for month
  useEffect(() => {
    if (!doctor || !monthDays.length) return;
    let cancelled = false;
    (async () => {
      try {
        const map = {};
        const jobs = monthDays.map((dayMeta) => {
          const ymd = dayMeta.ymd;
          return fetch(
            `${API}/api/appointment/available-slots/${doctorId}/${ymd}`
          )
            .then((r) => r.json())
            .then((json) => ({
              ymd,
              data: Array.isArray(json?.data) ? json.data : [],
            }))
            .catch(() => ({ ymd, data: [] }));
        });

        const settled = await Promise.allSettled(jobs);
        for (const res of settled) {
          if (res.status === "fulfilled") {
            const val = res.value;
            if (val && val.ymd) {
              const slots = Array.isArray(val.data) ? val.data : [];
              map[val.ymd] = {
                fetched: true,
                availableCount: countBookableAvailableSlots(slots),
                slots,
              };
            }
          }
        }
        if (!cancelled) setAvailabilityMap((prev) => ({ ...prev, ...map }));
      } catch (e) {
        console.error("Admin calendar prefetch failed:", e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [doctor, monthDays, doctorId]);

  // load slots for selected date (fetch available + booked, apply blocked ranges)
  useEffect(() => {
    if (!selectedDate) return;

    const controller = new AbortController();
    const ymd = ymdLocal(selectedDate);

    (async () => {
      setSlotsLoading(true);
      setAvailableSlots([]);
      setBookedSlots([]);
      setSelectedSlot(null);

      try {
        // AVAILABLE
        const availRes = await fetch(
          `${API}/api/appointment/available-slots/${doctorId}/${ymd}`,
          { signal: controller.signal }
        );
        const availJson = await availRes.json();
        const availList = Array.isArray(availJson?.data) ? availJson.data : [];

        // BOOKED
        const bookedRes = await fetch(
          `${API}/api/appointment/booked-slots/${doctorId}/${ymd}`,
          { signal: controller.signal }
        );
        const bookedJson = await bookedRes.json();
        const bookedList = Array.isArray(bookedJson?.data)
          ? bookedJson.data
          : [];

        setAvailableSlots(availList);
        setBookedSlots(bookedList);
      } catch (e) {
        if (e.name !== "AbortError") {
          console.error("Slot fetch failed", e);
        }
      } finally {
        setSlotsLoading(false);
      }
    })();

    return () => controller.abort();
  }, [selectedDate, doctorId]);

  const blockedMetaForSelectedDate = useMemo(() => {
    if (!selectedDate) return { intervals: [], isFullDayBlocked: false };
    return getBlockedMetaForDate(blockedSlots, ymdLocal(selectedDate));
  }, [blockedSlots, selectedDate]);

  const unifiedSlots = useMemo(() => {
    return getDisplaySlots(availableSlots);
  }, [availableSlots]);

  // create patient
  const handleCreatePatient = async () => {
    try {
      const { name, email, phone } = newPatient;
      if (!name.trim() || !email.trim() || !phone.trim()) {
        await Swal.fire({
          icon: "warning",
          title: "Missing details",
          text: "Name, email and mobile number are required.",
        });
        return;
      }

      const phoneDigits = phone.replace(/\D/g, "");
      if (phoneDigits.length !== 10) {
        await Swal.fire({
          icon: "warning",
          title: "Invalid mobile number",
          text: "Please enter a valid 10-digit mobile number.",
        });
        return;
      }

      const emailTrimmed = email.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailTrimmed)) {
        await Swal.fire({
          icon: "warning",
          title: "Invalid email",
          text: "Please enter a valid email id.",
        });
        return;
      }

      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/api/admin/patients`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...newPatient,
          email: emailTrimmed,
          phone: phoneDigits,
        }),
      });

      const json = await res.json();

      if (json.status === "warning") {
        await Swal.fire({
          icon: "warning",
          title: "Duplicate detected",
          text: json.message,
        });
        return;
      }

      if (!res.ok || json.status === "error") {
        await Swal.fire({
          icon: "error",
          title: "Create failed",
          text: json.message || "Failed to create patient",
        });
        return;
      }

      const created = json.data.patient;
      setPatients((p) => [...p, created]);
      setPatientId(created._id);
      setShowAddPatient(false);
      setNewPatient({ name: "", email: "", phone: "" });

      await Swal.fire({
        icon: "success",
        title: "Added",
        text: "Client added successfully!",
        timer: 1400,
        showConfirmButton: false,
      });
    } catch (e) {
      console.error(e);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: e?.message || "Error creating patient",
      });
    }
  };

  // booking flows (book & confirm action for reschedule/reassign)
  const bookAppointment = async () => {
    if (!patientId) {
      setBookingError("Please select a patient");
      return;
    }
    if (!selectedSlot) {
      setBookingError("Please select a time slot");
      return;
    }
    setBookingError(null);

    const result = await Swal.fire({
      icon: "question",
      title: "Confirm Booking?",
      text: `Book on ${selectedDate.toLocaleDateString()} at ${new Date(
        selectedSlot.start
      ).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}?`,
      showCancelButton: true,
    });

    if (!result || !result.isConfirmed) return;

    try {
      setBookingLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/api/admin/appointments/book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          doctorId,
          patientId,
          slotStartIso: selectedSlot.start,
          slotEndIso: selectedSlot.end,
          symptoms,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Booking failed");

      await Swal.fire({
        icon: "success",
        title: "Booked",
        text: "The appointment was booked successfully.",
        timer: 1400,
        showConfirmButton: false,
      });
      navigate(-1);
    } catch (e) {
      console.error(e);
      setBookingError(e.message || "Booking failed");
      await Swal.fire({
        icon: "error",
        title: "Booking failed",
        text: e?.message || "Booking failed",
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const confirmAction = async () => {
    if (!(isRescheduleMode || isReassignMode) || !rescheduleApptId) return;

    if (!selectedSlot) {
      Swal.fire({
        icon: "warning",
        title: "Select a slot",
        text: "Please pick an available time slot from the calendar.",
      });
      return;
    }

    const humanLabel = isReassignMode ? "Reassign" : "Reschedule";
    const confirmButtonText = isReassignMode
      ? "Confirm Reassign"
      : "Confirm Appointment";

    const confirmText = `${humanLabel} to ${selectedDate.toLocaleDateString()} at ${new Date(
      selectedSlot.start
    ).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}?`;

    const result = await Swal.fire({
      icon: "question",
      title: `${humanLabel}?`,
      text: confirmText,
      showCancelButton: true,
      confirmButtonText,
    });

    if (!result || !result.isConfirmed) return;

    try {
      setBookingLoading(true);
      const token = localStorage.getItem("token");
      const body = {
        date: new Date(selectedSlot.start).toISOString(),
        slotStartIso: new Date(selectedSlot.start).toISOString(),
        slotEndIso: new Date(selectedSlot.end).toISOString(),
      };

      if (isReassignMode) body.newDoctorId = doctorId;

      const reassignCandidates = [
        `${API}/api/appointment/${rescheduleApptId}/reassign`,
        `${API}/api/appointment/${rescheduleApptId}/assign`,
      ];

      const rescheduleCandidates = [
        `${API}/api/appointment/reschedule/${rescheduleApptId}`,
      ];

      const urlCandidates = isReassignMode
        ? reassignCandidates
        : rescheduleCandidates;

      let lastErr = null;
      let successJson = null;

      for (const url of urlCandidates) {
        try {
          const r = await fetch(url, {
            method: isReassignMode ? "PATCH" : "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(body),
          });
          const j = await r.json().catch(() => null);
          if (r.ok) {
            successJson = j;
            break;
          } else {
            lastErr =
              j?.message || (j && JSON.stringify(j)) || `HTTP ${r.status}`;
          }
        } catch (e) {
          lastErr = e.message || String(e);
        }
      }

      if (!successJson) throw new Error(lastErr || `${humanLabel} failed`);

      await Swal.fire({
        icon: "success",
        title: `${humanLabel}d`,
        text: `Appointment ${
          isReassignMode ? "reassigned" : "rescheduled"
        } successfully.`,
        timer: 1400,
        showConfirmButton: false,
      });

      navigate(`/admin/appointments/doctor/${doctorId}`, { replace: true });
    } catch (e) {
      console.error(`${isReassignMode ? "Reassign" : "Reschedule"} error:`, e);
      Swal.fire({
        icon: "error",
        title: `${isReassignMode ? "Reassign" : "Reschedule"} failed`,
        text: e.message || String(e),
      });
    } finally {
      setBookingLoading(false);
    }
  };

  if (loadingDoctor) return <p>Loading doctor info...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!doctor) return null;


  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-[#134e97]/5 to-[#06adc6]/5" style={{ fontFamily: "'Figtree', sans-serif" }}>
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#134e97] via-[#0b5c9b] to-[#06adc6] mb-4 shadow">
          <div className="backdrop-blur-md bg-white/0 py-3 sm:py-4">
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-1 sm:py-2">
              <div className="flex items-center justify-between">
                {/* LEFT: Back */}
                <button
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 text-xs sm:text-sm rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 transition"
                  aria-label="Back">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <path d="M15 19l-7-7 7-7" />
                  </svg>
                  <span className="hidden sm:inline">Back</span>
                </button>

                {/* CENTER */}
                <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-none">
                  <h1 className="text-base sm:text-2xl font-bold text-white truncate max-w-[220px] sm:max-w-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                    Booking for {resourcePersonTitle(location.state?.doctorName) || "Resource person"}
                  </h1>
                  {location.state?.specialization && (
                    <p className="text-[9px] sm:text-xs text-white/80 mt-0.5 truncate max-w-[220px] sm:max-w-none">
                      {location.state.specialization}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mb-10 rounded-2xl">
        {!isRescheduleMode && !isReassignMode && (
          <div className="w-full mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3 bg-white rounded-2xl border border-slate-100 shadow-md p-4 sm:p-6 overflow-hidden">
              <img
                src={doctor.profileImage || "/avatar-placeholder.png"}
                alt={doctor.name}
                className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl object-cover border border-[#134e97]/10 shadow-md flex-shrink-0"
              />

              <div className="flex-1 min-w-0 text-center sm:text-left">
                <h1 className="text-xl sm:text-xl font-semibold text-[#134e97] truncate" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  {resourcePersonTitle(doctor.name)}
                </h1>

                <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-2 text-xs sm:text-sm font-medium text-[#134e97]">
                  <span className="px-3 py-1 rounded-full bg-white border border-[#134e97]/15 shadow-sm max-w-full break-words">
                    {doctor.specialization || "General"}
                  </span>


                  {doctor.qualification && (
                    <span className="px-3 py-1 rounded-full bg-white border border-[#134e97]/15 shadow-sm max-w-full break-words">
                      {doctor.qualification}
                    </span>
                  )}

                  {doctor.experience != null && (
                    <span className="px-3 py-1 rounded-full bg-white border border-[#134e97]/15 shadow-sm">
                      {doctor.experience} yrs
                    </span>
                  )}
                </div>


                {doctor.about && (
                  <p
                    className="text-xs sm:text-sm text-gray-500 mt-2 whitespace-normal break-words"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                    title={doctor.about}>
                    {doctor.about}
                  </p>
                )}

                {doctor?.dailyTimeRanges &&
                  doctor.dailyTimeRanges.length > 0 && (
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 whitespace-normal break-words">
                      Working hours:{" "}
                      {doctor.dailyTimeRanges
                        .map((r) => `${r.start} - ${r.end}`)
                        .join(", ")}
                    </p>
                  )}

                <div className="mt-3 flex flex-col sm:flex-row gap-2 items-center sm:items-start">
                  <button
                    type="button"
                    onClick={() => setIsBlockOpen(true)}
                    className="px-2 py-1.5 rounded-full bg-white text-red-600 border border-red-300 hover:bg-red-50 text-sm font-medium w-full sm:w-auto transition-all duration-200">
                    Block Calendar Dates
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="w-full mb-4 sm:mb-4 md:mb-6 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#134e97] leading-tight px-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            {isReassignMode
              ? "Appointment Reassign"
              : isRescheduleMode
              ? "Appointment Reschedule"
              : "Book An Appointment"}
          </h2>
        </div>

        <div className="grid grid-cols-1 min-[991px]:grid-cols-12 gap-4 min-[991px]:gap-5">
          <section className="col-span-12 min-[991px]:col-span-6 bg-white p-4 sm:p-6 rounded-2xl shadow-md border border-slate-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#134e97]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Select Available Date
              </h2>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-normal">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-teal-100 border border-teal-300" />{" "}
                  <span className="text-xs text-gray-600">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-rose-100 border border-rose-200" />{" "}
                  <span className="text-xs text-gray-600">Blocked / Fully Booked</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-blue-100 border border-blue-300" />{" "}
                  <span className="text-xs text-gray-600">Selected</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 mb-6">
              <button
                type="button"
                disabled={isPrevDisabled}
                onClick={() =>
                  setViewMonth(
                    (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1)
                  )
                }
                className={`px-5 py-2 rounded-full border text-xs sm:text-sm transition-all duration-200 ${
                  isPrevDisabled
                    ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                    : "bg-white text-[#134e97] border-[#134e97]/30 hover:bg-[#134e97]/5"
                }`}>
                ← Prev
              </button>

              <span className="text-base sm:text-lg font-bold text-[#134e97] text-center truncate">
                {viewMonth.toLocaleString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </span>

              <button
                type="button"
                onClick={() =>
                  setViewMonth(
                    (m) => new Date(m.getFullYear(), m.getMonth() + 1, 1)
                  )
                }
                className="px-5 py-2 rounded-full border bg-white text-[#134e97] border-[#134e97]/30 shadow-sm hover:bg-[#134e97]/5 transition-all duration-200 text-xs sm:text-sm">
                Next →
              </button>
            </div>

            <div className="grid grid-cols-7 text-center text-xs sm:text-sm text-gray-500 mb-3 font-normal">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="truncate">
                  {d}
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#134e97]/10 bg-[#134e97]/2 p-2 sm:p-3 overflow-auto text-[11px] sm:text-sm">
              <CalendarGrid
                days={monthDays}
                selectedDate={selectedDate}
                onSelectDate={(d) => setSelectedDate(d)}
                availabilityMap={availabilityMap}
                doctor={doctor}
              />
            </div>
          </section>

          <section className="col-span-12 min-[991px]:col-span-6 bg-white p-4 sm:p-6 rounded-2xl shadow-md border border-slate-100">
            <div className="flex items-start justify-between mb-4 gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-base sm:text-lg font-semibold text-[#134e97]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  {isReassignMode
                    ? "Select New Slot"
                    : isRescheduleMode
                    ? "Select New Slot"
                    : "Select Available Slot"}
                </h2>
              </div>
              <div className="ml-2 flex-shrink-0">
                <span className="inline-block text-xs px-2 py-1 rounded-full bg-[#134e97]/5 border border-[#134e97]/10 text-[#134e97] shadow-sm">
                  {isReassignMode
                    ? "Reassign"
                    : isRescheduleMode
                    ? "Reschedule"
                    : "New"}
                </span>
              </div>
            </div>

            {(isRescheduleMode || isReassignMode) && apptDetails && (
              <div className="mb-4 p-3 sm:p-4 rounded-lg border border-slate-100 bg-gradient-to-r from-white to-gray-50 shadow-sm text-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-gray-700 truncate">
                      <strong>Patient:</strong>{" "}
                      {apptDetails.patientId?.name ??
                        apptDetails.patient?.name ??
                        apptDetails.patientName ??
                        "—"}
                    </p>
                    <p className="text-sm text-gray-700 mt-1 truncate">
                      <strong>Current slot:</strong>{" "}
                      {apptDetails.slotStartIso
                        ? `${new Date(
                            apptDetails.slotStartIso
                          ).toLocaleDateString()} ${new Date(
                            apptDetails.slotStartIso
                          ).toLocaleTimeString()}`
                        : "—"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <p className="mb-2 font-semibold text-gray-700 text-sm">
              Date:{" "}
              <span className="text-gray-600 font-medium">
                {selectedDate
                  ? selectedDate.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "—"}
              </span>
            </p>

            <div className="mb-3">
              <div
                className="grid 
      grid-cols-3 
      sm:grid-cols-4
      md:grid-cols-4
      lg:grid-cols-4 
      gap-3">
                {!(doctor?.googleCalendar?.isConnected || doctor?.googleCalendar?.connected) ? (
                  <div className="col-span-full text-gray-600">
                    No slots available
                  </div>
                ) : slotsLoading ? (
                  <div className="col-span-full text-gray-500">
                    Loading slots...
                  </div>
                ) : unifiedSlots.length ? (
                  unifiedSlots.map((slotItem) => {
                    const isSel =
                      selectedSlot &&
                      selectedSlot.start === slotItem.start &&
                      selectedSlot.end === slotItem.end;

                    const timeText = new Date(
                      slotItem.start
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    if (slotItem.clickable) {
                      return (
                        <button
                          key={`av-${slotItem.start}`}
                          type="button"
                          onClick={() => setSelectedSlot(slotItem.raw)}
                          className={
                            isSel
                              ? "w-full px-3 py-2 rounded-full text-sm bg-[#134e97] text-white border border-[#013473] shadow"
                              : "w-full px-3 py-2 rounded-full text-sm border border-[#134e97]/30 text-[#134e97] bg-white hover:bg-[#134e97]/5 hover:border-[#134e97]/50 hover:shadow-sm transition"
                          }>
                          {timeText}
                        </button>
                      );
                    }

                    return (
                      <button
                        key={`${slotItem.type}-${slotItem.start}`}
                        type="button"
                        disabled
                        className="w-full px-3 py-2 rounded-full text-sm bg-gray-200 text-gray-600 border border-slate-200 cursor-not-allowed">
                        {timeText}
                      </button>
                    );
                  })
                ) : (
                  <div className="col-span-full text-gray-600">
                    No slots available
                  </div>
                )}
              </div>
            </div>

            {!isRescheduleMode && !isReassignMode && (
              <>
                <div className="mb-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        const v = e.target.value;
                        setSearchQuery(v);
                        if (patientId) setPatientId("");
                        if (searchTimeout.current)
                          clearTimeout(searchTimeout.current);
                        searchTimeout.current = setTimeout(
                          () => handleSearchPatients(v),
                          250
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSearchPatients();
                        } else if (e.key === "Escape") {
                          handleClearSelectedPatient();
                        }
                      }}
                      placeholder="Search client name, email, or mobile"
                      className="w-full p-2 pr-10 rounded-md text-sm bg-white border border-[#134e97]/30 hover:border-[#134e97]/50 focus:border-[#134e97] focus:ring-1 focus:ring-[#134e97] outline-none"
                      aria-label="Search client name, email, or mobile"
                    />
                    <button
                      type="button"
                      onClick={() => handleSearchPatients()}
                      disabled={searching}
                      className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 rounded-md bg-[#134e97] text-white text-sm shadow-sm hover:bg-[#013473]"
                      aria-label="Search patients">
                      <Search className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2">
                    {patientId && (
                      <div className="p-2 rounded-md bg-white border border-green-200 shadow-sm text-sm">
                        <strong>Selected:</strong>{" "}
                        {patients.find((x) => x._id === patientId)?.name ??
                          searchQuery}
                        {" | "}
                        {patients.find((x) => x._id === patientId)?.raw
                          ?.email ?? "|"}
                        {" | "}
                        {patients.find((x) => x._id === patientId)?.raw
                          ?.phone ?? "|"}
                        <button
                          type="button"
                          onClick={handleClearSelectedPatient}
                          className="ml-3 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs border border-gray-200 hover:bg-gray-200 transition-all duration-200">
                          Clear
                        </button>
                      </div>
                    )}

                    {!patientId &&
                      searchResults &&
                      searchResults.length > 0 && (
                        <div className="mt-2 border border-slate-100 rounded-md bg-white p-2 max-h-40 overflow-auto text-sm">
                          {searchResults.map((p) => (
                            <button
                              key={p._id}
                              type="button"
                              onClick={() => handleSelectPatient(p)}
                              className="w-full text-left px-2 py-2 rounded hover:bg-[#134e97]/5 flex items-center justify-between">
                              <div className="truncate">
                                <div className="font-medium text-[#134e97] truncate">
                                  {p.name}
                                </div>
                                <div className="text-xs text-gray-600 leading-tight">
                                  <div className="truncate">
                                    {p.raw?.email ?? p.email ?? "|"}
                                  </div>
                                  <div className="truncate">
                                    {p.raw?.phone ?? p.phone ?? "|"}
                                  </div>
                                </div>
                              </div>
                              <div className="ml-2 text-xs text-gray-500">
                                Select
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                    {!patientId &&
                      !searching &&
                      searchResults &&
                      searchResults.length === 0 &&
                      searchQuery.trim() !== "" && (
                        <div className="mt-2 text-sm text-gray-600">
                          No matching patients found.
                        </div>
                      )}

                    {searching && (
                      <div className="mt-2 text-sm text-gray-600">
                        Searching...
                      </div>
                    )}
                  </div>

                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setShowAddPatient(true)}
                      className="px-5 py-2 rounded-full bg-[#134e97] text-white hover:bg-[#013473] text-sm font-medium transition-all duration-200">
                      + Add New Client
                    </button>
                  </div>
                </div>

                {showAddPatient && (
                  <div className="bg-[#134e97]/2 border border-slate-100 rounded-xl p-4 sm:p-5 mb-4 shadow-sm">
                    <h3 className="text-sm sm:text-md font-semibold text-[#134e97] mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                      New Client Details
                    </h3>
                    <input
                      className="w-full p-2 border rounded-md mb-3 bg-white border-[#134e97]/30 focus:ring-2 focus:ring-[#134e97]/20 text-sm"
                      placeholder="Name"
                      value={newPatient.name}
                      onChange={(e) =>
                        setNewPatient({ ...newPatient, name: e.target.value })
                      }
                    />
                    <input
                      type="email"
                      className="w-full p-2 border rounded-md mb-3 bg-white border-[#134e97]/30 focus:ring-2 focus:ring-[#134e97]/20 text-sm"
                      placeholder="Email"
                      value={newPatient.email}
                      onChange={(e) =>
                        setNewPatient({ ...newPatient, email: e.target.value })
                      }
                    />
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      className="w-full p-2 border rounded-md mb-3 bg-white border-[#134e97]/30 focus:ring-2 focus:ring-[#134e97]/20 text-sm"
                      placeholder="Mobile Number"
                      value={newPatient.phone}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, "");
                        if (digitsOnly.length <= 10)
                          setNewPatient({ ...newPatient, phone: digitsOnly });
                      }}
                    />
                    <div className="flex flex-col sm:flex-row justify-end gap-3">
                      <button
                        className="px-5 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium transition-all duration-200"
                        onClick={() => setShowAddPatient(false)}>
                        Cancel
                      </button>
                      <button
                        className="px-5 py-2 rounded-full bg-[#134e97] text-white hover:bg-[#013473] text-sm font-medium transition-all duration-200"
                        onClick={handleCreatePatient}>
                        Register
                      </button>
                    </div>
                  </div>
                )}

                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Meeting notes (optional)
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Brief note about symptoms"
                  className="w-full rounded-md border border-[#134e97]/30 p-2 mb-4 text-sm"
                  rows={3}
                />
              </>
            )}

            {bookingError && (
              <p className="text-red-600 mb-2 text-sm">{bookingError}</p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-3">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    isRescheduleMode || isReassignMode
                      ? `/admin/appointments/doctor/${doctorId}`
                      : "/admin/dashboard"
                  )
                }
                className="w-full sm:w-auto flex-1 px-5 py-2.5 rounded-full border border-[#134e97]/30 text-[#134e97] font-medium hover:bg-[#134e97]/5 transition-all duration-200 text-sm">
                Back
              </button>

              {isRescheduleMode || isReassignMode ? (
                <button
                  disabled={bookingLoading || !selectedSlot}
                  onClick={confirmAction}
                  className={`w-full sm:w-auto flex-1 px-5 py-2.5 rounded-full font-medium text-white shadow transition-all duration-200 ${
                    bookingLoading || !selectedSlot
                      ? "bg-[#134e97]/30 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700 shadow-md"
                  } text-sm`}>
                  {bookingLoading
                    ? "Saving..."
                    : isReassignMode
                    ? "Reassign"
                    : "Reschedule"}
                </button>
              ) : (
                <button
                  disabled={
                    bookingLoading ||
                    !selectedSlot ||
                    !patientId ||
                    !selectedDate
                  }
                  onClick={bookAppointment}
                  className={`w-full sm:w-auto flex-1 px-5 py-2.5 rounded-full font-medium text-white shadow transition-all duration-200 ${
                    bookingLoading ||
                    !selectedSlot ||
                    !patientId ||
                    !selectedDate
                      ? "bg-[#134e97]/30 cursor-not-allowed"
                      : "bg-[#134e97] hover:bg-[#013473] shadow-md"
                  } text-sm`}>
                  {bookingLoading ? "Booking..." : "Confirm"}
                </button>
              )}
            </div>
          </section>
        </div>
      </main>

      <BlockDateModal
        isOpen={isBlockOpen}
        onClose={() => setIsBlockOpen(false)}
        doctorId={doctorId}
        onSuccess={async () => {
          await fetchBlockedSlots(doctorId);
          await fetchDoctor();
          setIsBlockOpen(false);
        }}
      />

      <Footer />
    </div>
  );
}
