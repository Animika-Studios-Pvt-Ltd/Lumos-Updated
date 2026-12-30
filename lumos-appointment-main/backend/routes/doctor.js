const express = require('express');
const router = express.Router();
const Doctor = require('../modal/Doctor');
const Appointment = require('../modal/Appointment');
const BlockedSlot = require('../modal/BlockedSlot'); // Add your blocked slot model path
const { body } = require('express-validator');
const { validate } = require('../middleware/validate');
const jwt = require('jsonwebtoken');
const calendarSyncService = require('../services/calendarSyncService'); // Adjust path
const cloudinary = require('../config/cloudinaryConfig');
const multer = require('multer');
const fs = require('fs');
const moment = require('moment-timezone');
const Patient = require('../modal/Patient');
const notificationService = require('../services/notificationService'); // NEW
const { validateAppointmentAvailability } = require('../utils/availabilityChecker');
const { Readable } = require('stream');

// ========== FILE UPLOAD SETUP WITH CLOUDINARY V2 ==========
// Helper function to upload buffer to Cloudinary
const uploadToCloudinary = (buffer, folder, filename) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        public_id: filename,
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        transformation: [{ width: 500, height: 500, crop: 'fill', gravity: 'face' }]
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    
    const readableStream = Readable.from(buffer);
    readableStream.pipe(uploadStream);
  });
};

// Multer memory storage configuration
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('Only image files (JPG, PNG, WEBP) are allowed'), false);
  }
  cb(null, true);
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter
});

// Middleware to handle Cloudinary upload after multer processes the file
const uploadDoctorImage = async (req, res, next) => {
  if (!req.file) return next();
  
  try {
    const doctorId = req.body.doctorId || req.user?.id || Date.now();
    const filename = `doctor_${doctorId}_${Date.now()}`;
    const result = await uploadToCloudinary(req.file.buffer, 'healthapp/doctors/avatars', filename);
    req.cloudinaryResult = result;
    next();
  } catch (error) {
    next(error);
  }
};

// ✅ UPDATED PROFILE IMAGE UPLOAD ROUTE
router.post('/profile-image', upload.single('image'), uploadDoctorImage, async (req, res) => {
  try {
    if (!req.cloudinaryResult) {
      return res.status(400).json({ status: 'error', message: 'No image file provided' });
    }

    if (!req.body.doctorId) {
      return res.status(400).json({ status: 'error', message: 'No doctorId provided' });
    }

    console.log('✅ Cloudinary upload result:', req.cloudinaryResult.secure_url);

    // ✅ Update doctor with Cloudinary URL
    const doctor = await Doctor.findByIdAndUpdate(
      req.body.doctorId,
      { profileImage: req.cloudinaryResult.secure_url },
      { new: true }
    );

    if (!doctor) {
      return res.status(404).json({ status: 'error', message: 'Doctor not found' });
    }

    res.json({
      status: 'success',
      imageUrl: req.cloudinaryResult.secure_url,
      doctor,
    });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({
      status: 'error',
      message: 'Upload failed',
      error: err.message,
    });
  }
});

// ========== MIDDLEWARE ==========
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log('✅ Token verified for user:', decoded.email);
    next();
  } catch (error) {
    console.error('❌ Token verification failed:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
};

const requireDoctor = (req, res, next) => {
  if (req.user.type !== 'doctor') {
    return res.status(403).json({
      success: false,
      message: 'Doctor access required'
    });
  }
  next();
};

const checkDoctorStatus = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.user.id);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor account not found'
      });
    }
    if (!doctor.isActive || doctor.status === 'suspended') {
      return res.status(403).json({
        success: false,
        message: 'Account suspended. Please contact administration.',
        suspensionReason: doctor.suspensionReason,
        suspendedAt: doctor.suspendedAt
      });
    }
    if (doctor.status === 'inactive') {
      return res.status(403).json({
        success: false,
        message: 'Account is inactive. Please contact administration.'
      });
    }
    req.doctor = doctor;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to verify account status',
      errors: [error.message]
    });
  }
};

// ========== DASHBOARD ==========
router.get(
  '/dashboard',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const doctorId = req.user.id;
      console.log('📊 Building dashboard for doctor:', doctorId);

      const doctor = await Doctor.findById(doctorId)
        .select('-password')
        .lean();

      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found',
        });
      }

      const toIso = (dateStr, timeStr = '00:00') =>
        new Date(`${dateStr}T${timeStr}:00.000Z`).toISOString();

      const addEnd = (startIso, minutes) => {
        const d = new Date(startIso);
        d.setMinutes(d.getMinutes() + (minutes || doctor.appointmentDuration || 30));
        return d.toISOString();
      };

      const mapAppointment = (a) => {
        const startIso =
          a.slotStartIso || (a.date ? toIso(a.date, a.timeSlot?.start) : null);
        const endIso =
          a.slotEndIso ||
          (startIso ? addEnd(startIso, a.slotDurationMinutes || doctor.appointmentDuration) : null);

        return {
          ...a,
          _id: a._id,
          slotStartIso: startIso,
          slotEndIso: endIso,
        };
      };

      const startOfTodayIst = moment.tz('Asia/Kolkata').startOf('day').toDate();
      const endOfTodayIst = moment.tz('Asia/Kolkata').endOf('day').toDate();

      const isTodayInIst = (a) => {
        const start = a.slotStartIso
          ? new Date(a.slotStartIso)
          : a.date
          ? new Date(a.date)
          : null;
        if (!start || Number.isNaN(start.getTime())) return false;
        return start >= startOfTodayIst && start <= endOfTodayIst;
      };

      const all = await Appointment.find({ doctorId })
        .populate('patientId', 'name email phone profileImage age')
        .populate('doctorId')
        .lean();

      console.log('📋 Found total appointments:', all.length);

      const now = new Date();

      const todayAppointments = all
        .filter(isTodayInIst)
        .map(mapAppointment)
        .sort((a, b) => new Date(a.slotStartIso) - new Date(b.slotStartIso));

      console.log('📅 Today appointments:', todayAppointments.length);

      const upcomingAppointments = all
        .map(mapAppointment)
        .filter((a) => {
          const start = a.slotStartIso ? new Date(a.slotStartIso) : null;
          return start && start > now;
        })
        .sort((a, b) => new Date(a.slotStartIso) - new Date(b.slotStartIso));


      console.log('🔜 Upcoming appointments:', upcomingAppointments.length);

      const totalCompleted = all.filter((a) => a.status === 'Completed').length;
      const totalPatients = new Set(
        all.map((a) => String(a.patientId?._id || a.patientId)).filter(Boolean)
      ).size;

      console.log('📊 Stats calculated:', {
        totalPatients,
        todayCount: todayAppointments.length,
        totalCompleted
      });

      return res.json({
        success: true,
        data: {
          user: doctor,
          stats: {
            totalPatients,
            todayAppointments: todayAppointments.length,
            totalRevenue: null,
            totalCompleted,
            averageRating: null,
          },
          todayAppointments,
          upcomingAppointments,
        },
        message: 'Dashboard fetched successfully',
      });
    } catch (error) {
      console.error('❌ Error building dashboard:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to load dashboard',
        error: error.message,
      });
    }
  }
);

// ========== PROFILE ROUTES ==========
router.get('/profile',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const doctor = await Doctor.findById(req.user.id)
        .select('-password')
        .lean();

      if (!doctor) {
        return res.status(404).json({
          status: 'error',
          message: 'Doctor not found'
        });
      }

      // ✅ IMPORTANT: Explicitly include availability fields
      const responseData = {
        ...doctor,
        availabilityMode: doctor.availabilityMode || 'default',
        dailyTimeRanges: doctor.dailyTimeRanges || [],
        availabilityRange: doctor.availabilityRange || {
          startDate: null,
          endDate: null,
          excludedWeekdays: []
        },
        appointmentDuration: doctor.appointmentDuration || 30
      };

      console.log('✅ Doctor profile fetched:', doctor._id);
      console.log('📤 Sending availabilityMode:', responseData.availabilityMode);

      res.json({
        status: 'success',
        data: responseData,
        message: 'Profile fetched successfully'
      });
    } catch (error) {
      console.error('❌ Error fetching doctor profile:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch profile',
        errors: [error.message]
      });
    }
  }
);

router.put(
  '/profile',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const updateData = { ...req.body };

      // Strip protected fields
      delete updateData.googleId;
      delete updateData.password;
      delete updateData.email;
      delete updateData.isActive;
      delete updateData.status;
      delete updateData.isVerified;
      delete updateData.googleCalendar;
      delete updateData.createdAt;
      delete updateData.suspensionReason;
      delete updateData.suspendedAt;

      // File uploads use POST /profile-image; keep profileImage from JSON body only

      const doctor = await Doctor.findByIdAndUpdate(
        req.user.id,
        updateData,
        { new: true, runValidators: true }
      ).select('-password');

      if (!doctor) {
        return res.status(404).json({ status: 'error', message: 'Doctor not found' });
      }

      console.log('Doctor profile updated:', doctor._id);
      res.json({
        status: 'success',
        data: doctor,
        message: 'Profile updated successfully',
      });
    } catch (error) {
      console.error('Error updating doctor profile:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update profile',
        errors: [error.message],
      });
    }
  }
);

// ========== APPOINTMENTS ==========
router.get('/appointments',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const { status, date, page = 1, limit = 20 } = req.query;
      const skip = (page - 1) * limit;

      let query = { doctorId: req.user.id };

      if (status) {
        query.status = status;
      }

      if (date) {
        query.date = date;
      }

      const appointments = await Appointment.find(query)
        .populate('patientId', 'name email phone profileImage')
        .sort({ date: -1, timeSlot: -1 })
        .limit(parseInt(limit))
        .skip(skip);

      const total = await Appointment.countDocuments(query);

      res.json({
        status: 'success',
        data: {
          appointments,
          pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / limit),
          },
        },
        message: 'Appointments fetched successfully'
      });
    } catch (error) {
      console.error('Error fetching appointments:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch appointments',
        errors: [error.message]
      });
    }
  }
);

router.get('/appointments/:appointmentId',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const { appointmentId } = req.params;

      const appointment = await Appointment.findOne({
        _id: appointmentId,
        doctorId: req.user.id
      }).populate('patientId', 'name email phone profileImage age gender medicalHistory');

      if (!appointment) {
        return res.status(404).json({
          status: 'error',
          message: 'Appointment not found'
        });
      }

      res.json({
        status: 'success',
        data: appointment,
        message: 'Appointment details fetched'
      });
    } catch (error) {
      console.error('Error fetching appointment:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch appointment',
        errors: [error.message]
      });
    }
  }
);

router.patch('/appointments/:appointmentId/status',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const { appointmentId } = req.params;
      const { status, notes } = req.body;

      const validStatuses = ['Scheduled', 'Completed', 'Cancelled', 'Missed', 'No Show'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid status'
        });
      }

      const appointment = await Appointment.findOneAndUpdate(
        { _id: appointmentId, doctorId: req.user.id },
        { status, notes: notes || '' },
        { new: true }
      );

      if (!appointment) {
        return res.status(404).json({
          status: 'error',
          message: 'Appointment not found'
        });
      }

      console.log('✅ Appointment status updated:', appointmentId);

      res.json({
        status: 'success',
        data: appointment,
        message: 'Appointment status updated'
      });
    } catch (error) {
      console.error('Error updating appointment:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update appointment',
        errors: [error.message]
      });
    }
  }
);

router.post('/appointments/:appointmentId/prescription',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  [
    body('diagnosis').notEmpty().withMessage('Diagnosis is required'),
    body('medications').isArray().withMessage('Medications must be an array'),
  ],
  validate,
  async (req, res) => {
    try {
      const { appointmentId } = req.params;
      const { diagnosis, medications, notes } = req.body;

      const appointment = await Appointment.findOne({
        _id: appointmentId,
        doctorId: req.user.id
      });

      if (!appointment) {
        return res.status(404).json({
          status: 'error',
          message: 'Appointment not found'
        });
      }

      appointment.prescription = {
        diagnosis,
        medications,
        notes: notes || '',
        prescribedAt: new Date(),
      };

      await appointment.save();

      console.log('✅ Prescription added to appointment:', appointmentId);

      res.json({
        status: 'success',
        data: appointment,
        message: 'Prescription added successfully'
      });
    } catch (error) {
      console.error('Error adding prescription:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to add prescription',
        errors: [error.message]
      });
    }
  }
);

// ========== AVAILABILITY ==========
const runInBackground = (fn) => {
  try {
    setImmediate(() => {
      fn().catch((err) => {
        console.error('[availability] background task error:', err?.message || err);
      });
    });
  } catch (e) {
    console.error('[availability] failed to schedule background task:', e?.message || e);
  }
};

router.put(
  '/availability',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const doctorId = req.user.id;
      const {
        availabilityMode, // 'default' | 'custom'
        dailyTimeRanges,
        availabilityRange,
        excludedWeekdays,
        appointmentDuration,
        customDailySchedule,
      } = req.body;

      if (!['default', 'custom'].includes(availabilityMode)) {
        return res.status(400).json({
          status: 'error',
          message: "availabilityMode must be 'default' or 'custom'",
        });
      }

      if (
        appointmentDuration &&
        ![15, 30, 45, 60].includes(Number(appointmentDuration))
      ) {
        return res.status(400).json({
          status: 'error',
          message: 'appointmentDuration must be one of 15, 30, 45, 60',
        });
      }

      // --- Normalize incoming ranges (same logic as before) ---
      let normalizedRanges = [];
      let customScheduleToSave = undefined;

      const incomingAvailRange = availabilityRange || {};
      const incomingExcluded = Array.isArray(incomingAvailRange.excludedWeekdays)
        ? incomingAvailRange.excludedWeekdays.map((v) => Number(v))
        : (Array.isArray(excludedWeekdays) ? excludedWeekdays.map(Number) : []);

      if (availabilityMode === "default") {
        normalizedRanges = Array.isArray(dailyTimeRanges)
          ? dailyTimeRanges
            .filter((r) => r && r.start && r.end)
            .map((r) => ({ start: r.start, end: r.end }))
          : [];

        const baseRanges = normalizedRanges.length > 0 ? normalizedRanges : [{ start: "10:00", end: "17:00" }];

        customScheduleToSave = {};
        for (let day = 0; day <= 6; day++) {
          if (incomingExcluded.includes(day)) {
            customScheduleToSave[day] = [];
          } else {
            customScheduleToSave[day] = baseRanges.map((r) => ({ ...r }));
          }
        }
      } else if (availabilityMode === "custom") {
        if (Array.isArray(dailyTimeRanges) && dailyTimeRanges.length > 0) {
          normalizedRanges = dailyTimeRanges
            .filter(
              (r) =>
                r &&
                typeof r.day === "number" &&
                r.day >= 0 &&
                r.day <= 6 &&
                r.start &&
                r.end
            )
            .map((r) => ({
              day: Number(r.day),
              start: r.start,
              end: r.end,
            }));

          customScheduleToSave = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
          for (const r of normalizedRanges) {
            if (!customScheduleToSave[r.day]) customScheduleToSave[r.day] = [];
            customScheduleToSave[r.day].push({ start: r.start, end: r.end });
          }
        } else if (customDailySchedule && typeof customDailySchedule === "object") {
          normalizedRanges = [];
          customScheduleToSave = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
          for (const [dayKey, ranges] of Object.entries(customDailySchedule)) {
            const dayIndex = Number(dayKey);
            if (!Array.isArray(ranges)) continue;
            for (const r of ranges) {
              if (!r || !r.start || !r.end) continue;
              normalizedRanges.push({ day: dayIndex, start: r.start, end: r.end });
              if (!customScheduleToSave[dayIndex]) customScheduleToSave[dayIndex] = [];
              customScheduleToSave[dayIndex].push({ start: r.start, end: r.end });
            }
          }
        }
      }

      // Basic validation
      for (const r of normalizedRanges) {
        if (!r.start || !r.end) {
          return res.status(400).json({
            status: 'error',
            message: 'Each time range must have start and end',
          });
        }
      }

      // === Persist doctor availability (fast) ===
      const updatedDoctor = await Doctor.findByIdAndUpdate(
        doctorId,
        {
          availabilityMode,
          dailyTimeRanges: normalizedRanges,
          customDailySchedule: availabilityMode === "custom" ? customScheduleToSave : undefined,
          availabilityRange: {
            startDate: incomingAvailRange.startDate || null,
            endDate: incomingAvailRange.endDate || null,
            excludedWeekdays: incomingExcluded,
          },
          excludedWeekdays: incomingExcluded,
          appointmentDuration,
        },
        { new: true, runValidators: true }
      ).select('-password').lean();

      if (!updatedDoctor) {
        return res.status(404).json({
          status: 'error',
          message: 'Doctor not found',
        });
      }

      // Quick lightweight preview: count upcoming appointments (cheap)
      const now = new Date();
      const upcomingCount = await Appointment.countDocuments({
        doctorId: updatedDoctor._id,
        status: { $in: ['Scheduled', 'In Progress', 'Rescheduled', 'Reassigned'] },
        slotEndIso: { $gt: now },
      });

      // === FAST RESPONSE — immediate ===
      res.json({
        status: 'success',
        data: {
          doctor: updatedDoctor,
          preview: { upcomingAppointments: upcomingCount }
        },
        message: 'Availability saved — auto-reschedule is processing in background'
      });

      // === BACKGROUND: heavy lifting (auto-reschedule, google sync, notifications) ===
      runInBackground(async () => {
        try {
          const AUTO_RESCHEDULE_SEARCH_DAYS = 7;

          // load upcoming appointments (detailed list for processing)
          const upcomingAppointments = await Appointment.find({
            doctorId: updatedDoctor._id,
            status: { $in: ['Scheduled', 'In Progress', 'Rescheduled', 'Reassigned'] },
            slotEndIso: { $gt: new Date() },
          }).populate('patientId');

          const results = { attempted: upcomingAppointments.length, rescheduled: [], failed: [] };

          for (const appt of upcomingAppointments) {
            try {
              // check if appointment still fits updated availability
              const stillValid = isSlotWithinAvailability(
                updatedDoctor,
                new Date(appt.slotStartIso),
                new Date(appt.slotEndIso)
              );
              if (stillValid) continue;

              // find candidate slot
              const searchFrom = new Date(appt.slotEndIso || new Date());
              const duration = Number(updatedDoctor.appointmentDuration || 30);
              const candidate = await findNextAvailableSlot(updatedDoctor, duration, searchFrom, AUTO_RESCHEDULE_SEARCH_DAYS);

              if (!candidate) {
                results.failed.push({ appointmentId: appt._id, reason: 'No slot found within search window' });
                continue;
              }

              const histEntry = {
                by: req.user.id || null,
                byType: req.user.type || 'system',
                at: new Date(),
                from: { start: appt.slotStartIso, end: appt.slotEndIso },
                to: { start: candidate.start, end: candidate.end },
                note: 'Auto-rescheduled due to availability update',
              };

              appt.date = new Date(candidate.start.getFullYear(), candidate.start.getMonth(), candidate.start.getDate());
              appt.slotStartIso = candidate.start;
              appt.slotEndIso = candidate.end;
              appt.status = 'Rescheduled';
              appt.rescheduleHistory = Array.isArray(appt.rescheduleHistory) ? appt.rescheduleHistory : [];
              appt.rescheduleHistory.push(histEntry);
              appt.rescheduleCount = Number(appt.rescheduleCount || 0) + 1;
              appt.updatedAt = new Date();
              await appt.save();

              // sync appointment (best-effort)
              try {
                const isConnected = !!(updatedDoctor.googleCalendar?.isConnected || updatedDoctor.microsoftCalendar?.isConnected);
                if (isConnected) {
                  const syncRes = await syncAppointmentToCalendar(updatedDoctor, appt);
                  const calendarField = syncRes.provider === 'microsoft' ? 'microsoftCalendar' : 'googleCalendar';
                  appt[calendarField] = { ...(appt[calendarField] || {}), synced: !!syncRes.success, syncError: syncRes.error };
                  if (syncRes && syncRes.success) {
                    appt[calendarField].eventId = syncRes.eventId || appt[calendarField].eventId;
                    appt[calendarField].eventLink = syncRes.eventLink || appt[calendarField].eventLink;
                    appt[calendarField].meetLink = syncRes.meetLink || appt[calendarField].meetLink || null;
                    appt[calendarField].lastSyncedAt = new Date();
                    appt[calendarField].syncError = undefined;
                  }
                  await appt.save();
                }
              } catch (calErr) {
                console.error('Availability change: Calendar sync error for appointment', appt._id, calErr);
                appt.googleCalendar = { ...(appt.googleCalendar || {}), synced: false, syncError: calErr?.message || String(calErr) };
                await appt.save();
              }

              // notify patient (best-effort)
              try {
                const patient = appt.patientId && appt.patientId._id ? appt.patientId : await Patient.findById(appt.patientId);
                await notificationService.sendAppointmentRescheduledEmail({
                  appointment: appt,
                  doctor: updatedDoctor,
                  patient,
                  requestedByRole: 'system',
                  auto: true,
                });
              } catch (emailErr) {
                console.error('Availability change: failed to notify patient for appt', appt._id, emailErr);
              }

              results.rescheduled.push({ appointmentId: appt._id, newStart: candidate.start, newEnd: candidate.end });
            } catch (innerErr) {
              console.error('Availability change: reschedule inner error for appt', appt._id, innerErr);
              results.failed.push({ appointmentId: appt._id, reason: innerErr?.message || 'Unexpected' });
            }
          } // end for appts

          console.log('[availability] background finished for doctor=', updatedDoctor._id, results);

          // OPTIONAL: persist results to a BatchStatus model so UI can poll; not included by default.
        } catch (bgErr) {
          console.error('[availability] background worker error:', bgErr);
        }
      });

      // end main try
      return;
    } catch (error) {
      console.error('❌ Error updating availability:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to update availability',
        errors: [error.message || String(error)],
      });
    }
  }
);

// ========== STATISTICS ==========
router.get('/stats',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const startOfTodayIst = moment.tz('Asia/Kolkata').startOf('day').toDate();
      const endOfTodayIst = moment.tz('Asia/Kolkata').endOf('day').toDate();

      const [
        totalAppointments,
        todayAppointments,
        completedAppointments,
        cancelledAppointments,
        upcomingAppointments,
      ] = await Promise.all([
        Appointment.countDocuments({ doctorId: req.user.id }),
        Appointment.countDocuments({
          doctorId: req.user.id,
          slotStartIso: { $gte: startOfTodayIst, $lte: endOfTodayIst },
        }),
        Appointment.countDocuments({ doctorId: req.user.id, status: 'Completed' }),
        Appointment.countDocuments({ doctorId: req.user.id, status: 'Cancelled' }),
        Appointment.countDocuments({
          doctorId: req.user.id,
          status: 'Scheduled',
          slotStartIso: { $gt: endOfTodayIst },
        }),
      ]);

      res.json({
        status: 'success',
        data: {
          totalAppointments,
          todayAppointments,
          completedAppointments,
          cancelledAppointments,
          upcomingAppointments,
        },
        message: 'Statistics fetched successfully'
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch statistics',
        errors: [error.message]
      });
    }
  }
);

// ========= BLOCK DATES AND SLOT LOCKING ==========

router.post('/block-dates',
  authenticate,
  requireDoctor,
  checkDoctorStatus,
  async (req, res) => {
    try {
      const { doctor } = req;
      const { startDate, endDate, reason } = req.body;

      if (!startDate || !endDate || !reason) {
        return res.status(400).json({
          status: 'error',
          message: 'startDate, endDate and reason are required.'
        });
      }

      const blockedSlot = new BlockedSlot({
        doctorId: doctor._id,
        startDate,
        endDate,
        reason
      });

      await blockedSlot.save();

      // TODO: Add your business logic here to lock all slots between these dates per your system

      const calendarConnected = !!(doctor.googleCalendar?.isConnected || doctor.microsoftCalendar?.isConnected);
      if (calendarConnected) {
        try {
          await calendarSyncService.createBlockedSlotEvent(
            doctor,
            blockedSlot
          );
        } catch (err) {
          console.error('Error creating Calendar blocked event:', err.message);
        }
      }

      res.json({
        status: 'success',
        message: 'Dates blocked successfully and slots locked.',
        data: blockedSlot
      });
    } catch (error) {
      console.error('Error blocking dates:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to block dates.',
        errors: [error.message]
      });
    }
  }
);

// ---------- Timezone + overlap helpers (same as blockedSlots) ----------
const IST_OFFSET_MINUTES = 5 * 60 + 30; // +05:30
const IST_OFFSET_MS = IST_OFFSET_MINUTES * 60 * 1000;

const overlaps = (aStart, aEnd, bStart, bEnd) => {
  const s1 = new Date(aStart),
    e1 = new Date(aEnd),
    s2 = new Date(bStart),
    e2 = new Date(bEnd);
  return s1 < e2 && s2 < e1;
};

// Convert a UTC instant -> IST "wall clock" parts
function toIstParts(dateUtc) {
  const ist = new Date(dateUtc.getTime() + IST_OFFSET_MS);
  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth() + 1, // 1-12
    day: ist.getUTCDate(),
    hour: ist.getUTCHours(),
    minute: ist.getUTCMinutes(),
    second: ist.getUTCSeconds(),
    ms: ist.getUTCMilliseconds(),
  };
}

// Build a Date that represents a local IST time (YYYY-MM-DD HH:mm)
// as a specific UTC instant.
function makeIstInstant(
  year,
  month, // 1–12
  day,
  hour = 0,
  minute = 0,
  second = 0,
  ms = 0
) {
  const utcMs = Date.UTC(year, month - 1, day, hour, minute, second, ms);
  // local IST = UTC + 5:30 => UTC instant = local - 5:30
  return new Date(utcMs - IST_OFFSET_MS);
}


function isSlotWithinAvailability(doctorDoc, slotStart, slotEnd) {
  if (!doctorDoc || !slotStart || !slotEnd) return false;

  const start = slotStart instanceof Date ? new Date(slotStart) : new Date(slotStart);
  const end = slotEnd instanceof Date ? new Date(slotEnd) : new Date(slotEnd);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return false;

  const dailyRangesRaw = Array.isArray(doctorDoc.dailyTimeRanges)
    ? doctorDoc.dailyTimeRanges
    : [];
  if (!dailyRangesRaw.length) return false;

  const availabilityRange = doctorDoc.availabilityRange || {};
  const availabilityMode = doctorDoc.availabilityMode || "default";

  // Excluded working days from both availabilityRange and legacy field
  let excludedWeekdays = [];
  if (Array.isArray(availabilityRange.excludedWeekdays)) {
    excludedWeekdays = excludedWeekdays.concat(
      availabilityRange.excludedWeekdays.map((v) => Number(v))
    );
  }
  if (Array.isArray(doctorDoc.excludedWeekdays)) {
    excludedWeekdays = excludedWeekdays.concat(
      doctorDoc.excludedWeekdays.map((v) => Number(v))
    );
  }
  excludedWeekdays = [...new Set(excludedWeekdays)]; // unique

  const dayCode = (y, m, d) => y * 10000 + m * 100 + d;

  // Compute availability date window (IST)
  let availStartCode = null;
  if (availabilityRange.startDate) {
    if (availabilityRange.startDate instanceof Date && !isNaN(availabilityRange.startDate)) {
      const ist = toIstParts(availabilityRange.startDate);
      availStartCode = dayCode(ist.year, ist.month, ist.day);
    } else if (typeof availabilityRange.startDate === "string") {
      const [sy, sm, sd] = availabilityRange.startDate.split("-").map((n) => parseInt(n, 10));
      if (!Number.isNaN(sy) && !Number.isNaN(sm) && !Number.isNaN(sd)) {
        availStartCode = dayCode(sy, sm, sd);
      }
    }
  }

  let availEndCode = null;
  if (availabilityRange.endDate) {
    if (availabilityRange.endDate instanceof Date && !isNaN(availabilityRange.endDate)) {
      const ist = toIstParts(availabilityRange.endDate);
      availEndCode = dayCode(ist.year, ist.month, ist.day);
    } else if (typeof availabilityRange.endDate === "string") {
      const [ey, em, ed] = availabilityRange.endDate.split("-").map((n) => parseInt(n, 10));
      if (!Number.isNaN(ey) && !Number.isNaN(em) && !Number.isNaN(ed)) {
        availEndCode = dayCode(ey, em, ed);
      }
    }
  }

  // Convert slotStart to IST calendar day
  const ist = new Date(start.getTime() + IST_OFFSET_MS);
  const y = ist.getUTCFullYear();
  const m = ist.getUTCMonth() + 1;
  const d = ist.getUTCDate();
  const weekday = ist.getUTCDay(); // 0–6

  const code = dayCode(y, m, d);

  // Outside doctor availability date window
  if (availStartCode !== null && code < availStartCode) return false;
  if (availEndCode !== null && code > availEndCode) return false;

  // Day is off
  if (excludedWeekdays.includes(weekday)) return false;

  // Pick time ranges that apply to THIS weekday
  let applicableRanges;
  if (availabilityMode === "custom") {
    applicableRanges = dailyRangesRaw.filter((r) => r && r.day === weekday);
  } else {
    applicableRanges = dailyRangesRaw.filter(
      (r) => r && (r.day === undefined || r.day === null)
    );
  }

  if (!applicableRanges.length) return false;

  // Check if appointment is fully inside any working range
  for (const range of applicableRanges) {
    if (!range || !range.start || !range.end) continue;

    const [sh, sm] = String(range.start).split(":").map((n) => parseInt(n, 10));
    const [eh, em] = String(range.end).split(":").map((n) => parseInt(n, 10));
    if (
      Number.isNaN(sh) ||
      Number.isNaN(sm) ||
      Number.isNaN(eh) ||
      Number.isNaN(em)
    )
      continue;

    const rangeStart = makeIstInstant(y, m, d, sh ?? 0, sm ?? 0, 0, 0);
    const rangeEnd = makeIstInstant(y, m, d, eh ?? 0, em ?? 0, 0, 0);
    if (rangeEnd <= rangeStart) continue;

    // ✅ current slot is valid if fully inside a working range
    if (start >= rangeStart && end <= rangeEnd) {
      return true;
    }
  }

  return false;
}

// ---------- Timezone helpers above this function stay the same ----------

async function findNextAvailableSlot(doctorDoc, durationMinutes, from, maxDays = 7) {
  if (!doctorDoc) return null;

  // All time ranges configured on the doctor
  const dailyRangesRaw = Array.isArray(doctorDoc.dailyTimeRanges)
    ? doctorDoc.dailyTimeRanges
    : [];
  if (!dailyRangesRaw.length) return null;

  const availabilityRange = doctorDoc.availabilityRange || {};
  const availabilityMode = doctorDoc.availabilityMode || "default";

  // Excluded working days (0 = Sun ... 6 = Sat)
  const excludedWeekdays = Array.isArray(availabilityRange.excludedWeekdays)
    ? availabilityRange.excludedWeekdays.map((v) => Number(v))
    : [];

  const dayCode = (y, m, d) => y * 10000 + m * 100 + d;

  // Pre-compute availability start/end as numeric yyyymmdd codes (IST)
  let availStartCode = null;
  if (availabilityRange.startDate) {
    if (availabilityRange.startDate instanceof Date && !isNaN(availabilityRange.startDate)) {
      const ist = toIstParts(availabilityRange.startDate);
      availStartCode = dayCode(ist.year, ist.month, ist.day);
    } else if (typeof availabilityRange.startDate === "string") {
      const [sy, sm, sd] = availabilityRange.startDate.split("-").map((n) => parseInt(n, 10));
      if (!Number.isNaN(sy) && !Number.isNaN(sm) && !Number.isNaN(sd)) {
        availStartCode = dayCode(sy, sm, sd);
      }
    }
  }

  let availEndCode = null;
  if (availabilityRange.endDate) {
    if (availabilityRange.endDate instanceof Date && !isNaN(availabilityRange.endDate)) {
      const ist = toIstParts(availabilityRange.endDate);
      availEndCode = dayCode(ist.year, ist.month, ist.day);
    } else if (typeof availabilityRange.endDate === "string") {
      const [ey, em, ed] = availabilityRange.endDate.split("-").map((n) => parseInt(n, 10));
      if (!Number.isNaN(ey) && !Number.isNaN(em) && !Number.isNaN(ed)) {
        availEndCode = dayCode(ey, em, ed);
      }
    }
  }

  // 'from' is a UTC instant; we interpret it as IST wall-clock
  const startInstant = from instanceof Date ? new Date(from) : new Date(from);
  if (Number.isNaN(startInstant.getTime())) return null;

  const appointmentDuration = Number(
    durationMinutes || doctorDoc.appointmentDuration || 30
  );

  // For DB queries we can still use a simple +N days window in UTC
  const windowEnd = new Date(
    startInstant.getTime() + maxDays * 24 * 60 * 60 * 1000
  );

  const existingAppointments = await Appointment.find({
    doctorId: doctorDoc._id,
    status: { $in: ["Scheduled", "In Progress", "Rescheduled", "Reassigned"] },
    slotStartIso: { $lt: windowEnd },
    slotEndIso: { $gt: startInstant },
  }).select("slotStartIso slotEndIso");

  const blockedSlots = await BlockedSlot.find({
    doctorId: doctorDoc._id,
    startTime: { $lt: windowEnd },
    endTime: { $gt: startInstant },
  }).select("startTime endTime");

  const slotIsFree = (candStart, candEnd) => {
    for (const ap of existingAppointments) {
      if (overlaps(candStart, candEnd, ap.slotStartIso, ap.slotEndIso))
        return false;
    }
    for (const b of blockedSlots) {
      if (overlaps(candStart, candEnd, b.startTime, b.endTime)) return false;
    }
    return true;
  };

  const now = new Date();

  // Convert the starting instant into IST calendar day
  const startIst = new Date(startInstant.getTime() + IST_OFFSET_MS);

  for (let dayIndex = 0; dayIndex <= maxDays; dayIndex++) {
    // dayIst = IST wall-clock date for this iteration
    const dayIst = new Date(startIst);
    dayIst.setUTCDate(dayIst.getUTCDate() + dayIndex);

    const y = dayIst.getUTCFullYear();
    const m = dayIst.getUTCMonth() + 1;
    const d = dayIst.getUTCDate();
    const weekday = dayIst.getUTCDay(); // 0–6, aligned with excludedWeekdays

    const code = dayCode(y, m, d);

    // 🔴 Skip outside availability date range
    if (availStartCode !== null && code < availStartCode) continue;
    if (availEndCode !== null && code > availEndCode) continue;

    // 🔴 Skip blocked working days (Sun/Mon/etc checked here)
    if (excludedWeekdays.includes(weekday)) continue;

    // Pick the ranges that apply to THIS weekday
    let applicableRanges;
    if (availabilityMode === "custom") {
      // For custom mode, ranges should have .day = 0–6
      applicableRanges = dailyRangesRaw.filter(
        (r) => r && r.day === weekday
      );
    } else {
      // Default mode: ranges without a specific day
      applicableRanges = dailyRangesRaw.filter(
        (r) => r && (r.day === undefined || r.day === null)
      );
    }

    if (!applicableRanges.length) continue;

    for (const range of applicableRanges) {
      if (!range || !range.start || !range.end) continue;

      const [sh, sm] = String(range.start)
        .split(":")
        .map((n) => parseInt(n, 10));
      const [eh, em] = String(range.end)
        .split(":")
        .map((n) => parseInt(n, 10));
      if (
        Number.isNaN(sh) ||
        Number.isNaN(sm) ||
        Number.isNaN(eh) ||
        Number.isNaN(em)
      )
        continue;

      // Working range boundaries in IST (as UTC instants)
      const rangeStart = makeIstInstant(y, m, d, sh ?? 0, sm ?? 0, 0, 0);
      const rangeEnd = makeIstInstant(y, m, d, eh ?? 0, em ?? 0, 0, 0);
      if (rangeEnd <= rangeStart) continue;

      let cursor = new Date(rangeStart);

      // For day 0, don't search before the requested 'from' instant
      if (dayIndex === 0 && startInstant > cursor) {
        cursor = new Date(startInstant);
      }

      while (
        cursor.getTime() + appointmentDuration * 60000 <= rangeEnd.getTime()
      ) {
        const candStart = new Date(cursor);
        const candEnd = new Date(
          candStart.getTime() + appointmentDuration * 60000
        );

        // Skip slots that finish before "from"
        if (candEnd <= startInstant) {
          cursor = new Date(cursor.getTime() + appointmentDuration * 60000);
          continue;
        }

        // Skip past slots
        if (candStart < now) {
          cursor = new Date(cursor.getTime() + appointmentDuration * 60000);
          continue;
        }

        if (slotIsFree(candStart.toISOString(), candEnd.toISOString())) {
          return { start: candStart, end: candEnd };
        }

        cursor = new Date(cursor.getTime() + appointmentDuration * 60000);
      }
    }
  }

  return null;
}


// ---------- Best-effort sync helper (same as blockedSlots) ----------
async function syncAppointmentToCalendar(doctorDoc, appt) {
  try {
    const calendarConnected = !!(doctorDoc.googleCalendar?.isConnected || doctorDoc.microsoftCalendar?.isConnected);
    if (!calendarConnected) {
      return { success: false, error: 'Calendar not connected' };
    }

    const payload = {
      appointmentId: appt._id,
      slotStartIso: appt.slotStartIso,
      slotEndIso: appt.slotEndIso,
      status: appt.status,
      patientEmail: appt.patientId?.email,
      attendees: [
        ...(appt.patientId?.email
          ? [{ email: appt.patientId.email, displayName: appt.patientId.name }]
          : []),
      ],
    };

    const preference = doctorDoc?.preferredVideoProvider || 'google_meet';
    const isMicrosoft = preference === 'microsoft_teams' && doctorDoc?.microsoftCalendar?.isConnected;
    const calendarField = isMicrosoft ? 'microsoftCalendar' : 'googleCalendar';

    let result;

    if (appt[calendarField]?.eventId) {
      result = await calendarSyncService.updateAppointmentEvent(
        doctorDoc,
        appt[calendarField].eventId,
        payload
      );
    } else {
      result = await calendarSyncService.createAppointmentEvent(
        doctorDoc,
        appt.patientId,
        payload
      );
    }

    if (!result || !result.success) {
      return {
        success: false,
        error: result?.error || 'Failed to sync appointment',
      };
    }

    return {
      success: true,
      provider: isMicrosoft ? 'microsoft' : 'google',
      eventId: result.eventId,
      eventLink: result.eventLink,
      meetLink: result.meetLink || null,
    };
  } catch (err) {
    console.error('syncAppointmentToCalendar error:', err);
    return { success: false, error: err?.message || String(err) };
  }
}


module.exports = router;