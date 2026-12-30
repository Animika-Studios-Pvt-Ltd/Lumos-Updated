// services/notificationService.js
const nodemailer = require("nodemailer");
const gmailService = require('./gmailService');
const {
  signRescheduleAccessToken,
  signCancelAccessToken,
  issueGuestAppointmentTokens,
  buildReschedulePageUrl,
  buildCancelPageUrl,
} = require('../utils/rescheduleAccess');
const {
    normalizeBookingMode,
    shouldIncludeMeetLinkInEmail,
} = require('../utils/bookingMode');

const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM,
} = process.env;

let transporter = null;

function getTransporter() {
    if (transporter) return transporter;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
        console.warn("✉️ SMTP not fully configured. Emails will NOT be sent.");
        return null;
    }

    transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT || 587),
        secure: String(SMTP_PORT) === "465", // true for 465, false for 587
        auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
        },
    });

    transporter.verify((err, success) => {
        if (err) {
            console.error("✉️ SMTP connection failed:", err.message || err);
        } else {
            console.log("✉️ SMTP server is ready to take our messages");
        }
    });

    return transporter;
}

// Format time nicely in IST
function formatDateTimeIST(date) {
    if (!date) return "";
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return "";

    return d.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Common wrapper — Gmail API first, then SMTP fallback
async function sendMail(to, subject, html) {
    if (!to) {
        console.warn("✉️ No recipient email provided");
        return false;
    }

    try {
        await gmailService.sendMail(to, subject, html);
        console.log(`✉️ Email sent successfully to ${to} (Gmail API)`);
        return true;
    } catch (gmailError) {
        console.warn(
            `✉️ Gmail API failed for ${to}: ${gmailError?.message || gmailError}`
        );
    }

    const transport = getTransporter();
    if (!transport) {
        console.error(
            `✉️ Cannot send to ${to}: Gmail API failed and SMTP is not configured`
        );
        return false;
    }

    const from = SMTP_FROM || SMTP_USER;
    try {
        await transport.sendMail({ from, to, subject, html });
        console.log(`✉️ Email sent successfully to ${to} (SMTP)`);
        return true;
    } catch (smtpError) {
        console.error(
            `✉️ Failed to send email to ${to}:`,
            smtpError?.message || smtpError
        );
        return false;
    }
}

async function sendMailWithRetry(to, subject, html, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const ok = await sendMail(to, subject, html);
        if (ok) return true;
        if (attempt < maxAttempts) {
            console.warn(`✉️ Retrying email to ${to} (attempt ${attempt + 1}/${maxAttempts})...`);
            await delay(700 * attempt);
        }
    }
    return false;
}

function formatAccountRoleLabel(role) {
    const r = String(role || "staff").toLowerCase();
    if (r === "doctor") return "Resource Person";
    if (r === "super_admin") return "Super Admin";
    if (r === "admin") return "Admin";
    if (r === "patient") return "Client";
    return r.charAt(0).toUpperCase() + r.slice(1);
}

function formatUpdatedByLabel(role) {
    const r = String(role || "system").toLowerCase();
    if (r === "patient") return "the client";
    if (r === "doctor") return "the resource person";
    if (r === "admin") return "an administrator";
    if (r === "super_admin") return "a super administrator";
    if (r === "system") return "the system";
    return formatAccountRoleLabel(role);
}

// Lumos appointment scheduler signature
function lumosSignature() {
    return `
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 32px 0 20px 0;" />
    <p style="font-size: 12px; color: #64748b; line-height: 1.6; margin: 0; text-align: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      This is an automated notification from <strong><a href="https://lumos.in" style="color: #64748b; text-decoration: none;">LUMOS</a></strong>.<br/>
      Questions or need help? Contact us at <a href="mailto:india.lumos@gmail.com" style="color: #3b82f6; text-decoration: none; font-weight: 500;">india.lumos@gmail.com</a>
    </p>
  `;
}

function displayPersonName(name) {
    return String(name || '').replace(/^Dr\.?\s+/i, '').trim() || 'Resource person';
}

// Base email layout
function baseEmailTemplate({ title, intro, detailsHtml }) {
    const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "");
    const logoUrl = `${frontendUrl}/images/logo.webp`;

    return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 40px 20px; min-height: 100%;">
      <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05); border: 1px solid #e2e8f0;">
        <!-- Header -->
        <div style="background-color: #0f172a; padding: 28px 24px; text-align: center;">
          <img src="${logoUrl}" alt="LUMOS" style="height: 50px; width: auto; display: inline-block; vertical-align: middle;" />
        </div>
        <!-- Body -->
        <div style="padding: 36px 32px 32px 32px;">
          <h2 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 700; color: #0f172a; line-height: 1.4;">${title}</h2>
          <p style="margin: 0 0 24px 0; font-size: 15px; color: #475569; line-height: 1.6; font-weight: 400;">
            ${intro}
          </p>
          <div style="background-color: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #f1f5f9; font-size: 14px; color: #334155; line-height: 1.5;">
            ${detailsHtml}
          </div>
          ${lumosSignature()}
        </div>
      </div>
    </div>
  `;
}

/* =========================
   PUBLIC NOTIFICATION APIS
   ========================= */

function getDoctorNotificationEmail(doctor) {
    if (!doctor) return null;
    const preference = doctor.preferredVideoProvider || 'google_meet';
    const googleConnected = !!(doctor.googleCalendar?.accessToken && doctor.googleCalendar?.refreshToken);
    const microsoftConnected = !!(doctor.microsoftCalendar?.accessToken && doctor.microsoftCalendar?.refreshToken);

    if (preference === 'microsoft_teams' && microsoftConnected && doctor.microsoftCalendar?.email) {
        return doctor.microsoftCalendar.email;
    }
    if (preference === 'google_meet' && googleConnected && doctor.googleCalendar?.email) {
        return doctor.googleCalendar.email;
    }
    // Fallback to active connections if preferred is not synced
    if (microsoftConnected && doctor.microsoftCalendar?.email) {
        return doctor.microsoftCalendar.email;
    }
    if (googleConnected && doctor.googleCalendar?.email) {
        return doctor.googleCalendar.email;
    }
    return doctor.email;
}

function normalizeBookingModeForEmail(mode) {
    return normalizeBookingMode(mode) || "—";
}

function buildBookedAppointmentDetailsHtml({ appointment, doctor, patient, showMeetLink }) {
    const start = formatDateTimeIST(appointment.slotStartIso);
    const end = formatDateTimeIST(appointment.slotEndIso);
    const resourceName = displayPersonName(doctor?.name);
    const patientName = patient?.name || "Client";
    const status = appointment.status || "Scheduled";

    // Clean status badge color logic
    let statusBg = "#e0f2fe";
    let statusColor = "#0369a1";
    if (status.toLowerCase() === "cancelled") {
        statusBg = "#fee2e2";
        statusColor = "#b91c1c";
    } else if (status.toLowerCase() === "completed") {
        statusBg = "#dcfce7";
        statusColor = "#15803d";
    }

    const includeMeetLink =
        typeof showMeetLink === "boolean"
            ? showMeetLink
            : shouldIncludeMeetLinkInEmail(appointment);
    const meetLink = includeMeetLink
        ? (appointment.googleCalendar?.meetLink || appointment.microsoftCalendar?.meetLink || appointment.meetLink || null)
        : null;
    const hasNotes = !!appointment.symptoms;

    const isTeams = meetLink && (meetLink.includes('teams.live.com') || meetLink.includes('teams.microsoft.com') || meetLink.includes('teams.live') || meetLink.includes('microsoft.com'));
    const meetLabel = isTeams ? 'Microsoft Teams' : 'Google Meet';

    return `
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 35%;">Resource Person</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${resourceName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Client</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${patientName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Status</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">
          <span style="background-color: ${statusBg}; color: ${statusColor}; padding: 2px 8px; border-radius: 9999px; font-size: 12px; font-weight: 600; display: inline-block;">
            ${status}
          </span>
        </td>
      </tr>
      ${appointment.mode ? `
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Mode</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${normalizeBookingModeForEmail(appointment.mode)}</td>
      </tr>
      ` : ""}
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Start Time</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${start}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; ${(hasNotes || meetLink) ? 'border-bottom: 1px solid #f1f5f9;' : ''} font-weight: 600; color: #475569;">End Time</td>
        <td style="padding: 8px 0; ${(hasNotes || meetLink) ? 'border-bottom: 1px solid #f1f5f9;' : ''} color: #0f172a;">${end}</td>
      </tr>
      ${appointment.symptoms ? `
      <tr>
        <td style="padding: 8px 0; ${meetLink ? 'border-bottom: 1px solid #f1f5f9;' : ''} font-weight: 600; color: #475569; vertical-align: top;">Meeting Notes</td>
        <td style="padding: 8px 0; ${meetLink ? 'border-bottom: 1px solid #f1f5f9;' : ''} color: #0f172a; font-style: italic;">${appointment.symptoms}</td>
      </tr>
      ` : ""}
      ${meetLink ? `
      <tr>
        <td style="padding: 10px 0 0 0; font-weight: 600; color: #475569;">${meetLabel}</td>
        <td style="padding: 10px 0 0 0;">
          <a href="${meetLink}" target="_blank" style="color: #2563eb; text-decoration: none; font-weight: 600;">
            Join Meeting
          </a>
        </td>
      </tr>
      ` : ""}
    </table>
  `;
}

// 1) Booking confirmation — notifies both client and resource person
async function sendAppointmentBookedEmail({ appointment, doctor, patient }) {
    const start = formatDateTimeIST(appointment.slotStartIso);
    const resourceName = displayPersonName(doctor?.name);
    const patientName = patient?.name || "Client";
    const detailsHtml = buildBookedAppointmentDetailsHtml({ appointment, doctor, patient });

    const sentTo = new Set();
    const jobs = [];

    const queueMail = (email, subject, html) => {
        const key = String(email || "").trim().toLowerCase();
        if (!key || sentTo.has(key)) return;
        sentTo.add(key);
        jobs.push({ email, subject, html });
    };

    if (patient?.email) {
        const tokens = issueGuestAppointmentTokens(appointment._id, patient.email);
        const rescheduleUrl = buildReschedulePageUrl(
            appointment._id,
            tokens.rescheduleToken
        );
        const cancelUrl = buildCancelPageUrl(appointment._id, tokens.cancelToken);
        const patientDetailsHtml = `${detailsHtml}
    <p style="margin: 24px 0 12px 0; font-size: 14px; color: #475569; font-weight: 500;">
      Need to change your time or cancel?
    </p>
    <div style="margin: 0 0 8px 0; padding-top: 12px;">
      <a href="${rescheduleUrl}"
         style="display: inline-block; background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; margin-right: 16px; margin-bottom: 8px; border: 1px solid #2563eb;">
        Reschedule
      </a>
      <a href="${cancelUrl}"
         style="display: inline-block; background-color: #fee2e2; color: #b91c1c; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; margin-bottom: 8px; border: 1px solid #fca5a5;">
        Cancel Appointment
      </a>
    </div>`;

        queueMail(
            patient.email,
            `Appointment confirmed with ${resourceName} on ${start}`,
            baseEmailTemplate({
                title: "Your appointment is confirmed",
                intro: `Dear ${patientName},<br/>Your appointment has been successfully booked.`,
                detailsHtml: patientDetailsHtml,
            })
        );
    }

    const docEmail = getDoctorNotificationEmail(doctor);
    if (docEmail) {
        queueMail(
            docEmail,
            `New appointment scheduled with ${patientName} on ${start}`,
            baseEmailTemplate({
                title: "New appointment scheduled",
                intro: `Dear ${resourceName},<br/>A new appointment has been booked with you. Please review the details below.`,
                detailsHtml,
            })
        );
    }

    if (jobs.length === 0) {
        console.warn("✉️ Booking notification skipped: no client or resource person email on file");
        return { sent: 0, failed: 0 };
    }

    let sent = 0;
    let failed = 0;

    for (const job of jobs) {
        const ok = await sendMailWithRetry(job.email, job.subject, job.html);
        if (ok) {
            sent += 1;
        } else {
            failed += 1;
            console.error(`✉️ Booking notification failed for ${job.email} after retries`);
        }
    }

    console.log(`✉️ Booking notifications: ${sent} sent, ${failed} failed`);
    return { sent, failed };
}

// 2) Cancellation
async function sendAppointmentCancelledEmail({
    appointment,
    doctor,
    patient,
    cancelledByRole,
}) {
    if (!patient?.email) return;

    const when = formatDateTimeIST(appointment.slotStartIso);
    const who = cancelledByRole ? cancelledByRole.toString() : "system";

    const resourceName = displayPersonName(doctor.name);
    const subject = `Your appointment with ${resourceName} has been cancelled`;

    const detailsHtml = `
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 35%;">Resource Person</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${resourceName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Original Time</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${when}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Status</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">
          <span style="background-color: #fee2e2; color: #b91c1c; padding: 2px 8px; border-radius: 9999px; font-size: 12px; font-weight: 600; display: inline-block;">
            ${appointment.status || "Cancelled"}
          </span>
        </td>
      </tr>
      ${appointment.cancelReason ? `
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Reason</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #b91c1c; font-weight: 500;">${appointment.cancelReason}</td>
      </tr>
      ` : ""}
      <tr>
        <td style="padding: 10px 0 0 0; font-weight: 600; color: #475569;">Cancelled By</td>
        <td style="padding: 10px 0 0 0; color: #64748b; font-weight: 500;">${who}</td>
      </tr>
    </table>
  `;

    const html = baseEmailTemplate({
        title: "Your appointment has been cancelled",
        intro: `Dear ${patient.name},<br/>Your appointment has been cancelled. If this was not expected, please contact us at india.lumos@gmail.com.`,
        detailsHtml,
    });

    const ok = await sendMailWithRetry(patient.email, subject, html);
    if (ok) {
        console.log(`✉️ Cancel notification sent to ${patient.email}`);
    } else {
        console.error(`✉️ Cancel notification failed for ${patient.email}`);
    }
    return { sent: ok ? 1 : 0, failed: ok ? 0 : 1 };
}

// 3) Reschedule — notifies both client and resource person
function buildRescheduledAppointmentDetailsHtml({ appointment, doctor, patient, requestedByRole }) {
    const who = formatUpdatedByLabel(requestedByRole);
    const base = buildBookedAppointmentDetailsHtml({ appointment, doctor, patient });
    return base.replace(
        /<\/table>\s*$/,
        `
      <tr>
        <td style="padding: 10px 0 0 0; font-weight: 600; color: #475569;">Updated By</td>
        <td style="padding: 10px 0 0 0; color: #64748b; font-weight: 500;">${who}</td>
      </tr>
    </table>`
    );
}

async function sendAppointmentRescheduledEmail({
    appointment,
    doctor,
    patient,
    requestedByRole,
}) {
    const start = formatDateTimeIST(appointment.slotStartIso);
    const resourceName = displayPersonName(doctor?.name);
    const patientName = patient?.name || "Client";
    const detailsHtml = buildRescheduledAppointmentDetailsHtml({
        appointment,
        doctor,
        patient,
        requestedByRole,
    });

    const sentTo = new Set();
    const jobs = [];

    const queueMail = (email, subject, html) => {
        const key = String(email || "").trim().toLowerCase();
        if (!key || sentTo.has(key)) return;
        sentTo.add(key);
        jobs.push({ email, subject, html });
    };

    if (patient?.email) {
        const tokens = issueGuestAppointmentTokens(appointment._id, patient.email);
        const cancelUrl = buildCancelPageUrl(appointment._id, tokens.cancelToken);
        const patientDetailsHtml = `${detailsHtml}
    <p style="margin: 24px 0 12px 0; font-size: 14px; color: #475569; font-weight: 500;">
      Need to cancel this appointment?
    </p>
    <div style="margin: 0 0 8px 0; padding-top: 12px;">
      <a href="${cancelUrl}"
         style="display: inline-block; background-color: #fee2e2; color: #b91c1c; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; border: 1px solid #fca5a5;">
        Cancel appointment
      </a>
    </div>`;

        queueMail(
            patient.email,
            `Your appointment with ${resourceName} has been rescheduled`,
            baseEmailTemplate({
                title: "Your appointment has been rescheduled",
                intro: `Dear ${patientName},<br/>Your appointment details have been updated as below.`,
                detailsHtml: patientDetailsHtml,
            })
        );
    }

    const docEmail = getDoctorNotificationEmail(doctor);
    if (docEmail) {
        queueMail(
            docEmail,
            `Appointment with ${patientName} rescheduled for ${start}`,
            baseEmailTemplate({
                title: "Appointment rescheduled",
                intro: `Dear ${resourceName},<br/>An appointment with ${patientName} has been rescheduled. Please review the updated details below.`,
                detailsHtml,
            })
        );
    }

    if (jobs.length === 0) {
        console.warn("✉️ Reschedule notification skipped: no client or resource person email on file");
        return { sent: 0, failed: 0 };
    }

    let sent = 0;
    let failed = 0;

    for (const job of jobs) {
        const ok = await sendMailWithRetry(job.email, job.subject, job.html);
        if (ok) {
            sent += 1;
            console.log(`✉️ Reschedule notification sent to ${job.email}`);
        } else {
            failed += 1;
            console.error(`✉️ Reschedule notification failed for ${job.email}`);
        }
    }

    console.log(`✉️ Reschedule notifications: ${sent} sent, ${failed} failed`);
    return { sent, failed };
}

// 4) Reassign to another doctor
async function sendAppointmentReassignedEmail({
    appointment,
    oldDoctor,
    newDoctor,
    patient,
}) {
    if (!patient?.email) return;

    const newStart = formatDateTimeIST(appointment.slotStartIso);
    const newEnd = formatDateTimeIST(appointment.slotEndIso);

    const newName = displayPersonName(newDoctor.name);
    const oldName = displayPersonName(oldDoctor?.name) || "N/A";
    const subject = `Your appointment has been reassigned to ${newName}`;

    const detailsHtml = `
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 38%;">Previous Resource</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; text-decoration: line-through;">${oldName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">New Resource</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600;">${newName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Time</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${newStart} – ${newEnd}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: 600; color: #475569;">Status</td>
        <td style="padding: 8px 0;">
          <span style="background-color: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 9999px; font-size: 12px; font-weight: 600; display: inline-block;">
            ${appointment.status || "Scheduled"}
          </span>
        </td>
      </tr>
    </table>
  `;

    const html = baseEmailTemplate({
        title: "Your appointment resource person has changed",
        intro: `Dear ${patient.name},<br/>Your appointment has been reassigned to a different resource person. Please review the updated details below.`,
        detailsHtml,
    });

    await sendMail(patient.email, subject, html);
}

// 5) Generic status change (e.g. No Show, Completed)
async function sendAppointmentStatusChangedEmail({
    appointment,
    doctor,
    patient,
    previousStatus,
    newStatus,
    changedByRole,
}) {
    if (!patient?.email) return;

    const when = formatDateTimeIST(appointment.slotStartIso);
    const who = formatUpdatedByLabel(changedByRole);

    const subject = `Appointment status updated: ${newStatus}`;

    const resourceName = displayPersonName(doctor.name);

    const detailsHtml = `
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 35%;">Resource Person</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${resourceName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Date & Time</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${when}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Previous Status</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">${previousStatus}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Current Status</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">
          <span style="background-color: #dcfce7; color: #15803d; padding: 2px 8px; border-radius: 9999px; font-size: 12px; font-weight: 600; display: inline-block;">
            ${newStatus}
          </span>
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0 0 0; font-weight: 600; color: #475569;">Updated By</td>
        <td style="padding: 10px 0 0 0; color: #64748b; font-weight: 500;">${who}</td>
      </tr>
    </table>
  `;

    const introText =
        newStatus === "No Show"
            ? `Dear ${patient.name},<br/>This appointment has been marked as <strong>No Show</strong>. If this is not correct, please contact us at india.lumos@gmail.com.`
            : `Dear ${patient.name},<br/>The status of your appointment has been updated.`;

    const html = baseEmailTemplate({
        title: `Appointment status updated (${newStatus})`,
        intro: introText,
        detailsHtml,
    });

    await sendMail(patient.email, subject, html);
}

// 6) Welcome email with temporary credentials
async function sendWelcomeEmail({ name, email, password, role }) {
    if (!email || !password) return false;

    const roleLabel = formatAccountRoleLabel(role);
    const subject = `Welcome to LUMOS Appointments - Your Account Credentials`;

    const detailsHtml = `
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 35%;">Account Type</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${roleLabel}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Username</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${email}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: 600; color: #475569;">Temporary Password</td>
        <td style="padding: 8px 0;">
          <code style="background-color: #f1f5f9; color: #0f172a; padding: 4px 8px; border-radius: 6px; font-size: 14px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; border: 1px solid #e2e8f0; font-weight: 600;">${password}</code>
        </td>
      </tr>
    </table>
    <div style="margin-top: 20px; background-color: #fffbeb; border: 1px solid #fef3c7; border-radius: 8px; padding: 12px 16px;">
      <p style="margin: 0 0 4px 0; font-size: 12px; color: #b45309; font-weight: 700;">Important Security Step:</p>
      <p style="margin: 0; font-size: 12px; color: #d97706; line-height: 1.5;">
        Please log in using these temporary credentials and update your password immediately in your profile settings. You can also sign in with Google using this same email address.
      </p>
    </div>
  `;

    const html = baseEmailTemplate({
        title: `Welcome to LUMOS Appointments, ${name}!`,
        intro: `Your account has been created by the administrator. Use the username and password below to sign in.`,
        detailsHtml,
    });

    return sendMail(email, subject, html);
}

// 7) Password changed by administrator email notification
async function sendPasswordChangedEmail({ name, email, newPassword, changerRole }) {
    if (!email) return;

    const subject = `Your LUMOS Appointments password has been updated`;

    const detailsHtml = `
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569; width: 35%;">Name</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${name}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #475569;">Login Email</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${email}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: 600; color: #475569;">Updated Password</td>
        <td style="padding: 8px 0;">
          <code style="background-color: #f1f5f9; color: #0f172a; padding: 4px 8px; border-radius: 6px; font-size: 14px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; border: 1px solid #e2e8f0; font-weight: 600;">${newPassword}</code>
        </td>
      </tr>
    </table>
    <div style="margin-top: 20px; background-color: #fef2f2; border: 1px solid #fee2e2; border-radius: 8px; padding: 12px 16px;">
      <p style="margin: 0 0 4px 0; font-size: 12px; color: #b91c1c; font-weight: 700;">Security Notice:</p>
      <p style="margin: 0; font-size: 12px; color: #c2410c; line-height: 1.5;">
        Your password was updated by the administrator (${changerRole === 'super_admin' ? 'Super Admin' : 'Admin'}). If you did not authorize or expect this change, please contact <a href="mailto:india.lumos@gmail.com" style="color: #b91c1c; text-decoration: underline; font-weight: 600;">india.lumos@gmail.com</a> immediately.
      </p>
    </div>
  `;

    const html = baseEmailTemplate({
        title: `Password Updated Successfully`,
        intro: `Hello ${name},<br/>Your login password has been updated by the administrator. Please use the updated password below to log in.`,
        detailsHtml,
    });

    await sendMail(email, subject, html);
}

// 8) Appointment Reminder (sent 1 hour before the event)
async function sendAppointmentReminderEmail({ appointment, doctor, patient, reminderType = '1hour' }) {
    const start = formatDateTimeIST(appointment.slotStartIso);
    const resourceName = displayPersonName(doctor?.name);
    const patientName = patient?.name || "Client";
    const detailsHtml = buildBookedAppointmentDetailsHtml({
        appointment,
        doctor,
        patient,
    });

    const sentTo = new Set();
    const jobs = [];

    const queueMail = (email, subject, html) => {
        const key = String(email || "").trim().toLowerCase();
        if (!key || sentTo.has(key)) return;
        sentTo.add(key);
        jobs.push({ email, subject, html });
    };

    const timeframeText = reminderType === '1day' ? 'tomorrow' : 'in 1 hour';

    if (patient?.email) {
        queueMail(
            patient.email,
            `Reminder: Appointment with ${resourceName} ${timeframeText}`,
            baseEmailTemplate({
                title: "Upcoming Appointment Reminder",
                intro: `Dear ${patientName},<br/>This is a reminder that your appointment with ${resourceName} is scheduled ${timeframeText}.`,
                detailsHtml,
            })
        );
    }

    const docEmail = getDoctorNotificationEmail(doctor);
    if (docEmail) {
        queueMail(
            docEmail,
            `Reminder: Appointment with ${patientName} ${timeframeText}`,
            baseEmailTemplate({
                title: "Upcoming Appointment Reminder",
                intro: `Dear ${resourceName},<br/>This is a reminder that you have an upcoming appointment with ${patientName} ${timeframeText}.`,
                detailsHtml,
            })
        );
    }

    if (jobs.length === 0) return { sent: 0, failed: 0 };

    let sent = 0;
    let failed = 0;
    for (const job of jobs) {
        const ok = await sendMailWithRetry(job.email, job.subject, job.html);
        if (ok) sent += 1;
        else failed += 1;
    }
    return { sent, failed };
}

function getEmailConfigStatus() {
    const gmailReady = !!(
        process.env.GMAIL_REFRESH_TOKEN &&
        process.env.GOOGLE_CLIENT_ID &&
        process.env.GOOGLE_CLIENT_SECRET
    );
    const smtpReady = !!(
        process.env.SMTP_HOST &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS
    );

    return {
        canSend: gmailReady || smtpReady,
        gmailApi: gmailReady ? "configured" : "missing_credentials",
        smtp: smtpReady ? "configured" : "not_configured",
        from: process.env.SMTP_FROM || process.env.SMTP_USER || null,
        frontendUrl: (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, ""),
    };
}

module.exports = {
    sendAppointmentBookedEmail,
    sendAppointmentCancelledEmail,
    sendAppointmentRescheduledEmail,
    sendAppointmentReassignedEmail,
    sendAppointmentStatusChangedEmail,
    sendWelcomeEmail,
    sendPasswordChangedEmail,
    sendAppointmentReminderEmail,
    getEmailConfigStatus,
};


