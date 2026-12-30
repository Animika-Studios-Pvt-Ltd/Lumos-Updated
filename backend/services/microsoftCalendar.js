// services/microsoftCalendar.js
const axios = require('axios');
const Doctor = require('../modal/Doctor');
const Patient = require('../modal/Patient');
const Admin = require('../modal/Admin');

function formatDateAndTimeRange(startIso, endIso) {
  try {
    const start = new Date(startIso);
    const end = new Date(endIso);

    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    });

    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    });

    const dateStr = dateFormatter.format(start);
    const timeStr = `${timeFormatter.format(start)} to ${timeFormatter.format(end)}`;

    return { dateStr, timeStr };
  } catch (e) {
    return { dateStr: startIso, timeStr: `${startIso} to ${endIso}` };
  }
}

function stripDrPrefix(name) {
  return String(name || '').replace(/^Dr\.?\s+/i, '').trim();
}

function normalizeClientDisplayName(name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) return 'Client';
  if (/^patient$/i.test(trimmed)) return 'Client';
  return trimmed;
}

function buildEventSummary(doctorDoc, patientDoc, status) {
  const patientName = normalizeClientDisplayName(patientDoc?.name);
  const doctorName = stripDrPrefix(doctorDoc?.name) || 'Resource person';
  const statusText = status ? `(${status}) •` : '';
  return `${statusText} ${doctorName} • ${patientName}`;
}

function buildEventDescription(appointmentData, doctorDoc, patientDoc) {
  const { symptoms, status, extraNote, slotStartIso, slotEndIso } = appointmentData || {};
  const patientName = normalizeClientDisplayName(patientDoc?.name);
  const doctorName = stripDrPrefix(doctorDoc?.name) || "Resource person";
  const { dateStr, timeStr } = formatDateAndTimeRange(slotStartIso, slotEndIso);

  return `
Appointment Details
--------------------------------------
Status: ${status || "Scheduled"}
Client: ${patientName}
Resource Person: ${doctorName}

Timing
--------------------------------------
Date: ${dateStr}
Time: ${timeStr}

Additional Information
--------------------------------------
Meeting Notes: ${symptoms || "Not provided"}
Notes: ${extraNote || "None"}

(Automatically synced from LUMOS)
  `.trim();
}

class MicrosoftCalendarService {
  getUserModel(userType) {
    switch (userType) {
      case 'doctor': return Doctor;
      case 'patient': return Patient;
      case 'admin':
      case 'super_admin': return Admin;
      default: throw new Error('Invalid user type');
    }
  }

  getAuthUrl(userId, userType, redirectUriOverride = null) {
    const scopes = 'openid profile offline_access Calendars.ReadWrite User.Read';
    const redirect = redirectUriOverride || process.env.MICROSOFT_REDIRECT_URI || 'http://localhost:5000/api/microsoft/callback';
    const redirectUri = encodeURIComponent(redirect);
    const state = encodeURIComponent(JSON.stringify({ userId, userType }));
    return `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${process.env.Application_ID}&response_type=code&redirect_uri=${redirectUri}&response_mode=query&scope=${encodeURIComponent(scopes)}&state=${state}&prompt=consent`;
  }

  async exchangeCodeForTokens(code) {
    const params = new URLSearchParams();
    params.append('client_id', process.env.Application_ID);
    params.append('scope', 'openid profile offline_access Calendars.ReadWrite User.Read');
    params.append('code', code);
    params.append('redirect_uri', process.env.MICROSOFT_REDIRECT_URI || 'http://localhost:5000/api/microsoft/callback');
    params.append('grant_type', 'authorization_code');
    params.append('client_secret', process.env.Client_secret_val);

    const res = await axios.post(
      'https://login.microsoftonline.com/common/oauth2/v2.0/token',
      params.toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    return res.data;
  }

  async getUserEmail(accessToken) {
    const res = await axios.get('https://graph.microsoft.com/v1.0/me', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    return res.data.mail || res.data.userPrincipalName;
  }

  async ensureAuthForUser(microsoftCalendarConfig, userDoc = null) {
    if (!microsoftCalendarConfig?.accessToken || !microsoftCalendarConfig?.refreshToken) {
      throw new Error('User has no Microsoft Calendar tokens');
    }

    const expiryRaw = microsoftCalendarConfig.tokenExpiry || microsoftCalendarConfig.expiryDate;
    const expiryMs = expiryRaw ? new Date(expiryRaw).getTime() : 0;
    const needsRefresh = !expiryMs || expiryMs <= Date.now() + 60_000;

    if (needsRefresh) {
      const params = new URLSearchParams();
      params.append('client_id', process.env.Application_ID);
      params.append('scope', 'openid profile offline_access Calendars.ReadWrite User.Read');
      params.append('refresh_token', microsoftCalendarConfig.refreshToken);
      params.append('grant_type', 'refresh_token');
      params.append('client_secret', process.env.Client_secret_val);

      const res = await axios.post(
        'https://login.microsoftonline.com/common/oauth2/v2.0/token',
        params.toString(),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
      );

      const tokens = res.data;
      microsoftCalendarConfig.accessToken = tokens.access_token;
      if (tokens.refresh_token) {
        microsoftCalendarConfig.refreshToken = tokens.refresh_token;
      }
      microsoftCalendarConfig.expiryDate = Date.now() + tokens.expires_in * 1000;
      microsoftCalendarConfig.tokenExpiry = new Date(Date.now() + tokens.expires_in * 1000);

      if (userDoc) {
        userDoc.microsoftCalendar = microsoftCalendarConfig;
        userDoc.markModified('microsoftCalendar');
        await userDoc.save();
      }
    }

    return microsoftCalendarConfig.accessToken;
  }

  async createAppointmentEvent(doctorDoc, patientDoc, appointmentData) {
    try {
      const mc = doctorDoc?.microsoftCalendar;
      if (!mc?.accessToken || !mc?.refreshToken) {
        return { success: false, error: 'Doctor Microsoft calendar not connected' };
      }

      const accessToken = await this.ensureAuthForUser(mc, doctorDoc);

      const startIso = new Date(appointmentData.slotStartIso).toISOString();
      const endIso = new Date(appointmentData.slotEndIso).toISOString();
      const status = appointmentData.status || 'Scheduled';
      const summary = buildEventSummary(doctorDoc, patientDoc, status);
      const description = buildEventDescription(appointmentData, doctorDoc, patientDoc);
      const includeVideoConference = appointmentData.includeVideoConference === true;

      const eventBody = {
        subject: summary,
        body: {
          contentType: 'text',
          content: description
        },
        start: {
          dateTime: startIso,
          timeZone: 'UTC'
        },
        end: {
          dateTime: endIso,
          timeZone: 'UTC'
        },
        isOnlineMeeting: includeVideoConference,
      };

      if (includeVideoConference) {
        eventBody.onlineMeetingProvider = 'teamsForBusiness';
      }

      if (patientDoc?.email) {
        eventBody.attendees = [
          {
            emailAddress: {
              address: patientDoc.email,
              name: patientDoc.name || 'Client'
            },
            type: 'required'
          }
        ];
      }

      const res = await axios.post(
        'https://graph.microsoft.com/v1.0/me/events',
        eventBody,
        { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
      );

      const meetLink = res.data.onlineMeeting?.joinUrl || res.data.onlineMeetingUrl || null;

      return {
        success: true,
        eventId: res.data.id,
        eventLink: res.data.webLink,
        meetLink
      };
    } catch (err) {
      console.error('❌ Microsoft createAppointmentEvent error:', err?.response?.data || err?.message || err);
      return { success: false, error: err?.response?.data?.error?.message || err?.message || String(err) };
    }
  }

  async updateAppointmentEvent(doctorDoc, eventId, appointmentData) {
    try {
      const mc = doctorDoc?.microsoftCalendar;
      if (!mc?.accessToken || !mc?.refreshToken || !eventId) {
        return { success: false, error: 'Calendar parameters invalid or unconnected' };
      }

      const accessToken = await this.ensureAuthForUser(mc, doctorDoc);

      const updateBody = {};
      const status = appointmentData.status || 'Scheduled';
      
      const pickPatientName = () => {
        if (appointmentData.patientName) {
          return normalizeClientDisplayName(appointmentData.patientName);
        }
        if (appointmentData.patientDoc?.name) {
          return normalizeClientDisplayName(appointmentData.patientDoc.name);
        }
        return 'Client';
      };

      const patientDoc = { name: pickPatientName(), email: appointmentData.patientEmail };
      updateBody.subject = buildEventSummary(doctorDoc, patientDoc, status);

      if (appointmentData.slotStartIso && appointmentData.slotEndIso) {
        updateBody.start = {
          dateTime: new Date(appointmentData.slotStartIso).toISOString(),
          timeZone: 'UTC'
        };
        updateBody.end = {
          dateTime: new Date(appointmentData.slotEndIso).toISOString(),
          timeZone: 'UTC'
        };
      }

      updateBody.body = {
        contentType: 'text',
        content: buildEventDescription(appointmentData, doctorDoc, patientDoc)
      };

      const res = await axios.patch(
        `https://graph.microsoft.com/v1.0/me/events/${eventId}`,
        updateBody,
        { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
      );

      const meetLink = res.data.onlineMeeting?.joinUrl || res.data.onlineMeetingUrl || null;

      return {
        success: true,
        eventId: res.data.id,
        eventLink: res.data.webLink,
        meetLink
      };
    } catch (err) {
      console.error('❌ Microsoft updateAppointmentEvent error:', err?.response?.data || err?.message || err);
      return { success: false, error: err?.response?.data?.error?.message || err?.message || String(err) };
    }
  }

  async deleteAppointmentEvent(doctorDoc, eventId) {
    try {
      const mc = doctorDoc?.microsoftCalendar;
      if (!mc?.accessToken || !mc?.refreshToken || !eventId) {
        return { success: false, error: 'Calendar parameters invalid or unconnected' };
      }

      const accessToken = await this.ensureAuthForUser(mc, doctorDoc);

      await axios.delete(
        `https://graph.microsoft.com/v1.0/me/events/${eventId}`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      return { success: true };
    } catch (err) {
      console.error('❌ Microsoft deleteAppointmentEvent error:', err?.response?.data || err?.message || err);
      return { success: false, error: err?.response?.data?.error?.message || err?.message || String(err) };
    }
  }

  async getBusyTimes(doctorDoc, startIso, endIso) {
    try {
      const mc = doctorDoc?.microsoftCalendar;
      if (!mc?.accessToken || !mc?.refreshToken) {
        return [];
      }

      const accessToken = await this.ensureAuthForUser(mc, doctorDoc);
      const email = mc.email || doctorDoc.email;

      const scheduleBody = {
        schedules: [email],
        startTime: {
          dateTime: new Date(startIso).toISOString(),
          timeZone: 'UTC'
        },
        endTime: {
          dateTime: new Date(endIso).toISOString(),
          timeZone: 'UTC'
        },
        availabilityViewInterval: 15
      };

      const res = await axios.post(
        'https://graph.microsoft.com/v1.0/me/calendar/getSchedule',
        scheduleBody,
        { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
      );

      const schedule = res.data?.value?.[0];
      const items = schedule?.scheduleItems || [];

      // Map schedule items to the standard format returned by Google (start and end as Date ISO strings)
      return items.map(item => ({
        start: new Date(item.start.dateTime).toISOString(),
        end: new Date(item.end.dateTime).toISOString()
      }));
    } catch (err) {
      console.error('❌ Microsoft getBusyTimes error:', err?.response?.data || err?.message || err);
      return [];
    }
  }
  async createBlockedSlotEvent(doctorDoc, blockedSlot, options = {}) {
    try {
      const mc = doctorDoc?.microsoftCalendar;
      if (!mc?.accessToken || !mc?.refreshToken) {
        return { success: false, error: 'Doctor Microsoft calendar not connected' };
      }
      const accessToken = await this.ensureAuthForUser(mc, doctorDoc);

      const startIso = new Date(blockedSlot.startTime).toISOString();
      const endIso = new Date(blockedSlot.endTime).toISOString();
      const summary = `(Blocked) - Resource person unavailable`;
      const description = `Blocked Slot: ${blockedSlot.reason || 'Not specified'}`;

      const eventBody = {
        subject: summary,
        body: {
          contentType: 'text',
          content: description
        },
        start: { dateTime: startIso, timeZone: 'UTC' },
        end: { dateTime: endIso, timeZone: 'UTC' },
        showAs: 'busy'
      };

      const res = await axios.post(
        'https://graph.microsoft.com/v1.0/me/events',
        eventBody,
        { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
      );

      return { success: true, eventId: res.data.id };
    } catch (err) {
      console.error('❌ Microsoft createBlockedSlotEvent error:', err?.response?.data || err?.message || err);
      return { success: false, error: err?.response?.data?.error?.message || err?.message || String(err) };
    }
  }

  async updateBlockedSlotEvent(doctorDoc, blockedSlotId, blockedSlot, options = {}) {
    return { success: true };
  }

  async deleteBlockedSlotEvent(doctorDoc, eventId) {
    return this.deleteAppointmentEvent(doctorDoc, eventId);
  }

  async getCalendarEvents(microsoftConfig, options = {}, userId, userType) {
    if (!microsoftConfig?.accessToken || !microsoftConfig?.refreshToken) {
      throw new Error('Microsoft Calendar not connected');
    }

    let userDoc = null;
    if (userId && userType) {
      const UserModel = this.getUserModel(userType);
      userDoc = await UserModel.findById(userId);
    }

    const accessToken = await this.ensureAuthForUser(microsoftConfig, userDoc);

    const timeMin = options.timeMin || new Date().toISOString();
    const timeMax = options.timeMax || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const maxResults = options.maxResults || 100;

    const res = await axios.get(
      `https://graph.microsoft.com/v1.0/me/calendarView?startDateTime=${encodeURIComponent(timeMin)}&endDateTime=${encodeURIComponent(timeMax)}&$top=${maxResults}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    return (res.data.value || []).map(event => ({
      id: event.id,
      summary: event.subject,
      description: event.body?.content || '',
      start: { dateTime: event.start?.dateTime },
      end: { dateTime: event.end?.dateTime },
      htmlLink: event.webLink,
      conferenceData: event.isOnlineMeeting ? {
        entryPoints: [{ entryPointType: 'video', uri: event.onlineMeeting?.joinUrl || event.onlineMeetingUrl }]
      } : null
    }));
  }
}

module.exports = new MicrosoftCalendarService();
