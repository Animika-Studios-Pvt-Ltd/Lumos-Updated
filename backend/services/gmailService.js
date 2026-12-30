const { google } = require('googleapis');

const {
  SMTP_FROM,
  SMTP_USER,
  GMAIL_REFRESH_TOKEN,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI
} = process.env;

let oauth2Client = null;
let gmail = null;

// Initialize Google APIs if Refresh Token and OAuth keys exist
if (GMAIL_REFRESH_TOKEN && GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
  console.log('✉️ Gmail Service: Initializing via Google OAuth (Gmail API)...');
  oauth2Client = new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI
  );

  oauth2Client.setCredentials({
    refresh_token: GMAIL_REFRESH_TOKEN
  });

  gmail = google.gmail({ version: 'v1', auth: oauth2Client });
  console.log('✉️ Gmail Service: Ready to send messages via OAuth2.');
} else {
  console.error('❌ Gmail Service Error: GMAIL_REFRESH_TOKEN, GOOGLE_CLIENT_ID, or GOOGLE_CLIENT_SECRET is missing in .env!');
}

function isRetryableGmailError(err) {
  const code = err?.code || err?.response?.status;
  const msg = String(err?.message || err || '').toLowerCase();
  return (
    code === 401 ||
    code === 429 ||
    code === 500 ||
    code === 503 ||
    msg.includes('rate') ||
    msg.includes('quota') ||
    msg.includes('backend') ||
    msg.includes('econnreset') ||
    msg.includes('etimedout')
  );
}

async function sendMail(to, subject, html, attempt = 1) {
  if (!gmail) {
    throw new Error('Gmail Service is not initialized. Please configure GMAIL_REFRESH_TOKEN and OAuth credentials in .env.');
  }

  const from = SMTP_FROM || SMTP_USER || 'no-reply@brains-appointment.com';

  try {
    await oauth2Client.getAccessToken();
    console.log(`✉️ Attempting to send email via Google Gmail API to ${to}...`);
    const message = [
      `To: ${to}`,
      `From: ${from}`,
      'Content-Type: text/html; charset=utf-8',
      'MIME-Version: 1.0',
      `Subject: ${subject}`,
      '',
      html
    ].join('\n');

    const encodedMessage = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage
      }
    });
    console.log(`✉️ Email successfully sent via Google Gmail API to ${to}`);
  } catch (apiError) {
    console.error('❌ Google Gmail API send failed:', apiError.message);
    if (attempt < 3 && isRetryableGmailError(apiError)) {
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
      return sendMail(to, subject, html, attempt + 1);
    }
    throw apiError;
  }
}

module.exports = { sendMail };