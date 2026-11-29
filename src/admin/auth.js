// Sign-in and the admin check for admin.html. `sb` is a supabase-js client (a mock in tests). What is shown here
// is only convenience: every admin function checks the caller again in the database.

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
