import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_ROOT = path.resolve(__dirname, "../website");

const SPA_PREFIXES = [
  "/login",
  "/auth",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/admin",
  "/client",
  "/resourceperson",
  "/doctor",
  "/patient",
  "/book",
];

const FRONTEND_PUBLIC_PATHS = new Set([
  "/favicon.jpg",
  "/manifest.json",
  "/sw.js",
  "/banner1.png",
  "/file.svg",
  "/globe.svg",
  "/next.svg",
  "/vercel.svg",
  "/window.svg",
  "/mirador-medium.ttf",
  "/roboto-light.ttf",
  "/roboto-regular.ttf",
  "/_redirects",
]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

function pathnameOf(url = "") {
  try {
    return decodeURIComponent(String(url).split("?")[0] || "/");
  } catch {
    return String(url).split("?")[0] || "/";
  }
}

function isSpaPath(pathname) {
  return SPA_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function isViteInternal(pathname) {
  return (
    pathname.startsWith("/@") ||
    pathname.startsWith("/src/") ||
    pathname.startsWith("/node_modules/") ||
    pathname.startsWith("/.vite") ||
    pathname.startsWith("/assets/")
  );
}

function isFrontendPublic(pathname) {
  return pathname.startsWith("/images/") || FRONTEND_PUBLIC_PATHS.has(pathname);
}

function safeWebsitePath(requestPath) {
  const resolved = path.resolve(WEBSITE_ROOT, `.${requestPath}`);
  const root = path.resolve(WEBSITE_ROOT);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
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

function resolveWebsiteFile(pathname) {
  if (pathname === "/" || pathname === "/index.html") {
    return existingFile(path.join(WEBSITE_ROOT, "index.html"));
  }

  const direct = safeWebsitePath(pathname);
  if (direct && existingFile(direct)) return direct;

  if (!path.extname(pathname)) {
    const htmlPath = safeWebsitePath(`${pathname.replace(/\/$/, "")}.html`);
    if (htmlPath && existingFile(htmlPath)) return htmlPath;
  }

  return null;
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
  fs.createReadStream(filePath).pipe(res);
}

function websiteMiddleware(req, res, next) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    next();
    return;
  }

  const originalPath = pathnameOf(req.originalUrl || req.url);
  const currentPath = pathnameOf(req.url);

  if (
    isViteInternal(currentPath) ||
    isFrontendPublic(currentPath) ||
    isSpaPath(originalPath) ||
    isSpaPath(currentPath)
  ) {
    next();
    return;
  }

  if (originalPath.length > 1 && originalPath.endsWith("/")) {
    res.statusCode = 302;
    res.setHeader("Location", originalPath.slice(0, -1));
    res.end();
    return;
  }

  const filePath = resolveWebsiteFile(originalPath);
  if (!filePath) {
    next();
    return;
  }

  if (req.method === "HEAD") {
    res.statusCode = 200;
    res.end();
    return;
  }

  sendFile(res, filePath);
}

export function lumosWebsitePlugin() {
  return {
    name: "lumos-website",
    configureServer(server) {
      server.middlewares.use(websiteMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(websiteMiddleware);
    },
  };
}
