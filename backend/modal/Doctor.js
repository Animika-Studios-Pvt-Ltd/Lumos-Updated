const mongoose = require('mongoose');

function generateInitialsAvatar(name) {
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return 'https://ui-avatars.com/api/?name=D&background=f47526&color=fff&size=500';
  }
  const initials = name.trim().split(' ').filter(n => n).map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=f47526&color=fff&size=500&bold=true`;
}

// ✅ SIMPLIFIED: Single time range schema with optional day
const timeRangeSchema = new mongoose.Schema({
  day: { type: Number, min: 0, max: 6 }, // 0=Sun, 1=Mon, ..., 6=Sat (optional for default mode)
  start: { type: String, required: true }, // "10:00"
  end: { type: String, required: true }    // "17:00"
}, { _id: false });

const availabilityRangeSchema = new mongoose.Schema({
  startDate: { type: Date },
  endDate: { type: Date },
  excludedWeekdays: { type: [Number], default: [] }
}, { _id: false });

const googleCalendarSchema = new mongoose.Schema({
  connected: { type: Boolean, default: false },
  accessToken: { type: String },
  refreshToken: { type: String },
  tokenExpiry: { type: Date },
  expiryDate: { type: Number },
  scope: { type: String },
  tokenType: { type: String },
  calendarId: { type: String, default: 'primary' },
  workCalendarId: { type: String },
  email: { type: String },
  isConnected: { type: Boolean, default: false },
  connectedAt: { type: Date }
}, { _id: false });

const microsoftCalendarSchema = new mongoose.Schema({
  connected: { type: Boolean, default: false },
  accessToken: { type: String },
  refreshToken: { type: String },
  tokenExpiry: { type: Date },
  expiryDate: { type: Number },
  scope: { type: String },
  tokenType: { type: String },
  email: { type: String },
  isConnected: { type: Boolean, default: false },
  connectedAt: { type: Date }
}, { _id: false });

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  gmail: { type: String, unique: true, sparse: true },
  outlook: { type: String, unique: true, sparse: true },
  password: { type: String, select: false },
  googleId: { type: String, unique: true, sparse: true },
  userType: { type: String, default: 'doctor', enum: ['doctor'] },
  profileImage: { type: String, default: '' },
  /** Role / position at Lumos (UI label: Position) */
  specialization: { type: String },
  leadership: { type: String },
  /** Full URL or path on lumos.in for Leadership & Team profile */
  lumosProfileUrl: { type: String, default: '' },
  qualification: { type: String },
  experience: { type: Number },
  about: { type: String },
  fees: { type: Number },

  // ✅ SIMPLIFIED AVAILABILITY
  availabilityMode: {
    type: String,
    enum: ['default', 'custom'],
    default: 'default'
  },

  availabilityRange: availabilityRangeSchema,

  // ✅ UNIFIED: Works for both modes
  // - Default mode: array of { start, end } (no day field)
  // - Custom mode: array of { day, start, end }
  dailyTimeRanges: {
    type: [timeRangeSchema],
    default: []
  },

  // ✅ Appointment Duration
  appointmentDuration: {
    type: Number,
    enum: [15, 30, 45, 60],
    default: 30,
    required: true
  },

  slotDurationMinutes: { type: Number, default: 30 }, // Legacy

  googleCalendar: googleCalendarSchema,
  microsoftCalendar: microsoftCalendarSchema,
  preferredVideoProvider: {
    type: String,
    enum: ['google_meet', 'microsoft_teams'],
    default: 'google_meet'
  },
  customTeamsMeetingLink: {
    type: String,
    default: ''
  },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['invited', 'active', 'inactive', 'suspended'],
    default: 'invited'
  },
  suspensionReason: { type: String },
  suspendedAt: { type: Date }
}, { timestamps: true });

// Pre-save sync
doctorSchema.pre('save', function (next) {
  if (this.appointmentDuration) {
    this.slotDurationMinutes = this.appointmentDuration;
  }
  this.email = this.gmail || this.outlook;
  next();
});

doctorSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate();
  if (update.appointmentDuration) {
    update.slotDurationMinutes = update.appointmentDuration;
  }
  if (update.$set && update.$set.appointmentDuration) {
    update.$set.slotDurationMinutes = update.$set.appointmentDuration;
  }
  const gmail = update.gmail || (update.$set && update.$set.gmail);
  const outlook = update.outlook || (update.$set && update.$set.outlook);
  if (gmail || outlook) {
    const primaryEmail = gmail || outlook;
    if (update.$set) {
      update.$set.email = primaryEmail;
    } else {
      update.email = primaryEmail;
    }
  }
  next();
});

const { registerCloudinaryAvatarHooks } = require('../utils/avatar');
registerCloudinaryAvatarHooks(doctorSchema, 'healthapp/doctors/avatars');

module.exports = mongoose.model('Doctor', doctorSchema);