/**
 * Set default working hours to 10:00–17:00 for doctors still on 09:00–17:00.
 * Usage (from backend/): node scripts/migrateDoctorHours10to5.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Doctor = require('../modal/Doctor');

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set in backend/.env');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const doctors = await Doctor.find({}).select('name email dailyTimeRanges').lean();
  let updated = 0;

  for (const doc of doctors) {
    const ranges = Array.isArray(doc.dailyTimeRanges) ? doc.dailyTimeRanges : [];
    if (ranges.length === 0) continue;

    let changed = false;
    const nextRanges = ranges.map((r) => {
      const start = r.start === '09:00' ? '10:00' : r.start;
      if (start !== r.start) changed = true;
      return { ...r, start };
    });

    if (!changed) continue;

    await Doctor.updateOne({ _id: doc._id }, { $set: { dailyTimeRanges: nextRanges } });
    updated += 1;
    console.log(`Updated ${doc.name || doc.email}: start 09:00 → 10:00`);
  }

  console.log(`Done. ${updated} doctor(s) updated.`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
