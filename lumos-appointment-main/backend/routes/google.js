const express = require('express');
const { MEETING_CALENDAR_NAME } = require('../constants/appLabels');
const router = express.Router();
const googleCalendarService = require('../services/googleCalendar');
const Doctor = require('../modal/Doctor');
const Patient = require('../modal/Patient');
const Admin = require('../modal/Admin');
const jwt = require('jsonwebtoken');

// ========== AUTHENTICATE MIDDLEWARE ==========
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('❌ No valid Authorization header');
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log('✅ Token verified:', decoded.email, decoded.type);
    next();
  } catch (error) {
    console.log('❌ Token verification failed:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
};

// Helper to get user model
const getUserModel = (userType) => {
  switch (userType) {
    case 'doctor': return Doctor;
    case 'patient': return Patient;
    case 'admin':
    case 'super_admin': return Admin;
    default: throw new Error('Invalid user type');
  }
};

// ========== GET AUTHORIZATION URL ==========
router.get('/auth', authenticate, (req, res) => {
  try {
    const { id, type } = req.user;
    console.log('📋 Generating Google auth URL for:', { id, type });

    const authUrl = googleCalendarService.getAuthUrl(id, type);
    
    res.json({
      success: true,
      data: { authUrl },
      message: 'Authorization URL generated'
    });
  } catch (error) {
    console.error('❌ Error generating auth URL:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== OAUTH CALLBACK ==========
router.get('/callback', async (req, res) => {
  try {
    const { code, state, error } = req.query;

    console.log('📞 Google Calendar callback received');

    if (error) {
      console.error('❌ User denied calendar access:', error);
      return res.send(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Connection Failed</title>
            <style>
              body { font-family: system-ui; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); margin: 0; }
              .container { background: white; padding: 3rem; border-radius: 1.5rem; box-shadow: 0 25px 60px rgba(0,0,0,0.3); text-align: center; max-width: 500px; }
              h1 { color: #dc2626; margin-bottom: 1rem; font-size: 2rem; }
              p { color: #6b7280; line-height: 1.6; }
              button { background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; cursor: pointer; margin-top: 1.5rem; transition: background 0.2s; }
              button:hover { background: #2563eb; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>❌ Connection Failed</h1>
              <p>Calendar access is required to sync your appointments.</p>
              <button onclick="window.close()">Close Window</button>
            </div>
            <script>
              setTimeout(() => {
                if (window.opener) {
                  window.opener.postMessage({ type: 'CALENDAR_ERROR', error: 'access_denied' }, '*');
                }
                window.close();
              }, 2000);
            </script>
          </body>
        </html>
      `);
    }

    if (!code || !state) {
      return res.status(400).send('<h1>Invalid callback parameters</h1>');
    }

    const { userId, userType } = JSON.parse(decodeURIComponent(state));
    console.log('👤 Connecting calendar for user:', userId, 'type:', userType);

    // Exchange code for tokens
    const tokens = await googleCalendarService.exchangeCodeForTokens(code);
    console.log('🎫 Tokens received');

    // Get user email
    const userEmail = await googleCalendarService.getUserEmail(tokens.access_token);
    console.log('📧 Calendar email:', userEmail);

    // ✅ Create/get work calendar
    console.log('📅 Setting up work calendar...');
    const workCalendarId = await googleCalendarService.getOrCreateWorkCalendar(tokens);
    console.log('✅ Work calendar ID:', workCalendarId);

    // Save to database
    const UserModel = getUserModel(userType);
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).send('<h1>User not found</h1>');
    }

    user.googleCalendar = {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      expiryDate: tokens.expiry_date,
      tokenExpiry: new Date(tokens.expiry_date),
      scope: tokens.scope,
      tokenType: tokens.token_type,
      email: userEmail,
      calendarId: 'primary',
      workCalendarId: workCalendarId, // ✅ Store work calendar ID
      isConnected: true,
      connectedAt: new Date()
    };

    await user.save();
    console.log('✅ Calendar data saved to database');

    // Success page
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Calendar Connected</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
              display: flex; 
              justify-content: center; 
              align-items: center; 
              min-height: 100vh; 
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            }
            .container { 
              background: white; 
              padding: 3rem; 
              border-radius: 1.5rem; 
              box-shadow: 0 25px 70px rgba(0,0,0,0.3); 
              text-align: center; 
              max-width: 550px;
              animation: slideIn 0.5s ease-out;
            }
            @keyframes slideIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .checkmark { 
              width: 90px; 
              height: 90px; 
              background: linear-gradient(135deg, #10b981 0%, #059669 100%); 
              border-radius: 50%; 
              display: flex; 
              align-items: center; 
              justify-content: center; 
              margin: 0 auto 2rem; 
              animation: pop 0.5s ease-out 0.3s both;
              box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
            }
            @keyframes pop {
              0% { transform: scale(0); }
              50% { transform: scale(1.1); }
              100% { transform: scale(1); }
            }
            .checkmark svg { 
              width: 50px; 
              height: 50px; 
              stroke: white; 
              stroke-width: 3; 
              fill: none;
              stroke-dasharray: 100;
              stroke-dashoffset: 100;
              animation: draw 0.5s ease-out 0.5s forwards;
            }
            @keymarks draw {
              to { stroke-dashoffset: 0; }
            }
            h1 { 
              color: #111827; 
              margin-bottom: 1rem; 
              font-size: 2rem;
              font-weight: 700;
            }
            p { 
              color: #6b7280; 
              line-height: 1.8; 
              margin-bottom: 0.5rem;
            }
            .email { 
              color: #3b82f6; 
              font-weight: 600; 
              background: #eff6ff;
              padding: 10px 20px;
              border-radius: 8px;
              display: inline-block;
              margin: 1rem 0;
            }
            .calendar-name {
              background: linear-gradient(135deg, #10b981 0%, #059669 100%);
              color: white;
              padding: 12px 20px;
              border-radius: 10px;
              font-weight: 600;
              margin: 1rem 0;
              display: inline-block;
            }
            .info { 
              background: #f0f9ff; 
              border-left: 4px solid #3b82f6; 
              padding: 1.5rem; 
              margin-top: 1.5rem; 
              text-align: left;
              border-radius: 0.75rem;
            }
            .info-title {
              margin: 0 0 0.75rem 0; 
              color: #1f2937; 
              font-weight: 700;
              font-size: 1.1rem;
            }
            .info-list {
              margin: 0;
              padding-left: 1.5rem;
              color: #4b5563;
              line-height: 2;
            }
            .countdown {
              margin-top: 1.5rem;
              color: #9ca3af;
              font-size: 0.875rem;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="checkmark">
              <svg viewBox="0 0 52 52">
                <polyline points="10,26 20,36 42,14" />
              </svg>
            </div>
            <h1>✅ Calendar Connected!</h1>
            <p>Your work calendar has been successfully set up.</p>
            <div class="email">📧 ${userEmail}</div>
            <div class="calendar-name">📅 ${MEETING_CALENDAR_NAME}</div>
            <div class="info">
              <p class="info-title">🎉 What's Configured:</p>
              <ul class="info-list">
                <li><strong>Separate Work Calendar:</strong> Only Lumos meeting appointments sync here</li>
                <li><strong>Personal Privacy:</strong> Your personal events stay completely private</li>
                <li><strong>Auto-Sync:</strong> New appointments appear instantly</li>
                <li><strong>Smart Reminders:</strong> Email 1hr before, popup 15min before</li>
              </ul>
            </div>
            <div class="countdown">Closing in <span id="timer">4</span> seconds...</div>
          </div>
          <script>
            let count = 4;
            const timer = document.getElementById('timer');
            const countdown = setInterval(() => {
              count--;
              timer.textContent = count;
              if (count <= 0) {
                clearInterval(countdown);
                if (window.opener) {
                  window.opener.postMessage({ 
                    type: 'CALENDAR_CONNECTED',
                    calendarId: '${workCalendarId}'
                  }, '*');
                }
                window.close();
              }
            }, 1000);
          </script>
        </body>
      </html>
    `);

  } catch (error) {
    console.error('❌ Google calendar callback error:', error);
    const rawMsg = error?.message || 'Unknown error';
    const scopeHint =
      /insufficient authentication scopes/i.test(rawMsg)
        ? '<p style="color:#6b7280;font-size:14px;margin-top:12px;">Disconnect calendar (if connected), then connect again so Google can grant Calendar access. If it persists, enable <strong>Google Calendar API</strong> in Google Cloud Console for this OAuth client.</p>'
        : '';
    const safeMsg = String(rawMsg).replace(/</g, '&lt;').replace(/>/g, '&gt;');
    res.status(500).send(`
      <!DOCTYPE html>
      <html>
        <head><title>Connection Error</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 3rem; background: #f3f4f6;">
          <div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 500px; margin: 0 auto; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
            <h1 style="color: #dc2626; margin-bottom: 1rem;">❌ Connection Failed</h1>
            <p style="color: #6b7280; margin-bottom: 1.5rem;">${safeMsg}</p>
            ${scopeHint}
            <button onclick="window.close()" style="background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 1rem;">Close Window</button>
          </div>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'CALENDAR_ERROR', error: ${JSON.stringify(rawMsg)} }, '*');
            }
          </script>
        </body>
      </html>
    `);
  }
});

// ========== GET CONNECTION STATUS ==========
router.get('/status', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    console.log('🔍 Checking Google Calendar status for:', id);

    const UserModel = getUserModel(type);
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const isConnected = !!(user.googleCalendar?.accessToken && user.googleCalendar?.refreshToken);

    res.json({
      success: true,
      data: {
        isConnected,
        email: user.googleCalendar?.email || null,
        connectedAt: user.googleCalendar?.connectedAt || null,
        workCalendarId: user.googleCalendar?.workCalendarId || null,
        hasWorkCalendar: !!user.googleCalendar?.workCalendarId
      }
    });
  } catch (error) {
    console.error('❌ Error checking status:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== GET CALENDAR EVENTS ==========
router.get('/events', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    const { timeMin, timeMax, maxResults } = req.query;

    console.log('📅 Fetching work calendar events for:', id);

    const UserModel = getUserModel(type);
    const user = await UserModel.findById(id);

    if (!user || !user.googleCalendar?.accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Calendar not connected'
      });
    }

    const events = await googleCalendarService.getCalendarEvents(
      user.googleCalendar,
      {
        timeMin: timeMin || new Date().toISOString(),
        timeMax: timeMax || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        maxResults: parseInt(maxResults) || 50
      },
      id,
      type
    );

    console.log('✅ Returning', events.length, 'work appointments (personal events excluded)');

    res.json({
      success: true,
      data: { 
        events,
        calendarId: user.googleCalendar.workCalendarId || 'primary',
        isWorkCalendar: !!user.googleCalendar.workCalendarId
      },
      message: 'Work calendar events fetched successfully'
    });
  } catch (error) {
    console.error('❌ Error fetching events:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== DISCONNECT CALENDAR ==========
router.delete('/disconnect', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    console.log('🔌 Disconnecting calendar for:', id);

    const UserModel = getUserModel(type);
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.googleCalendar = undefined;
    await user.save();

    console.log('✅ Calendar disconnected (work calendar remains in Google)');

    res.json({
      success: true,
      message: `Calendar disconnected. Your "${MEETING_CALENDAR_NAME}" calendar remains in Google Calendar.`
    });
  } catch (error) {
    console.error('❌ Error disconnecting calendar:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== CREATE CALENDAR EVENT ==========
router.post('/event', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    const { patientId, appointmentData } = req.body;

    console.log('📝 Creating calendar event');

    const UserModel = getUserModel(type);
    const doctor = await UserModel.findById(id);

    if (!doctor || !doctor.googleCalendar?.accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Calendar not connected'
      });
    }

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Client not found'
      });
    }

    const result = await googleCalendarService.createAppointmentEvent(
      doctor,
      patient,
      appointmentData
    );

    if (result.success) {
      res.json({
        success: true,
        data: result,
        message: 'Appointment added to work calendar'
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.error
      });
    }
  } catch (error) {
    console.error('❌ Error creating event:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== UPDATE CALENDAR EVENT ==========
router.put('/event/:eventId', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    const { eventId } = req.params;
    const { appointmentData } = req.body;

    const UserModel = getUserModel(type);
    const doctor = await UserModel.findById(id);

    if (!doctor || !doctor.googleCalendar?.accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Calendar not connected'
      });
    }

    const result = await googleCalendarService.updateAppointmentEvent(
      doctor,
      eventId,
      appointmentData
    );

    if (result.success) {
      res.json({
        success: true,
        message: 'Work calendar event updated'
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.error
      });
    }
  } catch (error) {
    console.error('❌ Error updating event:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== DELETE CALENDAR EVENT ==========
router.delete('/event/:eventId', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    const { eventId } = req.params;

    const UserModel = getUserModel(type);
    const doctor = await UserModel.findById(id);

    if (!doctor || !doctor.googleCalendar?.accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Calendar not connected'
      });
    }

    const result = await googleCalendarService.deleteAppointmentEvent(doctor, eventId);

    if (result.success) {
      res.json({
        success: true,
        message: 'Appointment removed from work calendar'
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.error
      });
    }
  } catch (error) {
    console.error('❌ Error deleting event:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== DEBUG ENDPOINT ==========
router.get('/debug/calendar-data', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    const UserModel = getUserModel(type);
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      data: {
        hasCalendarData: !!user.googleCalendar,
        email: user.googleCalendar?.email,
        calendarId: user.googleCalendar?.calendarId,
        workCalendarId: user.googleCalendar?.workCalendarId,
        hasAccessToken: !!user.googleCalendar?.accessToken,
        hasRefreshToken: !!user.googleCalendar?.refreshToken,
        tokenExpiry: user.googleCalendar?.tokenExpiry,
        connectedAt: user.googleCalendar?.connectedAt
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
