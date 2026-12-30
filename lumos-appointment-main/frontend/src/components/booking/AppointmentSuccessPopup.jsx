import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Check, Clock, MapPin } from "lucide-react";
import { APPOINTMENT_SUCCESS_COPY } from "@/utils/appointmentSuccessFormat";
import "./AppointmentSuccessPopup.css";

const CONFETTI = ["✦", "■", "✦", "●", "✦", "■"];

export default function AppointmentSuccessPopup({
  open,
  variant = "booked",
  dateLabel,
  timeLabel,
  locationLabel,
  onClose,
}) {
  const copy = APPOINTMENT_SUCCESS_COPY[variant] || APPOINTMENT_SUCCESS_COPY.booked;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="appt-success-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appt-success-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}>
          <motion.div
            className="appt-success-card"
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
            <div className="appt-success-burst" aria-hidden>
              {CONFETTI.map((shape, i) => (
                <span
                  key={shape + i}
                  className={`appt-success-confetti appt-success-confetti--${i + 1}`}>
                  {shape}
                </span>
              ))}
              <span className="appt-success-ribbon appt-success-ribbon--left" />
              <span className="appt-success-ribbon appt-success-ribbon--right" />
              <motion.div
                className="appt-success-check"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 16,
                  delay: 0.08,
                }}>
                <Check aria-hidden />
              </motion.div>
            </div>

            <h2 id="appt-success-title" className="appt-success-title">
              {copy.title}
            </h2>

            <div className="appt-success-divider" aria-hidden>
              ✦
            </div>

            <p className="appt-success-message">{copy.message}</p>

            <motion.div
              className="appt-success-details"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}>
              <div className="appt-success-details-row">
                <div className="appt-success-detail">
                  <span className="appt-success-detail-icon">
                    <Calendar aria-hidden />
                  </span>
                  <span>
                    <span className="appt-success-detail-label">Date</span>
                    <span className="appt-success-detail-value">{dateLabel}</span>
                  </span>
                </div>
                <div className="appt-success-detail">
                  <span className="appt-success-detail-icon">
                    <Clock aria-hidden />
                  </span>
                  <span>
                    <span className="appt-success-detail-label">Time</span>
                    <span className="appt-success-detail-value">{timeLabel}</span>
                  </span>
                </div>
              </div>
              <div className="appt-success-detail">
                <span className="appt-success-detail-icon">
                  <MapPin aria-hidden />
                </span>
                <span>
                  <span className="appt-success-detail-label">Location</span>
                  <span className="appt-success-detail-value">{locationLabel}</span>
                </span>
              </div>
            </motion.div>

            <div className="appt-success-divider" aria-hidden>
              ●
            </div>

            <motion.button
              type="button"
              className="appt-success-primary"
              onClick={onClose}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.3 }}>
              OK
            </motion.button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
