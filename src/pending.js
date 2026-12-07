// The address a sign-in code was sent to, kept for an hour: iOS may reload the page while the code is being read
// from the mail. Storage is injected; each form has its own key.
const PENDING_MS = 60 * 60 * 1000;
export function savePending(storage, key, email, now = Date.now()) {
  try { storage.setItem(key, JSON.stringify({ email, at: now })); } catch { /* the code field still works until a reload */ }
}
export function readPending(storage, key, now = Date.now()) {
  try {
    const p = JSON.parse(storage.getItem(key));
    return p?.email && now - p.at < PENDING_MS ? p.email : '';
  } catch { return ''; }
}
export function clearPending(storage, key) {
  try { storage.removeItem(key); } catch { /* nothing to clear */ }
}
