// backend/routes/patient.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const path = require('path');
const fs = require('fs');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const cloudinary = require('../config/cloudinaryConfig');
const { Readable } = require('stream');
const Patient = require('../modal/Patient');
const Doctor = require('../modal/Doctor');
const { validate } = require('../middleware/validate');
const { computeAgeFromDob } = require('../utils/date');
const Appointment = require('../modal/Appointment');
const calendarSyncService = require('../services/calendarSyncService');
const notificationService = require('../services/notificationService');
const BlockedSlot = require('../modal/BlockedSlot');
const requireFields = require('../middleware/requireFields');

/* ===========================
   AUTH (same pattern as admin.js)
=========================== */
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ status: 'error', message: 'No token provided' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, email, type, role }
    next();
  } catch (error) {
    return res.status(401).json({ status: 'error', message: 'Invalid token' });
  }
};

const requirePatient = (req, res, next) => {
  const t = String(req.user?.type || req.user?.userType || '').toLowerCase();
  if (t !== 'patient') {
    return res.status(403).json({
      status: 'error',
      message: 'Patient access required',
      code: 'INSUFFICIENT_PERMISSIONS',
    });
  }
  next();
};

/**
 * Generate initials-based avatar URL
 */
function generateInitialsAvatar(name) {
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return 'https://ui-avatars.com/api/?name=U&background=f47526&color=fff&size=500';
  }
  const initials = name.trim().split(' ').filter(n => n.length > 0).map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=f47526&color=fff&size=500&bold=true`;
}

const { isGoogleOAuthProfileUrl } = require('../utils/avatar');

/** Always return a usable image URL for doctor cards/detail (no Gmail/Google OAuth photos). */
function resolveDoctorProfileImage(doctor) {
  const img = doctor?.profileImage;
  if (img && typeof img === 'string' && img.trim() && !isGoogleOAuthProfileUrl(img)) {
    const s = img.trim();
    if (s.includes('cloudinary.com') || s.includes('res.cloudinary.com')) return s;
    if (/^https?:\/\//i.test(s) || s.startsWith('//')) return s;
    if (s.startsWith('/')) return s;
    return `/${s}`;
  }
  return generateInitialsAvatar(doctor?.name || 'Doctor');
}

function doctorWithResolvedImage(doc) {
  const o = doc?.toObject ? doc.toObject() : { ...doc };
  o.profileImage = resolveDoctorProfileImage(o);
  return o;
}

/* ===========================
   FILE UPLOAD SETUP WITH CLOUDINARY V2
=========================== */
// Helper function to upload buffer to Cloudinary
const uploadToCloudinary = (buffer, folder, filename) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        public_id: filename,
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        // Lighter than face-detection crop — faster uploads while keeping reasonable size
        transformation: [
          { width: 512, height: 512, crop: 'limit', fetch_format: 'auto', quality: 'auto:good' },
        ],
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
const uploadPatientImage = async (req, res, next) => {
  if (!req.file) return next();
  
  try {
    const patientId = req.user?.id || Date.now();
    const filename = `patient_${patientId}_${Date.now()}`;
    const result = await uploadToCloudinary(req.file.buffer, 'healthapp/patients/avatars', filename);
    req.cloudinaryResult = result;
    next();
  } catch (error) {
    next(error);
  }
};

router.get('/me', authenticate, requirePatient, async (req, res) => {
  try {
    const me = await Patient.findById(req.user.id).select('-password -googleId');
    if (!me) return res.status(404).json({ status: 'error', message: 'Patient not found' });

    // ✅ ADD THIS: Ensure profileImage has a value
    if (!me.profileImage || me.profileImage === '') {
      me.profileImage = generateInitialsAvatar(me.name);
      await me.save();
    }

    res.json({ status: 'success', data: me, message: 'Profile fetched' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch profile', errors: [error.message] });
  }
});

router.put(
  '/profile',
  authenticate,
  requirePatient,
  requireFields(['name', 'phone']),
  [
    body('name').optional().isString().notEmpty(),
    body('phone').optional().isString(),
    body('dob').optional().isISO8601(),
    body('gender').optional().isIn(['male', 'female', 'other']),
    body('bloodGroup').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
    body('emergencyContact').optional(),
    body('medicalHistory').optional(),
  ],
  validate,
  async (req, res) => {
    try {
      const updates = { ...req.body };

      // Strip protected fields
      delete updates.email;
      delete updates.password;
      delete updates.googleId;
      delete updates.userType;
      delete updates.role;

      // Parse nested objects if they arrived as text (multipart)
      const parseMaybeJSON = (v) => {
        if (v == null) return v;
        if (typeof v !== 'string') return v;
        const s = v.trim();
        if (!s) return undefined;
        if ((s.startsWith('{') && s.endsWith('}')) || (s.startsWith('[') && s.endsWith(']'))) {
          try { return JSON.parse(s); } catch { return s; }
        }
        return v;
      };

      if (typeof updates.emergencyContact !== 'undefined') {
        updates.emergencyContact = parseMaybeJSON(updates.emergencyContact);
      }
      if (typeof updates.medicalHistory !== 'undefined') {
        updates.medicalHistory = parseMaybeJSON(updates.medicalHistory);
      }

      if (updates.dob) {
        updates.age = computeAgeFromDob(updates.dob);
      }

      // Profile image: use value from JSON body, or keep existing DB image.
      // File uploads use PUT /profile/avatar.
      const hasNewImage =
        typeof updates.profileImage === 'string' && updates.profileImage.trim() !== '';
      if (!hasNewImage) {
        const currentPatient = await Patient.findById(req.user.id).select('name profileImage');
        if (currentPatient?.profileImage) {
          delete updates.profileImage;
        } else {
          updates.profileImage = generateInitialsAvatar(
            updates.name || currentPatient?.name || 'Patient'
          );
        }
      }

      // mark verified on completion
      updates.isVerified = true;

      const doc = await Patient.findByIdAndUpdate(req.user.id, updates, {
        new: true,
        runValidators: true,
      }).select('-password -googleId');

      if (!doc) {
        return res.status(404).json({ status: 'error', message: 'Patient not found' });
      }

      res.json({ status: 'success', data: doc, message: 'Profile updated' });
    } catch (error) {
      res.status(500).json({ status: 'error', message: 'Update failed', errors: [error.message] });
    }
  }
);

router.put('/profile/avatar', authenticate, requirePatient, upload.single('profileImage'), uploadPatientImage, async (req, res) => {
  try {
    if (!req.cloudinaryResult) return res.status(400).json({ status: 'error', message: 'No image uploaded' });

    // Store Cloudinary URL
    const updated = await Patient.findByIdAndUpdate(
      req.user.id,
      { profileImage: req.cloudinaryResult.secure_url },
      { new: true }
    ).select('-password -googleId');

    if (!updated) return res.status(404).json({ status: 'error', message: 'Patient not found' });

    res.json({
      status: 'success',
      data: updated,
      message: 'Profile image updated',
      imageUrl: req.cloudinaryResult.secure_url
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Avatar update failed', errors: [error.message] });
  }
});

// -------- Public: List doctors (verified + active only) --------
router.get('/doctors', async (req, res) => {
  try {
    const {
      search = '',
      specialization = '',
      city = '',
      page = 1,
      limit = 12,
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const skip = (pageNum - 1) * limitNum;

    const query = {
      isVerified: true,
      isActive: true,
      status: 'active',
    };

    if (specialization) {
      query.specialization = specialization;
    }

    // text-ish search across name, specialization
    if (search && search.trim()) {
      query.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { leadership: { $regex: search.trim(), $options: 'i' } },
        { qualification: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const [doctors, total] = await Promise.all([
      Doctor.find(query)
        .select('-password -googleId -googleCalendar.accessToken -googleCalendar.refreshToken -googleCalendar.tokenExpiry -googleCalendar.expiryDate -googleCalendar.scope -googleCalendar.tokenType -googleCalendar.calendarId -googleCalendar.workCalendarId -suspensionReason -suspendedAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Doctor.countDocuments(query),
    ]);

    const doctorsResolved = doctors.map(doctorWithResolvedImage);

    return res.json({
      status: 'success',
      data: {
        doctors: doctorsResolved,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      },
      message: 'Doctors fetched',
    });
  } catch (error) {
    console.error('Patient list doctors error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch doctors',
      errors: [error.message],
    });
  }
});

// -------- Public: Single doctor details --------
router.get('/doctors/:id', async (req, res) => {
  try {
    const doc = await Doctor.findOne({
      _id: req.params.id,
      isVerified: true,
      isActive: true,
      status: 'active',
    })
      .select('-password -googleId -googleCalendar.accessToken -googleCalendar.refreshToken -googleCalendar.tokenExpiry -googleCalendar.expiryDate -googleCalendar.scope -googleCalendar.tokenType -googleCalendar.calendarId -googleCalendar.workCalendarId -suspensionReason -suspendedAt');

    if (!doc) {
      return res.status(404).json({
        status: 'error',
        message: 'Doctor not found',
      });
    }

    return res.json({
      status: 'success',
      data: doctorWithResolvedImage(doc),
      message: 'Doctor details fetched',
    });
  } catch (error) {
    console.error('Patient doctor details error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch doctor',
      errors: [error.message],
    });
  }
});

router.get('/doctors/:id/calendar', async (req, res) => {
  try {
    const { id } = req.params;
    const timeMin = req.query.timeMin ? new Date(req.query.timeMin) : new Date();
    const timeMax = req.query.timeMax
      ? new Date(req.query.timeMax)
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    if (Number.isNaN(timeMin) || Number.isNaN(timeMax)) {
      return res.status(400).json({ status: 'error', message: 'Invalid time range' });
    }

    const doctor = await Doctor.findOne({
      _id: id,
      isVerified: true,
      isActive: true,
      status: 'active',
    }).lean();

    if (!doctor) {
      return res.status(404).json({ status: 'error', message: 'Doctor not found' });
    }

    const startIso = timeMin.toISOString();
    const endIso = timeMax.toISOString();

    const appts = await Appointment.find({
      doctorId: id,
      status: { $nin: ['Cancelled', 'No Show', 'Missed'] },
      $or: [
        { slotStartIso: { $lte: endIso }, slotEndIso: { $gte: startIso } },
        { date: { $exists: true }, 'timeSlot.start': { $exists: true } },
      ],
    }).select('date timeSlot slotStartIso slotEndIso consultationType status');

    const busyFromAppts = appts
      .map((a) => {
        if (a.slotStartIso && a.slotEndIso) {
          return {
            startIso: new Date(a.slotStartIso).toISOString(),
            endIso: new Date(a.slotEndIso).toISOString(),
            source: 'appointment',
            status: a.status,
            kind: a.consultationType || 'Appointment',
          };
        }
        if (a.date && a.timeSlot?.start) {
          const s = new Date(`${a.date}T${a.timeSlot.start}:00.000Z`).toISOString();
          const e = new Date(`${a.date}T${a.timeSlot.end || a.timeSlot.start}:00.000Z`).toISOString();
          return { startIso: s, endIso: e, source: 'appointment', status: a.status, kind: 'Appointment' };
        }
        return null;
      })
      .filter(Boolean);

    const blocks = await BlockedSlot.find({
      doctorId: id,
      startTime: { $lte: endIso },
      endTime: { $gte: startIso },
    }).select('startTime endTime reason');

    const busyFromBlocks = blocks.map(b => ({
      startIso: new Date(b.startTime).toISOString(),
      endIso: new Date(b.endTime).toISOString(),
      source: 'blocked',
      kind: 'Blocked',
      summary: b.reason || 'Blocked',
    }));

    let busyFromGcal = [];
    const calendarConnected = !!(doctor.googleCalendar?.accessToken || doctor.microsoftCalendar?.accessToken);

    if (calendarConnected) {
      try {
        const fb = await calendarSyncService.getBusyTimes(doctor, startIso, endIso);
        const fbList = Array.isArray(fb) ? fb : (fb?.busyTimes || []);
        busyFromGcal = fbList.map((b) => ({
          startIso: b.start || b.startTime,
          endIso: b.end || b.endTime,
          source: 'calendar',
          kind: 'Calendar',
        }));
      } catch (err) {
        console.warn('Calendar sync fetch failed (non-fatal):', err?.message || err);
      }
    }

    const busy = [...busyFromAppts, ...busyFromBlocks, ...busyFromGcal].sort(
      (a, b) => new Date(a.startIso) - new Date(b.startIso)
    );

    return res.json({
      status: 'success',
      data: {
        busy,
        slotDurationMinutes: doctor.slotDurationMinutes || doctor.appointmentDuration || 30,
        dailyTimeRanges: doctor.dailyTimeRanges || [],
        availabilityRange: doctor.availabilityRange || null,
        availabilityMode: doctor.availabilityMode || 'default',
        gcalConnected,
        workCalendarId: doctor.googleCalendar?.workCalendarId || null,
      },
      message: 'Doctor calendar fetched',
    });
  } catch (error) {
    console.error('patient.doctor.calendar error:', error);
    return res.status(500).json({ status: 'error', message: 'Failed to fetch calendar', errors: [error.message] });
  }
});

// ========== PATIENT APPOINTMENTS ==========
// Get patient's appointments with filtering and pagination
router.get('/appointments', authenticate, requirePatient, async (req, res) => {
  try {
    const { status, page = 1, limit = 50 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = { patientId: req.user.id };
    if (status) query.status = status;

    const appointments = await Appointment.find(query)
      .populate('doctorId', 'name specialization profileImage fees')
      .sort({ slotStartIso: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Appointment.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        appointments,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
      message: 'Appointments fetched successfully'
    });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ status: 'error', message: 'Failed to fetch appointments', errors: [error.message] });
  }
});

// Get single appointment details
router.get('/appointments/:id', authenticate, requirePatient, async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user.id
    })
    .populate('doctorId', 'name specialization profileImage fees email phone')
    .populate('patientId', 'name email phone profileImage');

    if (!appointment) {
      return res.status(404).json({ status: 'error', message: 'Appointment not found' });
    }

    res.json({ status: 'success', data: appointment, message: 'Appointment details fetched' });
  } catch (error) {
    console.error('Get appointment details error:', error);
    res.status(500).json({ status: 'error', message: 'Failed to fetch appointment', errors: [error.message] });
  }
});

// Book appointment
router.post(
  '/appointments',
  authenticate,
  requirePatient,
  [
    body('doctorId').notEmpty().withMessage('doctorId is required'),
    body('slotStartIso').isISO8601().withMessage('slotStartIso must be ISO date'),
    body('durationMinutes').optional().isInt({ min: 5, max: 300 }),
    body('consultationType').optional().isString(),
    body('symptoms').optional().isString(),
  ],
  validate,
  async (req, res) => {
    try {
      const {
        doctorId,
        slotStartIso,
        durationMinutes = 30,
        consultationType = 'Video Consultation',
        symptoms = '',
      } = req.body;

      const doctor = await Doctor.findOne({
        _id: doctorId,
        isVerified: true,
        isActive: true,
        status: 'active',
      });
      if (!doctor) {
        return res.status(404).json({ status: 'error', message: 'Doctor not found or not active' });
      }

      const isCalendarConnected = doctor.googleCalendar?.isConnected || doctor.googleCalendar?.connected;
      if (!isCalendarConnected) {
        return res.status(400).json({ status: 'error', message: "Doctor's calendar is not connected to Google Calendar" });
      }

      const start = new Date(slotStartIso);
      if (Number.isNaN(start.getTime())) {
        return res.status(400).json({ status: 'error', message: 'Invalid slotStartIso' });
      }
      const duration = Number(durationMinutes) || doctor.slotDurationMinutes || 30;
      const end = new Date(start);
      end.setMinutes(end.getMinutes() + duration);
      const slotEndIso = end.toISOString();
      const dateStr = start.toISOString().slice(0, 10);

      if (doctor.availabilityRange?.startDate && doctor.availabilityRange?.endDate) {
        const rStart = new Date(`${doctor.availabilityRange.startDate}T00:00:00Z`);
        const rEnd = new Date(`${doctor.availabilityRange.endDate}T23:59:59Z`);
        if (start < rStart || end > rEnd) {
          return res.status(400).json({ status: 'error', message: 'Selected time is outside doctor availability range' });
        }
      }
      if (Array.isArray(doctor.availabilityRange?.excludedWeekdays)) {
        const wk = start.getUTCDay();
        if (doctor.availabilityRange.excludedWeekdays.includes(wk)) {
          return res.status(400).json({ status: 'error', message: 'Selected day is not available' });
        }
      }

      if (Array.isArray(doctor.dailyTimeRanges) && doctor.dailyTimeRanges.length > 0) {
        const availabilityMode = doctor.availabilityMode || 'default';
        const weekday = start.getUTCDay();

        let applicableRanges = [];
        if (availabilityMode === 'custom') {
          applicableRanges = doctor.dailyTimeRanges.filter(r => r.day === weekday);
        } else {
          applicableRanges = doctor.dailyTimeRanges.filter(r => r.day === undefined || r.day === null);
        }

        if (applicableRanges.length === 0) {
          return res.status(400).json({ status: 'error', message: 'Doctor is not available on this day' });
        }

        const hh = start.getUTCHours().toString().padStart(2, '0');
        const mm = start.getUTCMinutes().toString().padStart(2, '0');
        const tStr = `${hh}:${mm}`;

        const withinAny = applicableRanges.some((r) => r.start <= tStr && tStr < (r.end || r.start));
        if (!withinAny) {
          return res.status(400).json({ status: 'error', message: 'Selected time is outside working hours' });
        }
      }

      const blocked = await BlockedSlot.findOne({
        doctorId,
        startTime: { $lt: slotEndIso },
        endTime: { $gt: slotStartIso },
      });
      if (blocked) {
        return res.status(409).json({ status: 'error', message: 'Selected time is blocked by doctor' });
      }

      const conflict = await Appointment.findOne({
        doctorId,
        status: { $nin: ['Cancelled', 'No Show', 'Missed'] },
        $or: [
          { slotStartIso: { $lt: slotEndIso }, slotEndIso: { $gt: slotStartIso } },
          { date: dateStr },
        ],
      }).lean();

      if (conflict) {
        return res.status(409).json({ status: 'error', message: 'Selected time overlaps an existing appointment' });
      }

      const calendarConnected = !!(doctor.googleCalendar?.accessToken || doctor.microsoftCalendar?.accessToken);
      if (calendarConnected) {
        try {
          const fb = await calendarSyncService.getBusyTimes(doctor, start.toISOString(), slotEndIso);
          const fbList = Array.isArray(fb) ? fb : (fb?.busyTimes || []);
          const hasBusy = fbList.some(b => {
            const bStart = new Date(b.start || b.startTime);
            const bEnd = new Date(b.end || b.endTime);
            return bStart < end && bEnd > start;
          });
          if (hasBusy) {
            return res.status(409).json({ status: 'error', message: 'Selected time conflicts with doctor calendar' });
          }
        } catch (err) {
          console.warn('Calendar conflict check failed (ignored):', err?.message || err);
        }
      }

      const consultationFees = Number(doctor.fees || 0);
      const platformFees = Math.round(consultationFees * 0.10);
      const totalAmount = consultationFees + platformFees;

      let created;
      try {
        created = await Appointment.create({
          doctorId,
          patientId: req.user.id,
          date: dateStr,
          timeSlot: {
            start: `${String(start.getUTCHours()).padStart(2, '0')}:${String(start.getUTCMinutes()).padStart(2, '0')}`,
            end: `${String(end.getUTCHours()).padStart(2, '0')}:${String(end.getUTCMinutes()).padStart(2, '0')}`,
          },
          slotStartIso: start.toISOString(),
          slotEndIso: slotEndIso,
          consultationType: consultationType === 'Phone Consultation' ? 'Voice Call' : 'Video Consultation',
          symptoms: symptoms || '',
          status: 'Scheduled',
          consultationFees,
          platformFees,
          totalAmount,
          paymentStatus: 'Pending',
          payoutStatus: 'Pending',
        });
      } catch (createErr) {
        console.error('Appointment.create error:', createErr);
        return res.status(400).json({
          status: 'error',
          message: 'Appointment validation failed',
          errors: [createErr.message],
        });
      }

      try {
        const calendarConnected = !!(doctor.googleCalendar?.accessToken || doctor.microsoftCalendar?.accessToken);
        if (calendarConnected) {
          const patient = await Patient.findById(req.user.id);
          const syncRes = await calendarSyncService.createAppointmentEvent(
            doctor,
            patient,
            {
              appointmentId: created._id,
              consultationType: created.consultationType,
              symptoms: created.symptoms,
              slotStartIso: created.slotStartIso,
              slotEndIso: created.slotEndIso,
            }
          );
          if (syncRes?.success) {
            const calendarField = syncRes.provider === 'microsoft' ? 'microsoftCalendar' : 'googleCalendar';
            created[calendarField] = {
              eventId: syncRes.eventId,
              eventLink: syncRes.eventLink,
              meetLink: syncRes.meetLink || null,
              synced: true,
              lastSyncedAt: new Date(),
            };
            await created.save();
          } else {
            created.googleCalendar = {
              synced: false,
              syncError: syncRes?.error || 'Unknown calendar error',
              lastSyncedAt: new Date(),
            };
            await created.save();
          }
        }
      } catch (e) {
        console.warn('Failed to create Work Calendar event (ignored):', e?.message || e);
      }

      try {
        const patient = await Patient.findById(req.user.id);
        if (patient) {
          await notificationService.sendAppointmentBookedEmail({
            appointment: created,
            doctor,
            patient,
          });
        }
      } catch (e) {
        console.error('✉️ Booking email error:', e?.message || e);
      }

      return res.json({
        status: 'success',
        data: created,
        message: 'Appointment booked successfully',
      });
    } catch (error) {
      console.error('Book appointment error:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to book appointment',
        errors: [error.message],
      });
    }
  }
);

module.exports = router;