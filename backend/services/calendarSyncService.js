// services/calendarSyncService.js
const googleCalendarService = require('./googleCalendar');
const microsoftCalendarService = require('./microsoftCalendar');

class CalendarSyncService {
  /**
   * Helper to determine which provider to use based on doctor preference and connection status
   */
  getProvider(doctor) {
    const googleConnected = !!(doctor?.googleCalendar?.accessToken && doctor?.googleCalendar?.refreshToken);
    const microsoftConnected = !!(doctor?.microsoftCalendar?.accessToken && doctor?.microsoftCalendar?.refreshToken);

    const preference = doctor?.preferredVideoProvider || 'google_meet';

    if (preference === 'microsoft_teams' && microsoftConnected) {
      return { provider: 'microsoft', service: microsoftCalendarService };
    }
    if (preference === 'google_meet' && googleConnected) {
      return { provider: 'google', service: googleCalendarService };
    }

    // Fallbacks if preferred is not connected
    if (microsoftConnected) {
      return { provider: 'microsoft', service: microsoftCalendarService };
    }
    if (googleConnected) {
      return { provider: 'google', service: googleCalendarService };
    }

    return { provider: null, service: null };
  }

  async createAppointmentEvent(doctor, patient, appointmentData) {
    const { provider, service } = this.getProvider(doctor);
    if (!service) {
      return { success: false, error: 'No calendar connected for this doctor' };
    }

    const res = await service.createAppointmentEvent(doctor, patient, appointmentData);
    if (res.success) {
      let meetLink = res.meetLink;
      if (provider === 'microsoft' && !meetLink && doctor?.customTeamsMeetingLink) {
        meetLink = doctor.customTeamsMeetingLink;
      }

      // Fallback 1: Google Calendar if Microsoft Teams link is null and Google is connected for the doctor
      const googleConnected = !!(doctor?.googleCalendar?.accessToken && doctor?.googleCalendar?.refreshToken);
      if (provider === 'microsoft' && !meetLink && googleConnected) {
        console.log("⚠️ Microsoft Teams link generation returned null. Falling back to Google Calendar to generate Google Meet link...");
        const googleRes = await googleCalendarService.createAppointmentEvent(doctor, patient, appointmentData);
        if (googleRes.success) {
          // Clean up/delete the Microsoft event we just created so we don't have duplicate events on Outlook
          try {
            await service.deleteAppointmentEvent(doctor, res.eventId);
          } catch (delErr) {
            console.error("Failed to delete duplicate Microsoft event during fallback:", delErr);
          }
          return {
            success: true,
            provider: 'google',
            eventId: googleRes.eventId,
            eventLink: googleRes.eventLink,
            meetLink: googleRes.meetLink
          };
        }
      }

      // Fallback 2: General Clinic Google Calendar Meet Link if Teams link is still null
      if (provider === 'microsoft' && !meetLink) {
        console.log("⚠️ Microsoft Teams link generation returned null and Google is not connected. Attempting to generate Google Meet link via Clinic general account...");
        const generalMeetRes = await googleCalendarService.createGeneralGoogleMeetLink(appointmentData);
        if (generalMeetRes && generalMeetRes.meetLink) {
          meetLink = generalMeetRes.meetLink;
        }
      }

      return {
        success: true,
        provider,
        eventId: res.eventId,
        eventLink: res.webLink || res.eventLink,
        meetLink: meetLink
      };
    }
    return res;
  }

  async updateAppointmentEvent(doctor, eventId, appointmentData) {
    const { provider, service } = this.getProvider(doctor);
    if (!service) {
      return { success: false, error: 'No calendar connected for this doctor' };
    }

    const res = await service.updateAppointmentEvent(doctor, eventId, appointmentData);
    if (res.success) {
      let meetLink = res.meetLink;
      if (provider === 'microsoft' && !meetLink && doctor?.customTeamsMeetingLink) {
        meetLink = doctor.customTeamsMeetingLink;
      }
      return {
        success: true,
        provider,
        eventId: res.eventId,
        eventLink: res.eventLink,
        meetLink: meetLink
      };
    }
    return res;
  }

  async deleteAppointmentEvent(doctor, eventId) {
    const { service } = this.getProvider(doctor);
    if (!service) {
      return { success: false, error: 'No calendar connected for this doctor' };
    }

    return service.deleteAppointmentEvent(doctor, eventId);
  }

  async getBusyTimes(doctor, startIso, endIso) {
    const { service } = this.getProvider(doctor);
    if (!service) {
      return [];
    }

    return service.getBusyTimes(doctor, startIso, endIso);
  }

  async createBlockedSlotEvent(doctor, blockedSlot, options = {}) {
    const { service } = this.getProvider(doctor);
    if (service && typeof service.createBlockedSlotEvent === 'function') {
      return service.createBlockedSlotEvent(doctor, blockedSlot, options);
    }
    return { success: true };
  }

  async updateBlockedSlotEvent(doctor, blockedSlotId, blockedSlot, options = {}) {
    const { service } = this.getProvider(doctor);
    if (service && typeof service.updateBlockedSlotEvent === 'function') {
      return service.updateBlockedSlotEvent(doctor, blockedSlotId, blockedSlot, options);
    }
    return { success: true };
  }

  async deleteBlockedSlotEvent(doctor, eventId) {
    const { service } = this.getProvider(doctor);
    if (service && typeof service.deleteBlockedSlotEvent === 'function') {
      return service.deleteBlockedSlotEvent(doctor, eventId);
    }
    return { success: true };
  }

  async getCalendarEvents(calendarConfig, options = {}, userId, userType) {
    // Dynamically check provider
    const Doctor = require('../modal/Doctor');
    const doctor = await Doctor.findById(userId);
    const { service } = this.getProvider(doctor);
    if (!service) {
      throw new Error('No calendar connected');
    }

    return service.getCalendarEvents(calendarConfig, options, userId, userType);
  }
}

module.exports = new CalendarSyncService();



