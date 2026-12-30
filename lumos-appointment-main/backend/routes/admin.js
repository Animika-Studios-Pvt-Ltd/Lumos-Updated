// backend/routes/admin.js
const express = require('express');
const router = express.Router();
const Doctor = require('../modal/Doctor');
const Patient = require('../modal/Patient');
const Admin = require('../modal/Admin');
const Appointment = require('../modal/Appointment');
const BlockedSlot = require('../modal/BlockedSlot');
const calendarSyncService = require('../services/calendarSyncService');
const { body } = require('express-validator');
const { validate } = require('../middleware/validate');
const jwt = require('jsonwebtoken');
const { requireRole } = require('../middleware/authMiddleware');
const notificationService = require('../services/notificationService');

// ========== FILE UPLOAD SETUP WITH CLOUDINARY V2 ==========
const cloudinary = require('../config/cloudinaryConfig');
const { Readable } = require('stream');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const multer = require('multer');

/** ≥8 chars from body, else random temp returned once in API response */
function hashNewStaffPassword(bodyPassword) {
  const fromBody = bodyPassword != null ? String(bodyPassword).trim() : '';
  if (fromBody.length >= 8) {
    return { hash: bcrypt.hashSync(fromBody, 10), temporaryPassword: null };
  }
  const temp = crypto.randomBytes(14).toString('base64url').slice(0, 16);
  return { hash: bcrypt.hashSync(temp, 10), temporaryPassword: temp };
}

function parseOptionalNumber(value, fallback = 0) {
  if (value === null || value === undefined) return fallback;
  const raw = String(value).trim();
  if (raw === '' || raw.toLowerCase() === 'nan') return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

const toRFC3339 = (v) => {
  if (!v) return null;
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

// Helper function for initials avatars
function generateInitialsAvatar(name, bgColor = 'f47526') {
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return `https://ui-avatars.com/api/?name=U&background=${bgColor}&color=fff&size=500`;
  }
  const initials = name.trim().split(' ').filter(n => n).map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${bgColor}&color=fff&size=500&bold=true`;
}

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
    return cb(new Error('Only image files allowed'), false);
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
    const filename = `doctor_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const result = await uploadToCloudinary(req.file.buffer, 'healthapp/doctors/avatars', filename);
    req.cloudinaryResult = result;
    next();
  } catch (error) {
    next(error);
  }
};

const uploadAdminImage = async (req, res, next) => {
  if (!req.file) return next();
  
  try {
    const filename = `admin_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const result = await uploadToCloudinary(req.file.buffer, 'healthapp/admins/avatars', filename);
    req.cloudinaryResult = result;
    next();
  } catch (error) {
    next(error);
  }
};

// Admin routes: verify app JWT and attach decoded user (admin API uses this `authenticate`)
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'error',
      message: 'No token provided',
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // add this line:
    req.user = decoded;           // <-- ensure requireRole sees the authenticated user

    req.user = decoded;
    console.log('🔍 Authenticated user:', decoded.email, 'Type:', decoded.type, 'Role:', decoded.role);
    next();
  } catch (error) {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid token',
    });
  }
};


function parseMaybeJSON(value, fallback = null) {
  if (typeof value !== 'string') return value ?? fallback;
  const s = value.trim();
  if (!s) return fallback;
  if ((s.startsWith('{') && s.endsWith('}')) || (s.startsWith('[') && s.endsWith(']'))) {
    try { return JSON.parse(s); } catch { /* fall through */ }
  }
  return value; // not JSON, return raw string
}



// ✅ REQUIRE ADMIN MIDDLEWARE - ONLY ADMIN/SUPER_ADMIN CAN ACCESS
const requireAdmin = (req, res, next) => {
  console.log('🔐 Checking admin access for type:', req.user.type);

  if (req.user.type !== 'super_admin' && req.user.type !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Admin access required',
      code: 'INSUFFICIENT_PERMISSIONS',
      currentType: req.user.type,
      requiredTypes: ['admin', 'super_admin']
    });
  }

  console.log('✅ Admin access granted');
  next();
};

// ✅ REQUIRE SUPER ADMIN MIDDLEWARE
const requireSuperAdmin = (req, res, next) => {
  console.log('🔐 Checking super admin access for type:', req.user.type);

  if (req.user.type !== 'super_admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Super Admin access required',
      code: 'SUPER_ADMIN_ONLY',
      currentType: req.user.type,
      requiredType: 'super_admin'
    });
  }

  console.log('✅ Super admin access granted');
  next();
};

// ========== DASHBOARD ENDPOINT ==========
router.get('/dashboard', authenticate, requireAdmin, async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id).select('-password');

    if (!admin) {
      return res.status(404).json({
        status: 'error',
        message: 'Admin not found',
      });
    }

    res.json({
      status: 'success',
      message: 'Admin dashboard access granted',
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        userType: admin.userType,
        permissions: admin.permissions || []
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Dashboard access failed',
      errors: [error.message],
    });
  }
});

// ========== DASHBOARD STATISTICS ==========
router.get('/dashboard/stats', authenticate, requireAdmin, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const [
      totalDoctors,
      activeDoctors,
      suspendedDoctors,
      totalPatients,
      totalAdmins,
      todayAppointments,
      weekAppointments,
      monthAppointments,
      pendingAppointments,
      completedAppointments,
    ] = await Promise.all([
      Doctor.countDocuments(),
      Doctor.countDocuments({ isActive: true, status: 'active' }),
      Doctor.countDocuments({ status: 'suspended' }),
      Patient.countDocuments(),
      Admin.countDocuments({ isActive: true }),
      Appointment.countDocuments({ date: { $gte: today.toISOString().split('T')[0] } }),
      Appointment.countDocuments({ createdAt: { $gte: weekAgo } }),
      Appointment.countDocuments({ createdAt: { $gte: monthAgo } }),
      Appointment.countDocuments({ status: 'pending' }),
      Appointment.countDocuments({ status: 'completed' }),
    ]);

    res.json({
      status: 'success',
      data: {
        users: {
          totalDoctors,
          activeDoctors,
          suspendedDoctors,
          totalPatients,
          totalAdmins,
        },
        appointments: {
          today: todayAppointments,
          thisWeek: weekAppointments,
          thisMonth: monthAppointments,
          pending: pendingAppointments,
          completed: completedAppointments,
        },
      },
      message: 'Dashboard stats fetched',
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch stats',
      errors: [error.message],
    });
  }
});

// ========== ADMIN MANAGEMENT ==========
// Create new admin (super_admin only)
router.post(
  '/admins/create',
  authenticate,
  requireSuperAdmin,
  upload.single('profileImage'),
  uploadAdminImage,
  [
    body('name').notEmpty().withMessage('Name required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('role').isIn(['admin', 'super_admin']).withMessage('Invalid role'),
  ],
  validate,
  async (req, res) => {
    try {
      const { name, email, role, password } = req.body;

      // Check if email exists
      const existingAdmin = await Admin.findOne({ email });
      if (existingAdmin) {
        return res.status(400).json({
          status: 'error',
          message: 'Admin with this email already exists',
        });
      }

      const pw = hashNewStaffPassword(password);

      const adminData = {
        name,
        email,
        role: role || 'admin',
        userType: role || 'admin',
        password: pw.hash,
        isVerified: true,
        isActive: true,
        permissions: role === 'super_admin'
          ? ['manage_users', 'manage_doctors', 'manage_appointments', 'view_analytics', 'manage_holidays', 'system_settings']
          : ['manage_doctors', 'manage_appointments', 'view_analytics']
      };

      if (req.cloudinaryResult) {
        adminData.profileImage = req.cloudinaryResult.secure_url;
      } else {
        adminData.profileImage = generateInitialsAvatar(name, 'f59e0b'); // Orange for admins
      }

      const admin = await Admin.create(adminData);

      // Send welcome credentials email
      try {
        await notificationService.sendWelcomeEmail({
          name: admin.name,
          email: admin.email,
          password: pw.temporaryPassword || password || '',
          role: admin.role,
        });
      } catch (err) {
        console.error('Failed to send welcome email to new admin:', err?.message || err);
      }

      res.status(201).json({
        status: 'success',
        message: 'Admin created successfully',
        data: admin,
        ...(pw.temporaryPassword && {
          notice: 'Share this one-time temporary password with the user; they should change it after first login.',
          temporaryPassword: pw.temporaryPassword,
        }),
      });
    } catch (error) {
      console.error('Error creating admin:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to create admin',
        errors: [error.message],
      });
    }
  }
);

// Get all admins
router.get('/admins', authenticate, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const admins = await Admin.find(query)
      .select('-password')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Admin.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        admins,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / limit),
        },
      },
      message: 'Admins fetched',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch admins',
      errors: [error.message],
    });
  }
});

// Update admin
router.put(
  '/admins/:adminId',
  authenticate,
  upload.single('profileImage'),
  uploadAdminImage,
  async (req, res) => {
    try {
      const { adminId } = req.params;

      // Permission: super_admin OR the same admin editing self
      const isSuper = req.user?.type === 'super_admin';
      const isSelf = String(req.user?.id) === String(adminId);
      if (!isSuper && !isSelf) {
        return res.status(403).json({
          status: 'error',
          message: 'Super Admin access required',
          code: 'SUPER_ADMIN_ONLY',
          currentType: req.user?.type || null,
          requiredType: 'super_admin'
        });
      }

      // Only allow safe fields
      const updateData = {};
      if (typeof req.body.name === 'string' && req.body.name.trim()) {
        updateData.name = req.body.name.trim();
      }
      if (req.cloudinaryResult) {
        updateData.profileImage = req.cloudinaryResult.secure_url;
      }
      
      // Disallow changing email/role/permissions via this route
      delete req.body.email;
      delete req.body.role;
      delete req.body.userType;
      delete req.body.permissions;
      delete req.body.createdAt;

      const updated = await Admin.findByIdAndUpdate(
        adminId,
        updateData,
        { new: true, runValidators: true }
      ).select('-password');

      if (!updated) {
        return res.status(404).json({
          status: 'error',
          message: 'Admin not found',
        });
      }

      res.json({
        status: 'success',
        data: updated,
        message: 'Admin updated successfully',
      });
    } catch (error) {
      console.error('Update admin error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update admin',
        errors: [error.message],
      });
    }
  }
);

// Delete admin
router.delete(
  '/admins/:adminId',
  authenticate,
  requireSuperAdmin,
  async (req, res) => {
    try {
      const { adminId } = req.params;

      // Optional safety: prevent deleting self
      if (String(req.user.id) === String(adminId)) {
        return res.status(400).json({
          status: 'error',
          message: 'You cannot delete your own admin account',
        });
      }

      const adminDoc = await Admin.findById(adminId);
      if (!adminDoc) {
        return res.status(404).json({ status: 'error', message: 'Admin not found' });
      }

      // Optional safety: prevent removing the last super_admin
      if (adminDoc.role === 'super_admin') {
        const superAdmins = await Admin.countDocuments({ role: 'super_admin', isActive: true });
        if (superAdmins <= 1) {
          return res.status(400).json({
            status: 'error',
            message: 'Cannot delete the last active super admin',
          });
        }
      }

      await Admin.findByIdAndDelete(adminId);

      return res.json({
        status: 'success',
        data: { _id: adminId },
        message: 'Admin deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting admin:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to delete admin',
        errors: [error.message],
      });
    }
  }
);

// DELETE doctor
router.delete(
  '/doctors/:doctorId',
  authenticate,
  requireRole('admin', 'super_admin'),
  async (req, res) => {
    try {
      const { doctorId } = req.params;

      const doctor = await Doctor.findById(doctorId);
      if (!doctor) {
        return res.status(404).json({ status: 'error', message: 'Doctor not found' });
      }

      try {
        await Appointment.updateMany(
          { doctorId: doctorId, status: { $in: ['Scheduled', 'In Progress', 'Rescheduled', 'Reassigned'] } },
          { status: 'Cancelled', notes: 'Doctor account deleted by admin' }
        );
      } catch (err) {
        console.warn('Failed to cancel appointments during doctor delete (non-fatal):', err?.message || err);
      }

      await Doctor.findByIdAndDelete(doctorId);

      return res.json({
        status: 'success',
        data: { _id: doctorId },
        message: 'Doctor deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting doctor:', error);
      return res.status(500).json({ status: 'error', message: 'Failed to delete doctor', errors: [error.message] });
    }
  }
);

// Activate/Deactivate admin
router.patch('/admins/:adminId/toggle-status', authenticate, requireSuperAdmin, async (req, res) => {
  try {
    const { adminId } = req.params;
    const admin = await Admin.findById(adminId);

    if (!admin) {
      return res.status(404).json({
        status: 'error',
        message: 'Admin not found',
      });
    }

    admin.isActive = !admin.isActive;
    await admin.save();

    res.json({
      status: 'success',
      data: admin,
      message: `Admin ${admin.isActive ? 'activated' : 'deactivated'} successfully`,
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to toggle admin status',
      errors: [error.message],
    });
  }
});

// Create doctor (optional password ≥8 chars; otherwise a one-time temp password is returned)
router.post(
  '/doctors/create',
  authenticate,
  requireAdmin,
  upload.single('profileImage'),
  uploadDoctorImage,
  [
    body('name').notEmpty().withMessage('Name required'),
    body('gmail').optional({ checkFalsy: true }).isEmail().withMessage('Valid Gmail required'),
    body('outlook').optional({ checkFalsy: true }).isEmail().withMessage('Valid Outlook required'),
  ],
  validate,
  async (req, res) => {
    try {
      const {
        name,
        gmail,
        outlook,
        leadership,
        lumosProfileUrl,
        experience,
        about,
      } = req.body;

      const gmailLower = String(gmail || '').trim().toLowerCase();
      const outlookLower = String(outlook || '').trim().toLowerCase();

      if (!gmailLower && !outlookLower) {
        return res.status(400).json({
          status: 'error',
          message: 'At least one email (Gmail or Outlook) is required',
        });
      }

      const orConditions = [];
      if (gmailLower) {
        orConditions.push({ email: gmailLower }, { gmail: gmailLower }, { outlook: gmailLower });
      }
      if (outlookLower) {
        orConditions.push({ email: outlookLower }, { gmail: outlookLower }, { outlook: outlookLower });
      }

      const existingDoctor = await Doctor.findOne({ $or: orConditions });
      if (existingDoctor) {
        return res.status(400).json({
          status: 'error',
          message: 'Doctor with this email (Gmail or Outlook) already exists',
        });
      }

      const doctorData = {
        name,
        email: gmailLower || outlookLower,
        gmail: gmailLower || undefined,
        outlook: outlookLower || undefined,
        leadership: leadership || '',
        lumosProfileUrl: lumosProfileUrl || '',
        experience: parseOptionalNumber(experience, 0),
        about: about || '',
        userType: 'doctor',
        isVerified: true,
        isActive: true,
        status: 'active',
        
        availabilityMode: 'default',
        appointmentDuration: 30,
        dailyTimeRanges: [{ start: '10:00', end: '17:00' }],
        availabilityRange: {
          startDate: new Date(),
          endDate: null,
          excludedWeekdays: [0, 6]
        }
      };

      const pw = hashNewStaffPassword(req.body.password);
      doctorData.password = pw.hash;
      const plainPassword = pw.temporaryPassword || String(req.body.password || '').trim();

      if (req.cloudinaryResult) {
        doctorData.profileImage = req.cloudinaryResult.secure_url;
      } else {
        doctorData.profileImage = generateInitialsAvatar(name, 'f47526');
      }

      const doctor = await Doctor.create(doctorData);

      let credentialsEmailSent = false;
      if (plainPassword) {
        try {
          credentialsEmailSent = await notificationService.sendWelcomeEmail({
            name: doctor.name,
            email: doctor.email,
            password: plainPassword,
            role: doctor.userType,
          });
        } catch (err) {
          console.error('Failed to send welcome email to new doctor:', err?.message || err);
        }
      }

      res.status(201).json({
        status: 'success',
        message: credentialsEmailSent
          ? 'Resource person created. Login credentials were emailed.'
          : 'Resource person created. Could not send credentials email — share them manually.',
        data: doctor,
        username: doctor.email,
        credentialsEmailSent,
        ...(plainPassword && !credentialsEmailSent && {
          notice: 'Email delivery failed. Share these credentials with the resource person manually.',
          temporaryPassword: plainPassword,
        }),
      });
    } catch (error) {
      console.error('Error creating doctor:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to create doctor',
        errors: [error.message],
      });
    }
  }
);

// Activate doctor
router.patch(
  '/doctors/:doctorId/activate',
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const { doctorId } = req.params;

      const doctor = await Doctor.findByIdAndUpdate(
        doctorId,
        {
          isActive: true,
          status: 'active',
          suspensionReason: null,
          suspendedAt: null,
        },
        { new: true }
      ).select('-password');

      if (!doctor) {
        return res.status(404).json({
          status: 'error',
          message: 'Doctor not found',
        });
      }

      res.json({
        status: 'success',
        data: doctor,
        message: 'Doctor activated successfully',
      });
    } catch (error) {
      console.error('Error activating doctor:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to activate doctor',
        errors: [error.message],
      });
    }
  }
);

// Suspend doctor
router.patch(
  '/doctors/:doctorId/suspend',
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const { doctorId } = req.params;
      const { reason } = req.body;

      const doctor = await Doctor.findByIdAndUpdate(
        doctorId,
        {
          isActive: false,
          status: 'suspended',
          suspensionReason: reason || 'Suspended by admin',
          suspendedAt: new Date(),
        },
        { new: true }
      ).select('-password');

      if (!doctor) {
        return res.status(404).json({
          status: 'error',
          message: 'Doctor not found',
        });
      }

      // Cancel future appointments
      await Appointment.updateMany(
        {
          doctorId: doctorId,
          date: { $gte: new Date().toISOString().split('T')[0] },
          status: 'Scheduled',
        },
        {
          status: 'Cancelled',
          notes: `Doctor suspended: ${reason || 'Administrative action'}`,
        }
      );

      res.json({
        status: 'success',
        data: doctor,
        message: 'Doctor suspended successfully',
      });
    } catch (error) {
      console.error('Error suspending doctor:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to suspend doctor',
        errors: [error.message],
      });
    }
  }
);

// Get all doctors
router.get('/doctors', authenticate, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search, status } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } },
      ];
    }
    if (status) query.status = status;

    const doctors = await Doctor.find(query)
      .select('-password')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Doctor.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        doctors,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / limit),
        },
      },
      message: 'Doctors fetched',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch doctors',
      errors: [error.message],
    });
  }
});

// Get single doctor
router.get('/doctors/:doctorId', authenticate, requireAdmin, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId).select('-password');
    if (!doctor) {
      return res.status(404).json({
        status: 'error',
        message: 'Doctor not found',
      });
    }

    const responseData = {
      ...doctor.toObject(),
      availabilityMode: doctor.availabilityMode || 'default',
      dailyTimeRanges: doctor.dailyTimeRanges || [],
      availabilityRange: doctor.availabilityRange || {
        startDate: null,
        endDate: null,
        excludedWeekdays: []
      },
      appointmentDuration: doctor.appointmentDuration || 30
    };

    res.json({
      status: 'success',
      data: responseData,
      message: 'Doctor details fetched',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch doctor',
      errors: [error.message],
    });
  }
});

// Super admin: set resource person availability
router.put(
  '/doctors/:doctorId/availability',
  authenticate,
  requireSuperAdmin,
  async (req, res) => {
    try {
      const { doctorId } = req.params;
      const exists = await Doctor.findById(doctorId).select('_id name');
      if (!exists) {
        return res.status(404).json({
          status: 'error',
          message: 'Resource person not found',
        });
      }

      const { saveDoctorAvailability } = require('../utils/saveDoctorAvailability');
      const result = await saveDoctorAvailability(doctorId, req.body);

      if (!result.ok) {
        return res.status(result.statusCode || 400).json({
          status: 'error',
          message: result.message || 'Failed to update availability',
        });
      }

      return res.json({
        status: 'success',
        data: result.data,
        message: `Availability updated for ${exists.name || 'resource person'}`,
      });
    } catch (error) {
      console.error('Admin availability update error:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to update availability',
        errors: [error.message],
      });
    }
  }
);

// Update doctor
router.put(
  '/doctors/:doctorId',
  authenticate,
  requireAdmin,
  upload.single('profileImage'),
  uploadDoctorImage,
  async (req, res) => {
    try {
      const currentDoctor = await Doctor.findById(req.params.doctorId);
      if (!currentDoctor) {
        return res.status(404).json({
          status: 'error',
          message: 'Doctor not found',
        });
      }

      const updateData = { ...req.body };

      // Remove protected fields
      delete updateData.password;
      delete updateData.googleId;
      delete updateData.createdAt;
      delete updateData.email;

      let nextGmail = currentDoctor.gmail;
      let nextOutlook = currentDoctor.outlook;

      if ('gmail' in req.body) {
        nextGmail = String(req.body.gmail || '').trim().toLowerCase();
      }
      if ('outlook' in req.body) {
        nextOutlook = String(req.body.outlook || '').trim().toLowerCase();
      }

      if (!nextGmail && !nextOutlook) {
        return res.status(400).json({
          status: 'error',
          message: 'At least one email (Gmail or Outlook) is required',
        });
      }

      const orConditions = [];
      if ('gmail' in req.body && nextGmail) {
        orConditions.push({ email: nextGmail }, { gmail: nextGmail }, { outlook: nextGmail });
      }
      if ('outlook' in req.body && nextOutlook) {
        orConditions.push({ email: nextOutlook }, { gmail: nextOutlook }, { outlook: nextOutlook });
      }

      if (orConditions.length > 0) {
        const duplicateDoctor = await Doctor.findOne({
          _id: { $ne: req.params.doctorId },
          $or: orConditions
        });
        if (duplicateDoctor) {
          return res.status(400).json({
            status: 'error',
            message: 'Doctor with this email (Gmail or Outlook) already exists',
          });
        }
      }

      if ('gmail' in req.body) {
        updateData.gmail = nextGmail || null;
      }
      if ('outlook' in req.body) {
        updateData.outlook = nextOutlook || null;
      }
      updateData.email = nextGmail || nextOutlook;

      if (req.cloudinaryResult) {
        updateData.profileImage = req.cloudinaryResult.secure_url;
      }


      // Handle availability updates
      if (updateData.availabilityMode) {
        if (!['default', 'custom'].includes(updateData.availabilityMode)) {
          return res.status(400).json({
            status: 'error',
            message: 'Invalid availabilityMode. Must be "default" or "custom"'
          });
        }
      }

      if (updateData.dailyTimeRanges) {
        const parsed = parseMaybeJSON(updateData.dailyTimeRanges, updateData.dailyTimeRanges);
        if (Array.isArray(parsed)) {
          updateData.dailyTimeRanges = parsed;
        }
      }

      if (updateData.availabilityRange) {
        const parsed = parseMaybeJSON(updateData.availabilityRange, updateData.availabilityRange);
        if (parsed && typeof parsed === 'object') {
          updateData.availabilityRange = parsed;
        }
      }

      if (updateData.appointmentDuration) {
        const duration = Number(updateData.appointmentDuration);
        if ([15, 30, 45, 60].includes(duration)) {
          updateData.appointmentDuration = duration;
        } else {
          delete updateData.appointmentDuration;
        }
      }

      const doctor = await Doctor.findByIdAndUpdate(
        req.params.doctorId,
        updateData,
        { new: true, runValidators: true }
      ).select('-password');

      if (!doctor) {
        return res.status(404).json({
          status: 'error',
          message: 'Doctor not found',
        });
      }

      res.json({
        status: 'success',
        data: doctor,
        message: 'Doctor updated successfully',
      });
    } catch (error) {
      console.error('Error updating doctor:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to update doctor',
        errors: [error.message],
      });
    }
  }
);

// ========== PATIENT MANAGEMENT ==========
// Get all patients
router.get('/patients', authenticate, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }

    const patients = await Patient.find(query)
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Patient.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        patients,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / limit),
        },
      },
      message: 'Patients fetched',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch patients',
      errors: [error.message],
    });
  }
});

// Get single patient
router.get('/patients/:patientId', authenticate, requireAdmin, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.patientId);
    if (!patient) {
      return res.status(404).json({
        status: 'error',
        message: 'Patient not found',
      });
    }

    res.json({
      status: 'success',
      data: patient,
      message: 'Patient details fetched',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch patient',
      errors: [error.message],
    });
  }
});

// ========== PENDING APPROVALS ==========
router.get('/pending-approvals', authenticate, requireAdmin, async (req, res) => {
  try {
    const limit = Math.max(1, parseInt(req.query.limit?.toString() || '12', 10));

    const doctorsSusp = await Doctor.find({
      $or: [{ status: 'suspended' }, { isActive: false }],
    })
      .select('_id name email userType isActive status')
      .sort({ createdAt: -1 })
      .limit(limit);

    const adminsPending = await Admin.find({ isActive: false })
      .select('_id name email role userType isActive')
      .sort({ createdAt: -1 })
      .limit(limit);

    const users = [
      ...doctorsSusp.map(d => ({
        _id: d._id,
        name: d.name || '—',
        email: d.email || '',
        role: d.userType || 'doctor',
        isActive: !!d.isActive,
      })),
      ...adminsPending.map(a => ({
        _id: a._id,
        name: a.name || '—',
        email: a.email || '',
        role: a.role || a.userType || 'admin',
        isActive: !!a.isActive,
      })),
    ].slice(0, limit);

    res.json({
      status: 'success',
      data: { users },
      message: 'Pending approvals fetched',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch pending approvals',
      errors: [error.message],
    });
  }
});

// PUT /users/:userId/change-password
router.put(
  '/users/:userId/change-password',
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const { userId } = req.params;
      const { newPassword, role } = req.body;

      if (!newPassword || typeof newPassword !== 'string' || newPassword.trim().length < 6) {
        return res.status(400).json({
          status: 'error',
          message: 'Password must be at least 6 characters long.',
        });
      }

      if (!role) {
        return res.status(400).json({
          status: 'error',
          message: 'User role is required to locate the account.',
        });
      }

      const changerRole = req.user.type || req.user.role;
      const targetRole = String(role).toLowerCase();
      const isTargetAdmin = (targetRole === 'admin' || targetRole === 'super_admin');
      const isChangerSuperAdmin = (changerRole === 'super_admin');
      const isSelf = String(req.user.id) === String(userId);

      // Security check: Only Super Admin can change Admin passwords
      if (isTargetAdmin && !isChangerSuperAdmin && !isSelf) {
        return res.status(403).json({
          status: 'error',
          message: 'You do not have permission to change another administrator\'s password.',
        });
      }

      // Hash password using bcrypt
      const hashedPassword = bcrypt.hashSync(newPassword.trim(), 10);

      let targetUser = null;
      if (targetRole === 'admin' || targetRole === 'super_admin') {
        targetUser = await Admin.findById(userId);
      } else if (targetRole === 'doctor') {
        targetUser = await Doctor.findById(userId);
      } else if (targetRole === 'patient') {
        targetUser = await Patient.findById(userId);
      } else {
        return res.status(400).json({
          status: 'error',
          message: `Invalid role parameter: ${role}`,
        });
      }

      if (!targetUser) {
        return res.status(404).json({
          status: 'error',
          message: 'User not found.',
        });
      }

      targetUser.password = hashedPassword;
      await targetUser.save();

      // Send password updated email notification
      try {
        await notificationService.sendPasswordChangedEmail({
          name: targetUser.name,
          email: targetUser.email,
          newPassword: newPassword.trim(),
          changerRole,
        });
      } catch (emailErr) {
        console.error('Failed to send password updated email notification:', emailErr?.message || emailErr);
      }

      return res.json({
        status: 'success',
        message: 'Password changed successfully, and the user has been notified via email.',
      });
    } catch (error) {
      console.error('Error changing password:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to change password.',
        errors: [error.message],
      });
    }
  }
);

// GET doctor Calendar events (admin booking)
router.get('/doctors/:doctorId/calendar', authenticate, requireAdmin, async (req, res) => {
  try {
    const { doctorId } = req.params;
    const doctor = await Doctor.findById(doctorId).select('googleCalendar microsoftCalendar preferredVideoProvider name');

    if (!doctor) {
      return res.status(404).json({ status: 'error', message: 'Doctor not found' });
    }

    const isConnected = !!(doctor.googleCalendar?.isConnected || doctor.microsoftCalendar?.isConnected);
    if (!isConnected) {
      return res.status(400).json({
        status: 'error',
        message:
          "Doctor's calendar is not connected. Please ask the doctor to connect their Google or Microsoft Calendar.",
      });
    }

    const preference = doctor?.preferredVideoProvider || 'google_meet';
    const isMicrosoft = preference === 'microsoft_teams' && doctor?.microsoftCalendar?.isConnected;
    const config = isMicrosoft ? doctor.microsoftCalendar : doctor.googleCalendar;

    const events = await calendarSyncService.getCalendarEvents(
      config,
      {
        timeMin: req.query.timeMin || new Date().toISOString(),
        timeMax:
          req.query.timeMax ||
          new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        maxResults: req.query.maxResults || 50,
      },
      doctorId,
      'doctor'
    );

    res.json({
      status: 'success',
      data: {
        doctorName: doctor.name,
        events: events || [],
        workCalendarId: config.workCalendarId || 'primary',
      },
      message: 'Doctor calendar events fetched successfully',
    });
  } catch (error) {
    console.error('Admin fetch doctor calendar error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch doctor calendar',
      errors: [error.message],
    });
  }
});

// POST create patient (admin)
router.post('/patients', authenticate, requireAdmin, async (req, res) => {
  try {
    const { name, email, phone, age, gender, address } = req.body;
    const emailLower = String(email || '').trim().toLowerCase();

    const emailExists = await Patient.findOne({ email: emailLower });
    if (emailExists) {
      return res.status(200).json({
        status: 'warning',
        message: 'This email address already exists.',
      });
    }

    if (phone) {
      const phoneExists = await Patient.findOne({ phone });
      if (phoneExists) {
        return res.status(200).json({
          status: 'warning',
          message: 'This mobile number already exists.',
        });
      }
    }

    const fromBody = req.body.password != null ? String(req.body.password).trim() : '';
    let tempPassword = '';
    let hashedPassword = '';
    if (fromBody.length >= 8) {
      hashedPassword = bcrypt.hashSync(fromBody, 10);
    } else {
      tempPassword = crypto.randomBytes(14).toString('base64url').slice(0, 16);
      hashedPassword = bcrypt.hashSync(tempPassword, 10);
    }

    const newPatient = await Patient.create({
      name,
      email: emailLower,
      password: hashedPassword,
      phone,
      age,
      gender,
      address,
    });

    try {
      await notificationService.sendWelcomeEmail({
        name: newPatient.name,
        email: newPatient.email,
        password: tempPassword || fromBody || '',
        role: 'patient',
      });
    } catch (err) {
      console.error('Failed to send welcome email to new patient:', err?.message || err);
    }

    return res.status(201).json({
      status: 'success',
      data: { patient: newPatient },
      ...(tempPassword && {
        notice: 'Share this one-time temporary password with the patient.',
        temporaryPassword: tempPassword,
      }),
    });
  } catch (err) {
    if (err.code === 11000 && err.keyPattern?.email) {
      return res.status(200).json({
        status: 'warning',
        message: 'This email address already exists.',
      });
    }
    console.error('Admin create patient error:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to create patient',
      errors: [err.message],
    });
  }
});

// POST book appointment on behalf of a patient (admin)
router.post('/appointments/book', authenticate, requireAdmin, async (req, res) => {
  try {
    const {
      doctorId,
      patientId,
      slotStartIso,
      slotEndIso,
      symptoms,
      mode = 'offline',
    } = req.body;

    if (!doctorId || !patientId || !slotStartIso || !slotEndIso) {
      return res.status(400).json({ message: 'Missing required fields', status: false });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ status: 'error', message: 'Doctor not found' });
    }

    const isCalendarConnected =
      doctor.googleCalendar?.isConnected || doctor.googleCalendar?.connected || doctor.microsoftCalendar?.isConnected;
    if (!isCalendarConnected) {
      return res.status(400).json({
        status: 'error',
        message: "Doctor's calendar is not connected",
      });
    }

    const blocked = await BlockedSlot.findOne({
      doctorId,
      startTime: { $lt: new Date(slotEndIso) },
      endTime: { $gt: new Date(slotStartIso) },
    });
    if (blocked) {
      return res.status(403).json({ status: 'error', message: 'This time is blocked' });
    }

    const conflict = await Appointment.findOne({
      doctorId,
      status: { $in: ['Scheduled', 'In Progress'] },
      $or: [
        {
          slotStartIso: { $lt: new Date(slotEndIso) },
          slotEndIso: { $gt: new Date(slotStartIso) },
        },
      ],
    });
    if (conflict) {
      return res.status(409).json({ status: 'error', message: 'Slot already booked' });
    }

    const slotStartDate = new Date(slotStartIso);
    const date = slotStartDate.toLocaleDateString('en-CA');
    const time = slotStartDate.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const appointment = await Appointment.create({
      doctorId,
      patientId,
      slotStartIso,
      slotEndIso,
      date,
      time,
      symptoms: symptoms || '',
      mode,
      bookedBy: 'admin',
      status: 'Scheduled',
    });

    const isConnected = !!(doctor.googleCalendar?.isConnected || doctor.microsoftCalendar?.isConnected);
    if (isConnected) {
      try {
        const patient = await Patient.findById(patientId);
        const resCal = await calendarSyncService.createAppointmentEvent(
          doctor,
          patient,
          {
            appointmentId: appointment._id,
            symptoms,
            slotStartIso: toRFC3339(slotStartIso),
            slotEndIso: toRFC3339(slotEndIso),
          }
        );
        if (resCal?.success) {
          const calendarField = resCal.provider === 'microsoft' ? 'microsoftCalendar' : 'googleCalendar';
          appointment[calendarField] = {
            eventId: resCal.eventId,
            eventLink: resCal.eventLink,
            meetLink: resCal.meetLink || null,
            synced: true,
            lastSyncedAt: new Date(),
          };
          await appointment.save();
        }
      } catch (e) {
        console.warn('Calendar sync error (admin booking):', e?.message || e);
      }
    }

    try {
      const patient = await Patient.findById(patientId);
      if (patient) {
        await notificationService.sendAppointmentBookedEmail({
          appointment,
          doctor,
          patient,
        });
      }
    } catch (e) {
      console.error('✉️ Booking email error:', e?.message || e);
    }

    return res.status(201).json({
      status: 'success',
      message: 'Appointment booked successfully',
      data: { appointment },
    });
  } catch (error) {
    console.error('Admin book appointment error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Error booking appointment',
      error: error.message,
    });
  }
});

module.exports = router;
