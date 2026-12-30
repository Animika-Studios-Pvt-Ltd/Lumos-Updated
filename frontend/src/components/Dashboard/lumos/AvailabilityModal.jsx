import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Clock, Plus, Trash2, Save } from "lucide-react";
import { Button } from "../../ui/button";
import Swal from "sweetalert2";

const AvailabilityModal = ({ isOpen, onClose, doctorId, currentAvailability, onSuccess, submitUrl, successTitle, successText, panelTitle }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [appointmentDuration, setAppointmentDuration] = useState(30);
  const [availabilityMode, setAvailabilityMode] = useState("default");

  const [dailyTimeRanges, setDailyTimeRanges] = useState([
    { start: "10:00", end: "17:00" }
  ]);

  const [availabilityRange, setAvailabilityRange] = useState({
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
    excludedWeekdays: []
  });

  const [customDailySchedule, setCustomDailySchedule] = useState({
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: []
  });

  const hasInitialized = useRef(false);
  const skipSync = useRef(false); // ✅ Prevent unwanted syncs during load

  const weekdays = [
    { value: 0, label: "Sun" },
    { value: 1, label: "Mon" },
    { value: 2, label: "Tue" },
    { value: 3, label: "Wed" },
    { value: 4, label: "Thu" },
    { value: 5, label: "Fri" },
    { value: 6, label: "Sat" }
  ];

  const durationOptions = [15, 30, 45, 60];

  // ✅ LOAD DATA FROM DB - FIXED VERSION
  useEffect(() => {
    if (!isOpen) {
      hasInitialized.current = false;
      skipSync.current = false;
      return;
    }

    if (hasInitialized.current) {
      console.log('⚠️ Already initialized, skipping reload');
      return;
    }

    hasInitialized.current = true;
    skipSync.current = true; // Disable sync during initialization

    console.log("🔍 ===== AVAILABILITY MODAL OPENED =====");
    console.log("📦 Raw currentAvailability:", JSON.stringify(currentAvailability, null, 2));

    const cav = currentAvailability || {};

    // STEP 1: Set mode from DB
    const mode = cav.availabilityMode || "default";
    setAvailabilityMode(mode);
    console.log("🔄 Mode from DB:", mode);

    // STEP 2: Appointment duration
    setAppointmentDuration(cav.appointmentDuration || 30);

    // STEP 3: Availability range
    const ar = cav.availabilityRange || {};
    const excludedDays = Array.isArray(ar.excludedWeekdays) ? [...ar.excludedWeekdays] : [];

    setAvailabilityRange({
      startDate: ar.startDate
        ? new Date(ar.startDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      endDate: ar.endDate
        ? new Date(ar.endDate).toISOString().split("T")[0]
        : "",
      excludedWeekdays: excludedDays
    });

    // STEP 4: Load time ranges based on mode
    if (Array.isArray(cav.dailyTimeRanges) && cav.dailyTimeRanges.length > 0) {
      console.log("📊 Raw dailyTimeRanges from DB:", cav.dailyTimeRanges);

      if (mode === "custom") {
        // ✅ Custom mode: Build schedule from DB
        console.log("📊 Loading CUSTOM schedule from DB");
        const parsedSchedule = {
          0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: []
        };

        // ✅ Parse each range with day field
        cav.dailyTimeRanges.forEach(r => {
          if (r.day !== undefined && r.day >= 0 && r.day <= 6) {
            parsedSchedule[r.day].push({
              start: r.start || "10:00",
              end: r.end || "17:00"
            });
            console.log(`✅ Added range to day ${r.day}:`, r.start, '-', r.end);
          }
        });

        console.log("✅ Final parsed custom schedule:", parsedSchedule);
        setCustomDailySchedule(parsedSchedule);

        // ✅ Set default ranges from first available day (for mode switching)
        const firstDayWithRanges = Object.values(parsedSchedule).find(arr => arr.length > 0);
        if (firstDayWithRanges && firstDayWithRanges.length > 0) {
          setDailyTimeRanges(firstDayWithRanges.map(r => ({ ...r })));
          console.log("✅ Set default ranges from first working day:", firstDayWithRanges);
        } else {
          setDailyTimeRanges([{ start: "10:00", end: "17:00" }]);
        }

      } else {
        // ✅ Default mode: Load ranges without day field
        console.log("📅 Loading DEFAULT mode from DB");
        const ranges = cav.dailyTimeRanges
          .filter(r => r.day === undefined)
          .map(r => ({
            start: r.start || "10:00",
            end: r.end || "17:00"
          }));

        if (ranges.length > 0) {
          setDailyTimeRanges(ranges);
          console.log("✅ Default ranges loaded:", ranges);
        } else {
          setDailyTimeRanges([{ start: "10:00", end: "17:00" }]);
        }

        // ✅ Build custom schedule from default + excludedWeekdays
        const newCustomSchedule = {};
        weekdays.forEach(day => {
          if (excludedDays.includes(day.value)) {
            newCustomSchedule[day.value] = [];
          } else {
            newCustomSchedule[day.value] = ranges.length > 0
              ? ranges.map(r => ({ ...r }))
              : [{ start: "10:00", end: "17:00" }];
          }
        });
        setCustomDailySchedule(newCustomSchedule);
        console.log("✅ Built custom schedule from default:", newCustomSchedule);
      }
    } else {
      // No data in DB - set defaults
      console.log("⚠️ No dailyTimeRanges in DB, using defaults");
      setDailyTimeRanges([{ start: "10:00", end: "17:00" }]);

      const defaultSchedule = {};
      weekdays.forEach(day => {
        if (excludedDays.includes(day.value)) {
          defaultSchedule[day.value] = [];
        } else {
          defaultSchedule[day.value] = [{ start: "10:00", end: "17:00" }];
        }
      });
      setCustomDailySchedule(defaultSchedule);
    }

    setError("");
    console.log("✅ Modal initialized - enabling sync");

    // ✅ Re-enable sync after a short delay to ensure all state is set
    setTimeout(() => {
      skipSync.current = false;
    }, 100);

  }, [isOpen, currentAvailability]);

  // ✅ SYNC: When dailyTimeRanges change in default mode, update custom schedule
  useEffect(() => {
    if (!hasInitialized.current || skipSync.current) return;
    if (availabilityMode !== "default") return;

    console.log("🔄 Syncing default → custom");
    const newCustomSchedule = {};
    weekdays.forEach(day => {
      if (availabilityRange.excludedWeekdays.includes(day.value)) {
        newCustomSchedule[day.value] = [];
      } else {
        newCustomSchedule[day.value] = dailyTimeRanges.map(r => ({ ...r }));
      }
    });
    setCustomDailySchedule(newCustomSchedule);
  }, [dailyTimeRanges, availabilityMode]);

  // ✅ SYNC: When excludedWeekdays change in default mode, update custom schedule
  useEffect(() => {
    if (!hasInitialized.current || skipSync.current) return;
    if (availabilityMode !== "default") return;

    console.log("🔄 Syncing excludedWeekdays → custom");
    setCustomDailySchedule(prev => {
      const updated = { ...prev };
      weekdays.forEach(day => {
        if (availabilityRange.excludedWeekdays.includes(day.value)) {
          updated[day.value] = [];
        } else if (updated[day.value].length === 0) {
          updated[day.value] = dailyTimeRanges.map(r => ({ ...r }));
        }
      });
      return updated;
    });
  }, [availabilityRange.excludedWeekdays, availabilityMode]);

  // ✅ SYNC: When custom schedule changes, update excludedWeekdays
  useEffect(() => {
    if (!hasInitialized.current || skipSync.current) return;
    if (availabilityMode !== "custom") return;

    console.log("🔄 Syncing custom → excludedWeekdays");
    const newExcluded = [];
    weekdays.forEach(day => {
      const ranges = customDailySchedule[day.value] || [];
      if (ranges.length === 0) {
        newExcluded.push(day.value);
      }
    });
    setAvailabilityRange(prev => ({
      ...prev,
      excludedWeekdays: newExcluded.sort((a, b) => a - b)
    }));
  }, [customDailySchedule, availabilityMode]);

  const handleModeSwitch = (newMode) => {
    if (newMode === availabilityMode) {
      return;
    }

    console.log(`🔄 Switching: ${availabilityMode} → ${newMode}`);
    setAvailabilityMode(newMode);

    if (newMode === "default") {
      const mondayRanges = customDailySchedule[1];
      if (mondayRanges && mondayRanges.length > 0) {
        setDailyTimeRanges(mondayRanges.map(r => ({ ...r })));
      } else {
        let foundRanges = null;
        for (let day of weekdays) {
          const ranges = customDailySchedule[day.value];
          if (ranges && ranges.length > 0) {
            foundRanges = ranges;
            break;
          }
        }
        if (foundRanges) {
          setDailyTimeRanges(foundRanges.map(r => ({ ...r })));
        }
      }
    }
  };

  const addTimeRange = () => {
    setDailyTimeRanges(prev => [...prev, { start: "10:00", end: "17:00" }]);
  };

  const removeTimeRange = (index) => {
    if (dailyTimeRanges.length > 1) {
      setDailyTimeRanges(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateTimeRange = (index, field, value) => {
    setDailyTimeRanges(prev =>
      prev.map((r, i) => (i === index ? { ...r, [field]: value } : r))
    );
  };

  const addCustomTimeRange = (day) => {
    setCustomDailySchedule(prev => ({
      ...prev,
      [day]: [...(prev[day] || []), { start: "10:00", end: "17:00" }]
    }));
  };

  const removeCustomTimeRange = (day, idx) => {
    setCustomDailySchedule(prev => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== idx)
    }));
  };

  const updateCustomTimeRange = (day, idx, field, value) => {
    setCustomDailySchedule(prev => ({
      ...prev,
      [day]: prev[day].map((r, i) => (i === idx ? { ...r, [field]: value } : r))
    }));
  };

  const toggleWeekday = (day) => {
    setAvailabilityRange(prev => {
      const excluded = [...(prev.excludedWeekdays || [])];
      const idx = excluded.indexOf(day);
      if (idx > -1) {
        excluded.splice(idx, 1);
      } else {
        excluded.push(day);
      }
      excluded.sort((a, b) => a - b);
      return { ...prev, excludedWeekdays: excluded };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Authentication required");
        setLoading(false);
        return;
      }

      let ranges = [];

      if (availabilityMode === "default") {
        ranges = dailyTimeRanges.map(r => ({
          start: r.start,
          end: r.end
        }));
      } else {
        for (let day = 0; day <= 6; day++) {
          const dayRanges = customDailySchedule[day] || [];
          dayRanges.forEach(r => {
            ranges.push({
              day: day,
              start: r.start,
              end: r.end
            });
          });
        }
      }

      const payload = {
        availabilityMode,
        dailyTimeRanges: ranges,
        availabilityRange: {
          startDate: availabilityRange.startDate || null,
          endDate: availabilityRange.endDate || null,
          excludedWeekdays: availabilityRange.excludedWeekdays || []
        },
        appointmentDuration: Number(appointmentDuration)
      };

      console.log("📤 Submitting payload:", JSON.stringify(payload, null, 2));

      const endpoint =
        submitUrl || `${import.meta.env.VITE_API_URL}/api/doctor/availability`;

      const response = await fetch(endpoint, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update availability");
      }

      console.log("✅ Server response:", data);

      await Swal.fire({
        icon: "success",
        title: successTitle || "Availability Updated!",
        text: successText || "Your availability settings have been saved successfully.",
        iconColor: "#10b981",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading font-extrabold text-slate-800 tracking-tight mb-2",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6",
          confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs font-bold rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none",
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });

      onClose();
      if (onSuccess) onSuccess();

    } catch (err) {
      console.error("❌ Error:", err);
      setError(err.message || "Failed to update availability");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[200] overflow-y-auto bg-slate-900/60 backdrop-blur-md">
      <div
        className="fixed inset-0 cursor-pointer"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative z-[201] flex min-h-full items-start justify-center px-3 py-6 sm:px-6 sm:py-8 pt-20 sm:pt-24">
      <div
        role="dialog"
        aria-modal="true"
        className="relative bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-[#134e97]/10 w-full max-w-xl max-h-[min(85vh,calc(100dvh-6.5rem))] overflow-hidden flex flex-col my-auto"
      >
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#134e97]/10 rounded-2xl flex items-center justify-center text-[#134e97] shadow-inner">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-heading text-[#134e97] tracking-tight leading-tight font-normal">
                {panelTitle || "Update Availability"}
              </h2>
              <p className="text-xxs sm:text-xs text-slate-500 font-body mt-0.5 font-normal">
                {panelTitle ? "Configure working hours and appointment slots" : "Establish availability and appointment times"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-red-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-2xl text-xs sm:text-sm mb-4 font-body font-normal">
              {error}
            </div>
          )}

          {/* Appointment Duration */}
          <div className="mb-5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <label className="block text-xs font-body uppercase tracking-wider text-slate-500 mb-2.5 font-normal">
              Appointment Duration
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {durationOptions.map((duration) => (
                <button
                  key={duration}
                  type="button"
                  onClick={() => setAppointmentDuration(duration)}
                  className={`py-2.5 px-3 rounded-full text-xs font-body transition-all text-center border cursor-pointer font-normal ${appointmentDuration === duration
                    ? "bg-gradient-to-r from-[#134e97] to-[#013473] text-white border-transparent shadow-sm shadow-[#134e97]/25"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#134e97]/40 hover:bg-slate-50"
                    }`}
                >
                  {duration} min
                </button>
              ))}
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="mb-5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <label className="block text-xs font-body uppercase tracking-wider text-slate-500 mb-2.5 font-normal">
              Availability Type
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleModeSwitch("default")}
                className={`py-2.5 px-3 rounded-full text-xs font-body transition-all text-center border cursor-pointer font-normal ${availabilityMode === "default"
                  ? "bg-gradient-to-r from-[#134e97] to-[#013473] text-white border-transparent shadow-sm shadow-[#134e97]/25"
                  : "bg-white text-slate-600 border-slate-200 hover:border-[#134e97]/40 hover:bg-slate-50"
                  }`}
              >
                Default (Same every day)
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch("custom")}
                className={`py-2.5 px-3 rounded-full text-xs font-body transition-all text-center border cursor-pointer font-normal ${availabilityMode === "custom"
                  ? "bg-gradient-to-r from-[#134e97] to-[#013473] text-white border-transparent shadow-sm shadow-[#134e97]/25"
                  : "bg-white text-slate-600 border-slate-200 hover:border-[#134e97]/40 hover:bg-slate-50"
                  }`}
              >
                Custom (Per day)
              </button>
            </div>
          </div>

          {/* Default Mode Shift Hours */}
          {availabilityMode === "default" && (
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-body uppercase tracking-wider text-slate-500 font-normal">
                  Daily Working Hours
                </label>
                <Button
                  type="button"
                  onClick={addTimeRange}
                  size="sm"
                  className="bg-[#134e97] hover:bg-[#0b5c9b] text-white rounded-full text-xs px-4 cursor-pointer font-body font-normal"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Add Shift
                </Button>
              </div>

              <div className="space-y-3">
                {dailyTimeRanges.map((range, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white via-white to-slate-50 p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center gap-4 relative group"
                  >
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-body uppercase tracking-wide text-slate-400 mb-1 block font-normal">
                          Start Time
                        </label>
                        <input
                          type="time"
                          value={range.start}
                          onChange={(e) => updateTimeRange(index, "start", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#134e97]/20 focus:border-[#134e97] outline-none text-xs font-body text-slate-800 font-normal"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-body uppercase tracking-wide text-slate-400 mb-1 block font-normal">
                          End Time
                        </label>
                        <input
                          type="time"
                          value={range.end}
                          onChange={(e) => updateTimeRange(index, "end", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#134e97]/20 focus:border-[#134e97] outline-none text-xs font-body text-slate-800 font-normal"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center sm:justify-end sm:pt-4">
                      {dailyTimeRanges.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTimeRange(index)}
                          className="w-9 h-9 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Mode Shift Hours */}
          {availabilityMode === "custom" && (
            <div className="mb-5 space-y-4">
              <label className="block text-xs font-body uppercase tracking-wider text-slate-500 mb-1 font-normal">
                Custom Working Hours (per day)
              </label>
              {weekdays.map((day) => {
                const ranges = customDailySchedule[day.value] || [];
                return (
                  <div key={day.value} className="border border-slate-100 rounded-2xl p-4 bg-slate-50/20 space-y-3 font-body font-normal">
                    <div className="flex items-center justify-between font-body font-normal">
                      <span className="text-xs font-body text-slate-600 font-normal">{day.label} Schedule</span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="text-xxs rounded-full px-3 border-slate-200 text-[#134e97] hover:bg-slate-50 cursor-pointer font-body font-normal"
                        onClick={() => addCustomTimeRange(day.value)}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add Shift
                      </Button>
                    </div>

                    {ranges.length === 0 && (
                      <p className="text-xxs text-slate-400 italic bg-white p-3 border border-dashed border-slate-150 rounded-xl font-body font-normal">No shifts set (day off)</p>
                    )}

                    <div className="space-y-2.5 font-body font-normal">
                      {ranges.map((range, idx) => (
                        <div
                          key={idx}
                          className="bg-gradient-to-br from-white via-white to-slate-50 p-4 rounded-xl border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center gap-3 font-body font-normal"
                        >
                          <div className="flex-1 grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-xs font-body uppercase tracking-wide text-slate-400 mb-1 block font-normal">
                                Start Time
                              </label>
                              <input
                                type="time"
                                value={range.start}
                                onChange={(e) => updateCustomTimeRange(day.value, idx, "start", e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#134e97]/20 focus:border-[#134e97] outline-none text-xs font-body text-slate-800 font-normal"
                                required
                              />
                            </div>
                            <div>
                              <label className="text-xs font-body uppercase tracking-wide text-slate-400 mb-1 block font-normal">
                                End Time
                              </label>
                              <input
                                type="time"
                                value={range.end}
                                onChange={(e) => updateCustomTimeRange(day.value, idx, "end", e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#134e97]/20 focus:border-[#134e97] outline-none text-xs font-body text-slate-800 font-normal"
                                required
                              />
                            </div>
                          </div>
                          <div className="flex items-center sm:justify-end sm:pt-4">
                            <button
                              type="button"
                              onClick={() => removeCustomTimeRange(day.value, idx)}
                              className="w-9 h-9 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Availability Period */}
          <div className="mb-5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <label className="block text-xs font-body uppercase tracking-wider text-slate-500 mb-2.5 font-normal">
              Availability Period
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-body uppercase tracking-wide text-slate-400 mb-1 block font-normal font-normal">Start Date</label>
                <input
                  type="date"
                  value={availabilityRange.startDate}
                  onChange={(e) => setAvailabilityRange(prev => ({ ...prev, startDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#134e97]/20 focus:border-[#134e97] outline-none text-xs font-body text-slate-800 font-normal"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-body uppercase tracking-wide text-slate-400 mb-1 block font-normal font-normal font-normal">End Date (Optional)</label>
                <input
                  type="date"
                  value={availabilityRange.endDate}
                  onChange={(e) => setAvailabilityRange(prev => ({ ...prev, endDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#134e97]/20 focus:border-[#134e97] outline-none text-xs font-body text-slate-800 font-normal"
                />
              </div>
            </div>
          </div>

          {/* Working Days - Always visible */}
          <div className="mb-5 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <label className="block text-xs font-body uppercase tracking-wider text-slate-500 mb-2.5 font-normal">
              Working Days {availabilityMode === "custom" && <span className="text-xxs text-slate-400 capitalize font-body font-normal">(Auto-synced)</span>}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {weekdays.map((day) => {
                const isExcluded = availabilityRange.excludedWeekdays.includes(day.value);
                const isDisabled = availabilityMode === "custom";

                return (
                  <button
                    key={day.value}
                    type="button"
                    onClick={() => !isDisabled && toggleWeekday(day.value)}
                    disabled={isDisabled}
                    className={`py-2.5 px-2 rounded-xl text-xs font-body transition-all shadow-xs font-normal ${isExcluded
                      ? "bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-red-500/10"
                      : "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-emerald-500/10"
                      } ${isDisabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer hover:scale-103"}`}
                  >
                    {day.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 font-body mt-2.5 font-normal">
              Green = Working • Red = Day Off
            </p>
          </div>

          </div>

          {/* Actions */}
          <div className="flex-shrink-0 px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-slate-100 bg-white flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="w-full sm:w-1/2 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-full font-body text-xs py-3 cursor-pointer transition-all duration-300 hover:scale-102 font-normal"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-full sm:w-1/2 bg-gradient-to-r from-[#134e97] to-[#013473] hover:from-[#0b5c9b] hover:to-[#134e97] text-white rounded-full font-body text-xs py-3 shadow-md shadow-[#134e97]/25 cursor-pointer transition-all duration-300 hover:scale-102 flex items-center justify-center font-normal"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Availability
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
      </div>
    </div>,
    document.body
  );
};

export default AvailabilityModal;