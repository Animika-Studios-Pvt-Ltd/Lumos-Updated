// backend/server.js — Express API, JWT auth, CORS
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');
const { getPublicBackendUrl } = require('./utils/publicUrl');

const app = express();

// Enable trust proxy for secure headers behind reverse proxies (Railway, Heroku, etc.)
app.enable('trust proxy');

// ========== CSRF PROTECTION ==========
// 🛡️ CSRF Protection Strategy:
// This API uses JWT tokens in the Authorization header for authentication.
// JWT-based authentication is inherently protected against CSRF attacks because:
// 1. Tokens are stored in localStorage/sessionStorage (not cookies)
// 2. Browsers do NOT automatically send Authorization headers on cross-site requests
// 3. Attackers cannot access tokens from other origins due to Same-Origin Policy
// 4. All state-changing endpoints require valid JWT in Authorization header
//
// Traditional CSRF tokens are only needed when using cookie-based sessions.
// Since we use JWT tokens that must be manually attached to requests,
// CSRF attacks are not possible even without explicit CSRF middleware.
//
// Reference: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#use-of-custom-request-headers

// ========== CORS CONFIGURATION ==========
const envAllowed = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const allowedOrigins = [
  ...new Set([
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
    'https://lumos-appointment.pages.dev',
    'https://app.lumos.in',
    'https://lumos.in',
    'https://www.lumos.in',
    process.env.FRONTEND_URL,
    ...envAllowed,
  ].filter(Boolean).map(o => String(o).replace(/\/$/, ''))),
];

const corsOptions = {
  origin(origin, callback) {
    // Allow server-to-server / curl (no Origin header)
    if (!origin) {
      callback(null, true);
      return;
    }

    const normalizedOrigin = origin.replace(/\/$/, '');

    if (allowedOrigins.includes(normalizedOrigin) || normalizedOrigin.endsWith('.pages.dev') || normalizedOrigin.endsWith('.vercel.app')) {
      callback(null, true);
      return;
    }
    console.warn(`CORS blocked origin: ${origin}`);
    callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Range', 'X-Content-Range'],
  maxAge: 86400, // Cache preflight for 24 hours
  optionsSuccessStatus: 204
};

// Apply CORS middleware globally
app.use(cors(corsOptions));

// ========== MIDDLEWARE ==========
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const passport = require('./config/passport');
app.use(passport.initialize());

// Serve static files (uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Request logging with enhanced details
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);

  // Log auth header presence (not the actual token)
  if (req.headers.authorization) {
    console.log('  🔑 Auth header present');
  }

  next();
});

// ========== HEALTH CHECK ENDPOINT ==========
const notificationService = require('./services/notificationService');

app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptime: process.uptime(),
    email: notificationService.getEmailConfigStatus(),
  });
});

const { attachMergedApp } = require('./serveApp');

const apiInfo = {
  success: true,
  message: 'LUMOS Appointments API Server',
  version: '1.0.0',
  auth: 'JWT (email/password)',
  endpoints: {
    auth: '/api/auth',
    admin: '/api/admin',
    doctor: '/api/doctor',
    patient: '/api/patient',
    appointments: '/api/appointment',
    blockedSlots: '/api/blocked-slots',
    google: '/api/google',
    health: '/health'
  },
  authEndpoints: {
    login: 'POST /api/auth/login',
    register: 'POST /api/auth/register',
    verify: 'GET /api/auth/verify',
    me: 'GET /api/auth/me'
  }
};

app.get('/api', (req, res) => {
  res.json(apiInfo);
});

// ========== IMPORT ROUTES ==========
console.log('📝 Loading route modules...');

const authRoutes = require('./routes/auth');
console.log('✅ Auth routes loaded');

const adminRoutes = require('./routes/admin');
console.log('✅ Admin routes loaded');

const doctorRoutes = require('./routes/doctor');
console.log('✅ Doctor routes loaded');

const patientRoutes = require('./routes/patient');
console.log('✅ Patient routes loaded');

const appointmentRoutes = require('./routes/appointment');
console.log('✅ Appointment routes loaded');

const blockedSlotsRoutes = require('./routes/blockedSlots');
console.log('✅ Blocked slots routes loaded');

const googleRoutes = require('./routes/google');
console.log('✅ Google routes loaded');

const microsoftRoutes = require('./routes/microsoft');
console.log('✅ Microsoft routes loaded');

const adminPatientsRouter = require('./routes/adminPatients');

const adminAnalyticsRoutes = require('./routes/adminAnalytics');

// ========== REGISTER ROUTES ==========
console.log('📝 Registering API routes...');

app.use('/api/auth', authRoutes);
console.log('  ✓ /api/auth');

app.use('/api/admin/patients', adminPatientsRouter);
console.log('  ✓ /api/admin/patients');

app.use('/api/admin', adminRoutes);
console.log('  ✓ /api/admin');

app.use('/api/doctor', doctorRoutes);
console.log('  ✓ /api/doctor');

app.use('/api/patient', patientRoutes);
console.log('  ✓ /api/patient');

app.use('/api/appointment', appointmentRoutes);
console.log('  ✓ /api/appointment');

app.use('/api/blocked-slots', blockedSlotsRoutes);
console.log('  ✓ /api/blocked-slots');

app.use('/api/google', googleRoutes);
console.log('  ✓ /api/google');

app.use('/api/microsoft', microsoftRoutes);
console.log('  ✓ /api/microsoft');

app.use('/api/admin/analytics', adminAnalyticsRoutes);
console.log('  ✓ /api/admin/analytics');

console.log('✅ All routes registered successfully');

if (attachMergedApp(app)) {
  console.log('🌐 Serving merged Lumos website and scheduler');
} else {
  app.get('/', (req, res) => {
    res.json(apiInfo);
  });
}

// ========== DATABASE CONNECTION ==========
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ MongoDB connected successfully');
    console.log(`📦 Database: ${mongoose.connection.name}`);
    console.log(`🔗 Host: ${mongoose.connection.host}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    // Start background reminders scheduler
    const { startReminderScheduler } = require('./services/reminderScheduler');
    startReminderScheduler();
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Handle MongoDB connection events
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB reconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB error:', err);
});

// ========== ERROR HANDLING ==========
// Handle 404 - Route not found (MUST return JSON, not HTML)
app.use((req, res) => {
  console.warn(`⚠️  404 Not Found: ${req.method} ${req.path}`);

  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }

  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.path}`,
    availableEndpoints: {
      auth: '/api/auth',
      admin: '/api/admin',
      doctor: '/api/doctor',
      patient: '/api/patient',
      appointments: '/api/appointment',
      blockedSlots: '/api/blocked-slots',
      google: '/api/google',
      health: '/health'
    },
    data: null
  });
});

// Global error handler (MUST return JSON, not HTML)
app.use((error, req, res, next) => {
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error('❌ Server error occurred:');
  console.error('Path:', req.path);
  console.error('Method:', req.method);
  console.error('Error:', error.message);
  console.error('Stack:', error.stack);
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

  // Handle Mongoose validation errors
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: Object.values(error.errors).map(err => err.message)
    });
  }


  // Handle Mongoose duplicate key errors
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    return res.status(400).json({
      success: false,
      message: `${field} already exists`,
      field: field
    });
  }

  // Handle Mongoose cast errors
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format'
    });
  }

  // Handle JWT errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
      code: 'INVALID_TOKEN'
    });
  }

  // Handle JWT expired errors
  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expired',
      code: 'TOKEN_EXPIRED'
    });
  }

  // Handle Multer errors
  if (error.name === 'MulterError') {
    return res.status(400).json({
      success: false,
      message: error.message,
      code: 'FILE_UPLOAD_ERROR'
    });
  }

  // Handle file filter errors
  if (error.message === 'Only image files allowed') {
    return res.status(400).json({
      success: false,
      message: 'Only image files are allowed',
      code: 'INVALID_FILE_TYPE'
    });
  }

  // Default error response (ALWAYS JSON)
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    data: null
  });
});

// ========== GRACEFUL SHUTDOWN ==========
const gracefulShutdown = (signal) => {
  console.log(`\n👋 ${signal} received, closing server gracefully...`);

  // Close server first
  if (server) {
    server.close(() => {
      console.log('📪 HTTP server closed');

      // Then close MongoDB connection
      mongoose.connection.close(false, () => {
        console.log('📦 MongoDB connection closed');
        console.log('✅ Graceful shutdown completed');
        process.exit(0);
      });
    });

    // Force close after 10 seconds
    setTimeout(() => {
      console.error('⚠️  Forcefully shutting down after timeout');
      process.exit(1);
    }, 10000);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error('💥 UNCAUGHT EXCEPTION:');
  console.error(error);
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error('💥 UNHANDLED PROMISE REJECTION:');
  console.error('Reason:', reason);
  console.error('Promise:', promise);
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  process.exit(1);
});

// ========== START SERVER ==========
const PORT = process.env.PORT || 8000;
const HOST = process.env.HOST || '0.0.0.0'; // Railway requires 0.0.0.0

const server = app.listen(PORT, HOST, (error) => {
  // Express 5 calls this callback for both successful listen and listen errors.
  if (error) {
    return;
  }

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ Server started successfully');
  console.log(`🚀 Server running on ${HOST}:${PORT}`);
  console.log(`🌐 Public: ${getPublicBackendUrl()}`);
  console.log(`🌐 Local: http://localhost:${PORT}`);
  console.log(`🔐 Auth: backend JWT (email/password)`);
  console.log(`🛡️  CSRF Protection: JWT (inherent)`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`💾 MongoDB: ${process.env.MONGODB_URI ? 'Configured' : 'Not configured'}`);
  console.log('');
  console.log('🔓 CORS Allowed Origins:');
  allowedOrigins.forEach(origin => {
    console.log(`   - ${origin}`);
  });
  console.log('');
  console.log('📍 Key API Routes:');
  console.log('   POST   /api/auth/login         - Sign in');
  console.log('   POST   /api/auth/register      - Patient self-registration');
  console.log('   GET    /api/auth/verify         - Verify Token');
  console.log('   POST   /api/auth/change-password - Change password (logged in)');
  console.log('   GET    /api/auth/me             - Get Current User');
  console.log('   GET    /api/doctor/dashboard    - Doctor Dashboard');
  console.log('   POST   /api/appointment/book    - Book Appointment');
  console.log('   GET    /api/blocked-slots/doctor/:id - Get Blocked Slots');
  console.log('   GET    /health                  - Health Check');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`);
    console.error(`💡 Another backend is already running on port ${PORT}. Use that one, or stop it before starting again.`);
    process.exit(1);
  } else {
    console.error('❌ Server error:', error);
    process.exit(1);
  }
});

module.exports = app;
