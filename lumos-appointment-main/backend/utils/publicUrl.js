/** Public backend origin (no trailing slash) — Railway, BACKEND_URL, or local dev. */
function getPublicBackendUrl() {
  if (process.env.BACKEND_URL) {
    return String(process.env.BACKEND_URL).replace(/\/$/, '');
  }
  if (process.env.RAILWAY_PUBLIC_DOMAIN) {
    return `https://${String(process.env.RAILWAY_PUBLIC_DOMAIN).replace(/\/$/, '')}`;
  }
  const port = process.env.PORT || 8000;
  return `http://localhost:${port}`;
}

module.exports = { getPublicBackendUrl };
