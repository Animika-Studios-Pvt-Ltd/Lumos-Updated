const BACKEND = (import.meta.env.VITE_API_URL || "").replace(
  /\/$/,
  ""
);

/** Lumos orange — initials avatar background (navbar profile, etc.) */
export const LUMOS_AVATAR_BG = "f47526";

/** Fallback when no image path — never relies on missing /avatar-placeholder.png */
export function initialsAvatarUrl(name = "User", size = 400) {
  const label = String(name || "User").trim() || "User";
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "U";
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    initials
  )}&background=${LUMOS_AVATAR_BG}&color=fff&size=${size}&bold=true`;
}

export function isGeneratedAvatarUrl(path) {
  if (!path || typeof path !== "string") return false;
  return path.includes("ui-avatars.com");
}

/** Google / Gmail OAuth profile photos — not shown for resource persons. */
export function isGoogleOAuthProfileUrl(path) {
  if (!path || typeof path !== "string") return false;
  const p = path.trim().toLowerCase();
  return (
    p.includes("googleusercontent.com") ||
    p.includes("ggpht.com") ||
    p.includes("lh3.google") ||
    /google\.[a-z.]+\/a\//.test(p)
  );
}

/** True when user uploaded a real photo (not auto-generated initials URL). */
export function hasRealProfilePhoto(path) {
  if (!path || typeof path !== "string") return false;
  const p = path.trim();
  return Boolean(
    p &&
      !isGeneratedAvatarUrl(p) &&
      !p.includes("avatar-placeholder") &&
      !isGoogleOAuthProfileUrl(p)
  );
}

/**
 * Resolve profile/doctor image for <img src>.
 * Regenerates ui-avatars URLs with Lumos orange (DB may still store purple 4f46e5).
 */
export function getImageUrl(path, fallbackName = "User") {
  const p = typeof path === "string" ? path.trim() : "";
  if (!p || isGeneratedAvatarUrl(p) || isGoogleOAuthProfileUrl(p)) {
    return initialsAvatarUrl(fallbackName);
  }
  if (/^https?:\/\//i.test(p)) return p;
  if (p.startsWith("//")) return `https:${p}`;
  const normalized = p.startsWith("/") ? p : `/${p}`;
  return `${BACKEND}${normalized}`;
}
