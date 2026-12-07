// Sign-in and the admin check for admin.html. `sb` is a supabase-js client (a mock in tests). What is shown here
// is only convenience: every admin function checks the caller again in the database.
import * as pending from '../pending.js';

/** { state: 'signin' } | { state: 'denied', email } | { state: 'ok', email } | { state: 'error', email, error } */
export async function adminGate(sb) {
  const { data } = await sb.auth.getSession();
  const user = data?.session?.user;
  if (!user || user.is_anonymous) return { state: 'signin' };
  const email = user.email ?? '';
  const check = await sb.rpc('drive_is_admin');
  if (check.error) return { state: 'error', email, error: check.error.message };
  return { state: check.data === true ? 'ok' : 'denied', email };
}

/** A magic link, for accounts that already exist: this page never makes one. */
// The emailed link always returns to the live admin page, except when working locally.
export const adminRedirect = ({ hostname, origin, pathname }) =>
  ['localhost', '127.0.0.1', '[::1]'].includes(hostname) ? origin + pathname : 'https://drivegp.xyz/admin.html';

export const sendLink = (sb, email, redirectTo, captchaToken) => sb.auth.signInWithOtp({
  email, options: { shouldCreateUser: false, emailRedirectTo: redirectTo, ...(captchaToken ? { captchaToken } : {}) },
});

/** The code from the same email: signs in right here. A home-screen app on iOS can't use the link, which opens in Safari. */
export const verifyCode = (sb, email, code) => sb.auth.verifyOtp({ email, token: String(code).replace(/\s/g, ''), type: 'email' });

// The admin form's pending address (see ../pending.js).
const PENDING_KEY = 'drive.admin.pending';
export const savePending = (storage, email, now) => pending.savePending(storage, PENDING_KEY, email, now);
export const readPending = (storage, now) => pending.readPending(storage, PENDING_KEY, now);
export const clearPending = (storage) => pending.clearPending(storage, PENDING_KEY);
