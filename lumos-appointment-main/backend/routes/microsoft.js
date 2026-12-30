const express = require('express');
const router = express.Router();
const microsoftCalendarService = require('../services/microsoftCalendar');
const Doctor = require('../modal/Doctor');
const Patient = require('../modal/Patient');
const Admin = require('../modal/Admin');
const jwt = require('jsonwebtoken');

// ========== AUTHENTICATE MIDDLEWARE ==========
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
};

const getUserModel = (userType) => {
  switch (userType) {
    case 'doctor': return Doctor;
    case 'patient': return Patient;
    case 'admin':
    case 'super_admin': return Admin;
    default: throw new Error('Invalid user type');
  }
};

const getMicrosoftRedirectUri = (req) => {
  const host = req?.headers?.host || '';
  const referer = req?.headers?.referer || '';
  const isLocal = host.includes('localhost') || host.includes('127.0.0.1') || referer.includes('localhost') || referer.includes('127.0.0.1');

  if (isLocal) {
    return 'http://localhost:5000/api/microsoft/callback';
  }
  return process.env.MICROSOFT_REDIRECT_URI || `${process.env.BACKEND_URL}/api/microsoft/callback`;
};

const getFrontendUrl = (req) => {
  const host = req?.headers?.host || '';
  const referer = req?.headers?.referer || '';
  const isLocal = host.includes('localhost') || host.includes('127.0.0.1') || referer.includes('localhost') || referer.includes('127.0.0.1');

  if (isLocal) {
    return 'http://localhost:5173';
  }
  return (process.env.FRONTEND_URL || 'https://lumos-appointment.pages.dev').replace(/\/$/, '');
};

// ========== GET LOGIN AUTHORIZATION URL ==========
router.get('/login-auth', (req, res) => {
  try {
    const userType = req.query.type || 'doctor';
    const scopes = 'openid profile offline_access Calendars.ReadWrite User.Read';
    const redirectUri = encodeURIComponent(getMicrosoftRedirectUri(req));
    const state = encodeURIComponent(JSON.stringify({ isLogin: true, userType }));
    const authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${process.env.Application_ID}&response_type=code&redirect_uri=${redirectUri}&response_mode=query&scope=${encodeURIComponent(scopes)}&state=${state}&prompt=consent`;

    res.json({
      success: true,
      data: { authUrl },
      message: 'Microsoft login URL generated'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== GET AUTHORIZATION URL ==========
router.get('/auth', authenticate, (req, res) => {
  try {
    const { id, type } = req.user;
    const authUrl = microsoftCalendarService.getAuthUrl(id, type, getMicrosoftRedirectUri(req));
    
    res.json({
      success: true,
      data: { authUrl },
      message: 'Authorization URL generated'
    });
  } catch (error) {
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

    if (error) {
      return res.send(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Connection Failed</title>
            <style>
              body { font-family: system-ui; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: linear-gradient(135deg, #2b5797 0%, #1e3a8a 100%); margin: 0; }
              .container { background: white; padding: 3rem; border-radius: 1.5rem; box-shadow: 0 25px 60px rgba(0,0,0,0.3); text-align: center; max-width: 500px; }
              h1 { color: #dc2626; margin-bottom: 1rem; font-size: 2rem; }
              p { color: #6b7280; line-height: 1.6; }
              button { background: #0078d4; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; cursor: pointer; margin-top: 1.5rem; transition: background 0.2s; }
              button:hover { background: #005a9e; }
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
                  window.opener.postMessage({ type: 'MICROSOFT_CALENDAR_ERROR', error: 'access_denied' }, '*');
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

    const stateData = JSON.parse(decodeURIComponent(state));
    const { userId, userType, isLogin } = stateData;

    if (isLogin) {
      const tokens = await microsoftCalendarService.exchangeCodeForTokens(code);
      const userEmail = await microsoftCalendarService.getUserEmail(tokens.access_token);

      let user = await Admin.findOne({ email: userEmail.toLowerCase() });
      let type = 'admin';
      if (!user) {
        user = await Doctor.findOne({
          $or: [
            { email: userEmail.toLowerCase() },
            { gmail: userEmail.toLowerCase() },
            { outlook: userEmail.toLowerCase() }
          ]
        });
        type = 'doctor';
      }
      if (!user) {
        user = await Patient.findOne({ email: userEmail.toLowerCase() });
        type = 'patient';
      }

      if (!user) {
        const frontendUrl = getFrontendUrl(req);
        return res.redirect(`${frontendUrl}/login?error=oauth_verify_failed&message=${encodeURIComponent('No account found with this Microsoft email. Please register or contact support.')}`);
      }

      const oldRefreshToken = user.microsoftCalendar?.refreshToken;
      user.microsoftCalendar = {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token || oldRefreshToken,
        expiryDate: Date.now() + tokens.expires_in * 1000,
        tokenExpiry: new Date(Date.now() + tokens.expires_in * 1000),
        scope: tokens.scope,
        tokenType: tokens.token_type,
        email: userEmail,
        isConnected: true,
        connectedAt: new Date()
      };
      await user.save();

      const token = jwt.sign(
        {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          type: type,
          role: user.role || type,
          userType: type,
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      const frontendUrl = getFrontendUrl(req);
      const q = new URLSearchParams({
        token,
        type: String(type),
      });
      return res.redirect(`${frontendUrl}/auth/callback?${q.toString()}`);
    }

    const tokens = await microsoftCalendarService.exchangeCodeForTokens(code);
    const userEmail = await microsoftCalendarService.getUserEmail(tokens.access_token);

    const UserModel = getUserModel(userType);
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).send('<h1>User not found</h1>');
    }

    const oldRefreshToken = user.microsoftCalendar?.refreshToken;
    user.microsoftCalendar = {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token || oldRefreshToken,
      expiryDate: Date.now() + tokens.expires_in * 1000,
      tokenExpiry: new Date(Date.now() + tokens.expires_in * 1000),
      scope: tokens.scope,
      tokenType: tokens.token_type,
      email: userEmail,
      isConnected: true,
      connectedAt: new Date()
    };

    await user.save();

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
              background: linear-gradient(135deg, #2b5797 0%, #1e3a8a 100%); 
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
              box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
            }
            .checkmark svg { 
              width: 50px; 
              height: 50px; 
              stroke: white; 
              stroke-width: 3; 
              fill: none;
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
              color: #0078d4; 
              font-weight: 600; 
              background: #f3f2f1;
              padding: 10px 20px;
              border-radius: 8px;
              display: inline-block;
              margin: 1rem 0;
            }
            .info { 
              background: #f3f2f1; 
              border-left: 4px solid #0078d4; 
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
                <polyline points="10,26 20,36 42,14" stroke="white" stroke-width="4" fill="none" />
              </svg>
            </div>
            <h1>✅ Outlook Connected!</h1>
            <p>Your Microsoft Calendar has been successfully linked.</p>
            <div class="email">📧 ${userEmail}</div>
            <div class="info">
              <p class="info-title">🎉 Integration Active:</p>
              <ul class="info-list">
                <li><strong>Auto-Sync:</strong> New appointments sync instantly</li>
                <li><strong>Teams Meetings:</strong> Video links created automatically</li>
                <li><strong>Privacy:</strong> Only Lumos appointments are synced</li>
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
                    type: 'MICROSOFT_CALENDAR_CONNECTED',
                    email: '${userEmail}'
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
    console.error('❌ Microsoft calendar callback error:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html>
        <head><title>Connection Error</title></head>
        <body style="font-family: system-ui; text-align: center; padding: 3rem; background: #f3f4f6;">
          <div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 500px; margin: 0 auto; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
            <h1 style="color: #dc2626; margin-bottom: 1rem;">❌ Connection Failed</h1>
            <p style="color: #6b7280; margin-bottom: 1.5rem;">${error.message || 'Unknown error'}</p>
            <button onclick="window.close()" style="background: #0078d4; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 1rem;">Close Window</button>
          </div>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'MICROSOFT_CALENDAR_ERROR', error: ${JSON.stringify(error.message)} }, '*');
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

    const UserModel = getUserModel(type);
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const isConnected = !!(user.microsoftCalendar?.accessToken && user.microsoftCalendar?.refreshToken);

    res.json({
      success: true,
      data: {
        isConnected,
        email: user.microsoftCalendar?.email || null,
        connectedAt: user.microsoftCalendar?.connectedAt || null,
        preferredVideoProvider: user.preferredVideoProvider || 'google_meet',
        customTeamsMeetingLink: user.customTeamsMeetingLink || ''
      }
    });
  } catch (error) {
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

    const UserModel = getUserModel(type);
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.microsoftCalendar = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Microsoft Calendar disconnected successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== UPDATE PREFERRED VIDEO PROVIDER ==========
router.put('/preference', authenticate, async (req, res) => {
  try {
    const { id, type } = req.user;
    const { preferredVideoProvider, customTeamsMeetingLink } = req.body;

    if (!['google_meet', 'microsoft_teams'].includes(preferredVideoProvider)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid meeting provider selection'
      });
    }

    const updateData = { preferredVideoProvider };
    if (typeof customTeamsMeetingLink === 'string') {
      updateData.customTeamsMeetingLink = customTeamsMeetingLink.trim();
    }

    const UserModel = getUserModel(type);
    const user = await UserModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    res.json({
      success: true,
      data: {
        preferredVideoProvider: user.preferredVideoProvider,
        customTeamsMeetingLink: user.customTeamsMeetingLink || ''
      },
      message: 'Preferred meeting provider updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;


