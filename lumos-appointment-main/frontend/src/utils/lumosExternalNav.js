/** Remember app URL so Back from lumos.in can restore this page */
export function markLumosAppReturn() {
  try {
    sessionStorage.setItem("lumos-app-return", window.location.href);
  } catch {
    /* ignore */
  }
}

export function isPrimarySameTabClick(e) {
  return (
    !e.defaultPrevented &&
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  );
}
