const fs = require('fs');
const path = require('path');

const WEBSITE_ROOT = path.resolve(__dirname, '../website');
const FRONTEND_DIST = path.resolve(__dirname, '../frontend/dist');

const SPA_PREFIXES = [
  '/login',
  '/auth',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/admin',
  '/client',
  '/resourceperson',
  '/doctor',
  '/patient',
  '/book',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json',
};

function isSpaPath(pathname) {
  return SPA_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function safeJoin(root, requestPath) {
  const resolved = path.resolve(root, `.${requestPath}`);
  const rootResolved = path.resolve(root);
  if (resolved !== rootResolved && !resolved.startsWith(rootResolved + path.sep)) {
    return null;
  }
  return resolved;
}

function existingFile(filePath) {
  try {
    return fs.statSync(filePath).isFile() ? filePath : null;
  } catch {
    return null;
  }
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  res.sendFile(filePath);
}

function resolveWebsiteFile(pathname) {
  if (pathname === '/' || pathname === '/index.html') {
    return existingFile(path.join(WEBSITE_ROOT, 'index.html'));
  }

  const direct = safeJoin(WEBSITE_ROOT, pathname);
  if (direct && existingFile(direct)) return direct;

  if (!path.extname(pathname)) {
    const htmlPath = safeJoin(WEBSITE_ROOT, `${pathname.replace(/\/$/, '')}.html`);
    if (htmlPath && existingFile(htmlPath)) return htmlPath;
  }

  return null;
}

function canServeMergedApp() {
  return (
    existingFile(path.join(FRONTEND_DIST, 'index.html')) &&
    existingFile(path.join(WEBSITE_ROOT, 'index.html'))
  );
}

function attachMergedApp(app) {
  if (process.env.SERVE_APP !== 'true' || !canServeMergedApp()) {
    return false;
  }

  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const pathname = decodeURIComponent((req.path || '/').split('?')[0]);

    if (pathname.length > 1 && pathname.endsWith('/')) {
      res.redirect(302, pathname.slice(0, -1));
      return;
    }

    if (isSpaPath(pathname)) {
      const distFile = safeJoin(FRONTEND_DIST, pathname);
      if (distFile && existingFile(distFile)) {
        sendFile(res, distFile);
        return;
      }
      sendFile(res, path.join(FRONTEND_DIST, 'index.html'));
      return;
    }

    const distAsset = safeJoin(FRONTEND_DIST, pathname);
    if (distAsset && existingFile(distAsset) && path.extname(pathname)) {
      sendFile(res, distAsset);
      return;
    }

    const websiteFile = resolveWebsiteFile(pathname);
    if (websiteFile) {
      sendFile(res, websiteFile);
      return;
    }

    next();
  });

  return true;
}

module.exports = {
  attachMergedApp,
  canServeMergedApp,
};
