import React, { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Calendar,
  CalendarDays,
  CalendarX,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  Phone,
  Sparkles,
  Trash2,
  User,
  Video,
} from "lucide-react";
import Header from "@/components/HomePage/Header";
import Footer from "@/components/HomePage/Footer";
import PageBackButton from "@/components/common/PageBackButton";
import { BOOK_APPOINTMENT_PAGE_CONTAINER } from "@/config/lumosPublicPageLayout";
import {
  CLIENT_RESCHEDULE_PATH,
  RESOURCE_PERSONS_PATH,
} from "@/lib/clientRoutes";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import { getImageUrl, hasRealProfilePhoto } from "@/utils/imageUrl";
import { getApiOrigin, formatFetchError } from "@/utils/api";
import { formatSlotTime12h } from "@/components/Dashboard/lumos/LumosAppointmentPage";
import "./RescheduleAppointmentPage.css";
import "./CancelAppointmentPage.css";

const CANCEL_LIMIT = 3;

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

function formatTimeRange(startIso, endIso) {
  if (!startIso) return "—";
  const start = formatSlotTime12h(startIso);
  const end = endIso ? formatSlotTime12h(endIso) : "";
  return end ? `${start} – ${end}` : start;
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

function statusBadgeClass(status) {
  const s = String(status || "Scheduled").toLowerCase();
  if (s === "scheduled") return "cx-status-badge--scheduled";
  if (s === "rescheduled") return "cx-status-badge--rescheduled";
  return "cx-status-badge--default";
}

function formatAppointmentMode(mode) {
  const value = String(mode || "").trim();
  if (value === "offline") return "In Person";
  if (value === "online") return "Video Call";
  return value || "—";
}

function AppointmentDetailsCard({ appointment, doctor, patient }) {
  if (!appointment || !doctor) return null;

  return (
    <article className="cx-card cx-card--details">
      <header className="cx-card__head">
        <span className="cx-card__head-icon" aria-hidden>
          <Calendar className="h-4 w-4" />
        </span>
        Appointment details
      </header>

      <div className="cx-card__body">
        <div className="cx-details__doctor">
          {hasRealProfilePhoto(doctor.profileImage) ? (
            <img
              src={getImageUrl(doctor.profileImage, doctor.name)}
              alt=""
              className="cx-details__avatar"
            />
          ) : (
            <span className="cx-details__avatar-fallback" aria-hidden>
              {doctorInitials(doctor.name)}
            </span>
          )}
          <div>
            <p className="cx-details__name">{resourcePersonTitle(doctor.name)}</p>
            <p className="cx-details__role">{doctor.specialization || "—"}</p>
          </div>
        </div>

        <div className="cx-details__scheduled">
          <span className="cx-details__scheduled-label">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Scheduled for
          </span>
          <p className="cx-details__scheduled-date">
            {formatDateLong(appointment.slotStartIso)}
          </p>
          <p className="cx-details__scheduled-time">
            {formatTimeRange(appointment.slotStartIso, appointment.slotEndIso)}
          </p>
        </div>

        <dl className="cx-details__meta">
          <div className="cx-meta-tile">
            <dt><User className="h-3.5 w-3.5" aria-hidden /> Name</dt>
            <dd>{patient?.name || "—"}</dd>
          </div>
          <div className="cx-meta-tile cx-meta-tile--email">
            <dt><Mail className="h-3.5 w-3.5" aria-hidden /> Email</dt>
            <dd>{patient?.email || "—"}</dd>
          </div>
          {patient?.phone ? (
            <div className="cx-meta-tile">
              <dt><Phone className="h-3.5 w-3.5" aria-hidden /> Phone</dt>
              <dd>{patient.phone}</dd>
            </div>
          ) : null}
          {appointment.symptoms ? (
            <div className="cx-meta-tile">
              <dt><Sparkles className="h-3.5 w-3.5" aria-hidden /> Service</dt>
              <dd>{appointment.symptoms}</dd>
            </div>
          ) : null}
          {appointment.mode ? (
            <div className="cx-meta-tile">
              <dt><Video className="h-3.5 w-3.5" aria-hidden /> Mode</dt>
              <dd>{formatAppointmentMode(appointment.mode)}</dd>
            </div>
          ) : null}
          <div className="cx-meta-tile cx-meta-tile--status">
            <dt><Clock className="h-3.5 w-3.5" aria-hidden /> Status</dt>
            <dd>
              <span
                className={`cx-status-badge ${statusBadgeClass(appointment.status)}`}>
                <Clock className="h-3 w-3" aria-hidden />
                {appointment.status || "Scheduled"}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

function CancelPageShell({ children }) {
  return (
    <div className="reschedule-page cx-page min-h-screen flex flex-col">
      <Header />
      <main
        className={`reschedule-page__main ${BOOK_APPOINTMENT_PAGE_CONTAINER} flex-1`}>
        <PageBackButton className="reschedule-page__back" to={RESOURCE_PERSONS_PATH} />
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function CancelAppointmentPage() {
  const [searchParams] = useSearchParams();
  const appointmentIdParam = searchParams.get("appointmentId");
  const tokenParam = searchParams.get("token");

  const [details, setDetails] = useState(null);
  const [cancelToken, setCancelToken] = useState(tokenParam || "");
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [pageError, setPageError] = useState(null);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  const apiBase = getApiOrigin();

  const loadDetails = useCallback(
    async (appointmentId, token) => {
      setDetailsLoading(true);
      setPageError(null);
      try {
        const q = new URLSearchParams();
        if (token) q.set("token", token);
        const res = await fetch(
          `${apiBase}/api/appointment/cancel/details/${appointmentId}?${q.toString()}`
        );
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.status !== "success") {
          throw new Error(json.message || "Could not load appointment");
        }
        setDetails(json.data);
        setCancelToken(json.data.cancelToken || token || "");
      } catch (err) {
        setDetails(null);
        setPageError(formatFetchError(err, "Failed to load appointment"));
      } finally {
        setDetailsLoading(false);
      }
    },
    [apiBase]
  );

  useEffect(() => {
    if (!appointmentIdParam) return;
    loadDetails(appointmentIdParam, tokenParam || undefined);
  }, [appointmentIdParam, tokenParam, loadDetails]);

  const limitReached = (details?.patientCancelCount ?? 0) >= CANCEL_LIMIT;

  async function handleCancel() {
    if (!details?.appointment?._id || !cancelToken) {
      setPageError("Invalid cancel link. Please use the link from your email.");
      return;
    }

    const confirm = await Swal.fire({
      title: "Cancel this appointment?",
      html: `This will cancel your booking on<br/><strong>${formatDateLong(details.appointment.slotStartIso)}</strong> at <strong>${formatSlotTime12h(details.appointment.slotStartIso)}</strong>.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel",
      cancelButtonText: "Go back",
      confirmButtonColor: "#dc2626",
    });
    if (!confirm.isConfirmed) return;

    setSubmitting(true);
    setPageError(null);
    try {
      const res = await fetch(
        `${apiBase}/api/appointment/guest-cancel/${details.appointment._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token: cancelToken,
            reason: reason.trim() || undefined,
          }),
        }
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.status !== "success") {
        throw new Error(json.message || "Cancellation failed");
      }

      setCancelled(true);
      await Swal.fire({
        icon: "success",
        title: "Cancelled",
        text: "Your appointment has been cancelled. A confirmation email will be sent shortly.",
        confirmButtonColor: "#134e97",
      });
    } catch (err) {
      setPageError(formatFetchError(err, "Cancellation failed"));
    } finally {
      setSubmitting(false);
    }
  }

  const heroSubtitle = appointmentIdParam
    ? "Review your booking details, let us know the reason for cancellation, and confirm to cancel your appointment."
    : "Open the cancel link from your confirmation email to manage your booking.";

  return (
    <CancelPageShell>
      <header className="reschedule-page__hero cx-hero">
        <p className="reschedule-page__eyebrow">
          <Calendar className="h-3.5 w-3.5" aria-hidden />
          Manage booking
        </p>
        <h1 className="reschedule-page__title">Cancel appointment</h1>
        <p className="reschedule-page__subtitle cx-hero__subtitle">
          {heroSubtitle}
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

      {cancelled ? (
        <div className="cx-success">
          <span className="cx-success__icon" aria-hidden>
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h2>Appointment cancelled</h2>
          <p>
            Your booking has been cancelled. A confirmation email will arrive shortly.
          </p>
          <div className="cx-success__links">
            <Link to={RESOURCE_PERSONS_PATH}>Book another appointment</Link>
            <Link to={CLIENT_RESCHEDULE_PATH}>Reschedule a different booking</Link>
          </div>
        </div>
      ) : null}

      {!cancelled && details && !detailsLoading ? (
        <div className="cx-layout">
          <AppointmentDetailsCard
            appointment={details.appointment}
            doctor={details.doctor}
            patient={details.patient}
          />

          <article className="cx-card cx-card--form" aria-labelledby="cancel-form-heading">
            <header className="cx-card__head cx-card__head--danger" id="cancel-form-heading">
              <span className="cx-card__head-icon cx-card__head-icon--danger" aria-hidden>
                <CalendarX className="h-4 w-4" />
              </span>
              Cancel your appointment
            </header>

            <div className="cx-card__body">
              {limitReached ? (
                <p className="cx-limit">
                  You have reached the maximum of {CANCEL_LIMIT} cancellations.
                  Please contact{" "}
                  <a href="mailto:india.lumos@gmail.com">india.lumos@gmail.com</a> or
                  call +91 91480 80000.
                </p>
              ) : (
                <>
                  <div className="cx-alert cx-alert--warning" role="alert">
                    <Info className="h-4 w-4 shrink-0" aria-hidden />
                    <span>
                      This action cannot be undone. Your time slot will be released
                      for others to book.
                    </span>
                  </div>

                  <label className="cx-field">
                    <span className="cx-field__label">
                      Reason for cancellation (optional)
                    </span>
                    <textarea
                      className="cx-field__textarea"
                      rows={3}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Let us know why you're canceling"
                    />
                  </label>

                  {details.rescheduleToken && details.appointment?._id ? (
                    <div className="cx-alert cx-alert--info">
                      <Info className="h-4 w-4 shrink-0" aria-hidden />
                      <span>
                        Need to reschedule instead?{" "}
                        <Link
                          to={`${CLIENT_RESCHEDULE_PATH}?appointmentId=${details.appointment._id}&token=${encodeURIComponent(details.rescheduleToken)}`}>
                          Reschedule this appointment →
                        </Link>
                      </span>
                    </div>
                  ) : null}

                  <div className="cx-actions">
                    <button
                      type="button"
                      className="cx-btn-cancel"
                      disabled={submitting}
                      onClick={handleCancel}>
                      <Trash2 className="h-4 w-4" aria-hidden />
                      {submitting ? "Cancelling…" : "Cancel appointment"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </article>
        </div>
      ) : null}

      {!cancelled && !details && !detailsLoading && appointmentIdParam ? (
        <p className="reschedule-page__loading">
          Unable to load this appointment. The link may have expired.
        </p>
      ) : null}
    </CancelPageShell>
  );
}
