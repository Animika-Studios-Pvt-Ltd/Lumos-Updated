const fs = require('fs');
const path = require('path');

const FRONTEND_DIST = path.resolve(__dirname, '../frontend/dist');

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

function canServeMergedApp() {
  return Boolean(existingFile(path.join(FRONTEND_DIST, 'index.html')));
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

    if (pathname.startsWith('/api') || pathname === '/health') {
      next();
      return;
    }

    if (pathname.length > 1 && pathname.endsWith('/')) {
      res.redirect(302, pathname.slice(0, -1));
      return;
    }

    const distFile = safeJoin(FRONTEND_DIST, pathname);
    if (distFile && existingFile(distFile) && path.extname(pathname)) {
      sendFile(res, distFile);
      return;
    }

    sendFile(res, path.join(FRONTEND_DIST, 'index.html'));
  });

  return true;
}

module.exports = {
  attachMergedApp,
  canServeMergedApp,
};
