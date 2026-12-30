/**
 * Create or update a Client (patient) account for LUMOS Appointments.
 * Sign in at /login with the same email + password.
 *
 * Usage (from backend/):
 *   node scripts/seedClient.js you@example.com "Client Name" "YourPassword12"
 *   CLIENT_EMAIL=... CLIENT_NAME=... CLIENT_BOOTSTRAP_PASSWORD=... node scripts/seedClient.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Patient = require('../modal/Patient');

async function main() {
  const emailArg = process.argv[2];
  const nameArg = process.argv[3];
  const passwordArg = process.argv[4];
  const email = (emailArg || process.env.CLIENT_EMAIL || '').trim().toLowerCase();
  const name = (nameArg || process.env.CLIENT_NAME || 'Lumos Client').trim();
  const plainPassword =
    passwordArg ||
    process.env.CLIENT_BOOTSTRAP_PASSWORD ||
    process.env.LOCAL_CLIENT_PASSWORD;

  if (!email) {
    console.error(
      'Missing email. Set CLIENT_EMAIL or pass as first argument:\n' +
        '  node scripts/seedClient.js you@example.com "Client Name" "Password8chars+"'
    );
    process.exit(1);
  }

  if (!plainPassword || String(plainPassword).length < 8) {
    console.error(
      'Missing or short password (min 8 chars). Pass as 3rd argument or set CLIENT_BOOTSTRAP_PASSWORD in .env'
    );
    process.exit(1);
  }

  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set in backend/.env');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const hash = bcrypt.hashSync(String(plainPassword), 10);

  const existing = await Patient.findOne({ email }).select('+password');
  if (existing) {
    existing.name = name || existing.name;
    existing.userType = 'patient';
    existing.isVerified = true;
    existing.isActive = true;
    existing.isBlocked = false;
    existing.password = hash;
    await existing.save();
    console.log(`Updated client: ${email} (_id: ${existing._id})`);
    await mongoose.disconnect();
    process.exit(0);
  }

  const doc = await Patient.create({
    email,
    name,
    userType: 'patient',
    password: hash,
    isVerified: true,
    isActive: true,
    emergencyContact: {},
    medicalHistory: {},
  });

  console.log(`Created client: ${email} (_id: ${doc._id})`);
  console.log('Sign in at /login — redirects to client dashboard after login.');
  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  mongoose.disconnect().catch(() => {});
  process.exit(1);
});
