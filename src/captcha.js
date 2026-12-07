// Cloudflare Turnstile for the email sign-in forms (game and admin), only when a site key is configured
// (supabaseConfig.js). The Supabase project's CAPTCHA protection (Auth > Bot and Abuse Protection) covers both.
import { TURNSTILE_KEY } from './supabaseConfig.js';
export { TURNSTILE_KEY };

/**
 * Draw the widget into `el`; returns () => the latest token ('' until it passes). The script is only fetched here.
 * onFail(): the script did not load, so mounting again later is worth a try.
 */
export function mountCaptcha(el, key = TURNSTILE_KEY, onFail = () => {}) {
  let token = '', id = null;
  if (!key) return Object.assign(() => '', { reset() {} });
  const render = () => { id = window.turnstile.render(el, { sitekey: key, theme: 'dark', size: 'flexible', callback: (t) => { token = t; }, 'expired-callback': () => { token = ''; } }); };
  if (window.turnstile) render();
  else {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = render;
    script.onerror = () => { script.remove(); onFail(); };
    document.head.append(script);
  }
  return Object.assign(() => token, { reset() { token = ''; if (id != null) window.turnstile.reset(id); } }); // a token works once
}
