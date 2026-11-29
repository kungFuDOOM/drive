// Cloudflare Turnstile for the sign-in form, only in builds with VITE_TURNSTILE_SITE_KEY set. Needed if the
// Supabase project has CAPTCHA protection on (Auth > Bot and Abuse Protection), which covers email links too.
export const TURNSTILE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

/** Draw the widget into `el`; returns () => the latest token ('' until it passes). */
export function mountCaptcha(el, key = TURNSTILE_KEY) {
  let token = '', id = null;
  if (!key) return Object.assign(() => '', { reset() {} });
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.onload = () => { id = window.turnstile.render(el, { sitekey: key, theme: 'dark', callback: (t) => { token = t; }, 'expired-callback': () => { token = ''; } }); };
  document.head.append(script);
  return Object.assign(() => token, { reset() { token = ''; if (id != null) window.turnstile.reset(id); } }); // a token works once
}
