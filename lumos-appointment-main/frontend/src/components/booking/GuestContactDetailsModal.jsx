import React, { useEffect, useId, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  Shield,
  User,
} from "lucide-react";

function FloatingField({
  id,
  label,
  type = "text",
  value,
  onChange,
  icon: Icon,
  placeholder,
  autoComplete,
  inputMode,
}) {
  return (
    <div className="relative">
      <div className="relative h-[58px] group">
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors duration-200 group-focus-within:text-[#134e97]"
          aria-hidden
        />
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder=" "
          autoComplete={autoComplete}
          inputMode={inputMode}
          className="peer h-full w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 pb-2 pl-11 pr-3.5 pt-5 text-sm text-slate-900 shadow-sm outline-none transition-all duration-200 placeholder:text-transparent focus:border-[#134e97] focus:ring-4 focus:ring-[#134e97]/12"
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-11 top-3.5 z-10 text-[0.6875rem] font-semibold text-slate-600 transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-placeholder-shown:text-slate-500 peer-focus:top-3.5 peer-focus:translate-y-0 peer-focus:text-[0.6875rem] peer-focus:font-semibold peer-focus:text-[#134e97]">
          {label}
        </label>
      </div>
      {placeholder ? (
        <span className="sr-only">{placeholder}</span>
      ) : null}
    </div>
  );
}

export default function GuestContactDetailsModal({ open, onSubmit, onCancel }) {
  const baseId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    const onKey = (e) => {
      if (e.key === "Escape") onCancel?.();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onCancel]);

  function validate() {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) return "Please enter your name";
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return "Please enter a valid email";
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, "").length < 10) {
      return "Please enter a valid phone number";
    }
    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    onSubmit?.({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[2500] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${baseId}-title`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}>
          <button
            type="button"
            className="absolute inset-0 bg-[#134e97]/20 backdrop-blur-[5px]"
            aria-label="Close contact form"
            onClick={onCancel}
          />

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-20 top-12 h-56 w-56 rounded-full bg-[#134e97]/10 blur-3xl" />
            <div className="absolute -right-16 bottom-8 h-64 w-64 rounded-full bg-[#06adc6]/15 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.28]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          <motion.div
            className="relative z-10 w-full max-w-[440px] max-h-[88vh] overflow-y-auto rounded-2xl border border-[#e8f4fc] bg-gradient-to-b from-white to-[#e8f4fc]/80 p-0.5 shadow-[0_20px_48px_rgba(19,78,151,0.18)] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <div className="rounded-[0.9rem] border border-white/90 bg-white/90 p-5 backdrop-blur-xl sm:p-6">
              <div className="mb-4 flex flex-col items-center text-center">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#e8f4fc] bg-[#f8fbff] text-[#134e97] shadow-sm">
                  <User className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h2
                  id={`${baseId}-title`}
                  className="text-xl font-bold leading-tight tracking-tight text-[#134e97] sm:text-[1.35rem]">
                  Your contact details
                </h2>
              </div>

              <form className="space-y-3" onSubmit={handleSubmit} noValidate>
                <FloatingField
                  id={`${baseId}-name`}
                  label="Full name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  icon={User}
                  autoComplete="name"
                />
                <FloatingField
                  id={`${baseId}-email`}
                  label="Email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  icon={Mail}
                  autoComplete="email"
                />
                <FloatingField
                  id={`${baseId}-phone`}
                  label="Phone number"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError(null);
                  }}
                  icon={Phone}
                  autoComplete="tel"
                  inputMode="tel"
                />

                {error ? (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="flex items-center gap-2 px-0.5 pt-0.5 text-xs text-slate-500 sm:text-[0.8125rem]">
                  <Shield className="h-3.5 w-3.5 shrink-0 text-[#06adc6]" aria-hidden />
                  <span>Your information is secure and will never be shared.</span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                  <motion.button
                    type="button"
                    onClick={onCancel}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#134e97] shadow-sm transition-colors hover:border-[#134e97]/25 hover:bg-[#f8fbff]"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                    Back
                  </motion.button>

                  <motion.button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#134e97] via-[#2a6cb8] to-[#06adc6] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(19,78,151,0.32)] transition-[filter,box-shadow] hover:brightness-105"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}>
                    Continue
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
