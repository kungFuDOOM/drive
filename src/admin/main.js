// admin.html: the owner's Drive page (track tester, stats, a day's runs, action log). Not linked from the game.
// Sign-in is an email (a code to type here, or a link) to an existing account listed in drive_admins; the database
// checks every call (migration 20261129000000_drive_baseline.sql). The session has its own storage key, apart
// from the game, and stays on this device until sign-out.
import { createClient } from '@supabase/supabase-js';
import './admin.css';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../supabaseConfig.js';
import { ADMIN_AUTH_KEY } from '../daily/adminSession.js';
import { addDays, dayId } from '../daily/date.js';
import { esc } from '../html.js';
import { adminGate, adminRedirect, clearPending, readPending, savePending, sendLink, verifyCode } from './auth.js';
import { TURNSTILE_KEY, mountCaptcha } from '../captcha.js';
import { scheduleAhead, trackList } from './trackList.js';
import { tracksHtml, statsHtml, runsHtml, logHtml, siteHtml } from './view.js';
import { openVideoDialog } from './videoUi.js';

const root = document.querySelector('#admin');
const sb = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY,{ auth: { storageKey: ADMIN_AUTH_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

const shell = (inner) => { root.innerHTML = `<main><header><h1>DriveGP admin</h1><span data-who></span></header>${inner}</main>`; };
const signOutButton = () => root.querySelector('[data-out]')?.addEventListener('click', () => sb.auth.signOut().then(() => location.reload()));

function signIn() {
  shell(`<form data-form><p>Admins only. Enter your email and we'll send you a sign-in code and link.</p>
    <input type="email" name="email" required autocomplete="email" aria-label="Email"> <button class="btn" type="submit">Send email</button>
    <div data-captcha></div><p class="note" data-msg role="status"></p></form>
    <form data-code-form hidden><p><label for="code">Enter the code from the email</label></p>
    <input id="code" name="code" required inputmode="numeric" autocomplete="one-time-code"> <button class="btn" type="submit">Sign in</button>
    <p class="note" data-code-msg role="status"></p></form>`);
  const form = root.querySelector('[data-form]'), msg = root.querySelector('[data-msg]');
  const codeForm = root.querySelector('[data-code-form]'), codeMsg = root.querySelector('[data-code-msg]');
  const captcha = mountCaptcha(root.querySelector('[data-captcha]'));
  let sentTo = readPending(localStorage);
  if (sentTo) { form.elements.email.value = sentTo; codeForm.hidden = false; }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (TURNSTILE_KEY && !captcha()) { msg.textContent = 'Complete the bot check first.'; return; }
    const email = String(new FormData(form).get('email')).trim();
    const { error } = await sendLink(sb, email, adminRedirect(location), captcha());
    captcha.reset();
    msg.textContent = error ? `Couldn't send it: ${error.message}` : 'Check your email. Type the code below, or open the link to sign in in your browser.';
    if (error) return;
    sentTo = email;
    savePending(localStorage, email);
    codeForm.reset();
    codeForm.hidden = false;
    codeMsg.textContent = '';
  });
  codeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = codeForm.querySelector('button');
    button.disabled = true;
    codeMsg.textContent = 'Checking…';
    const { error } = await verifyCode(sb, sentTo, new FormData(codeForm).get('code'));
    if (!error) { location.reload(); return; }
    codeMsg.textContent = `Couldn't sign in: ${error.message}`;
    button.disabled = false;
  });
}

function dashboard(email) {
  const today = dayId(Date.now()), yesterday = addDays(today, -1);
  shell(`<nav><button data-tab="tracks">Tracks</button><button data-tab="stats">Stats</button><button data-tab="runs">Runs</button><button data-tab="log">Log</button><button data-tab="site">Site</button></nav>
    <div data-filter="stats"><label>Last <select data-days><option>7</option><option selected>30</option><option>90</option><option>365</option></select> days</label></div>
    <div data-filter="runs"><label>Day (Pacific) <input type="date" data-day value="${yesterday}" max="${addDays(today, 1)}"></label>
      <p class="note">Opens on yesterday. A day still takes late laps until 00:15 Pacific the next morning, so check again after that for the final list.</p></div>
    <section data-body></section>`);
  root.querySelector('[data-who]').innerHTML = `${esc(email)} <button class="btn" data-out>Sign out</button>`;
  signOutButton();
  const body = root.querySelector('[data-body]'), days = root.querySelector('[data-days]'), day = root.querySelector('[data-day]');
  const call = async (fn, args) => {
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw new Error(error.message);
    return data;
  };
  const list = trackList(today);
  let tab = 'tracks', ask = 0;
  const views = {
    tracks: async () => tracksHtml(await list),
    stats: async () => statsHtml(await call('drive_admin_stats', { p_days: Number(days.value) }), scheduleAhead(today), await names()),
    runs: async () => { const id = day.value || yesterday; return runsHtml(id, await call('drive_admin_runs', { p_day_id: id }), await names()); },
    log: async () => logHtml(await call('drive_admin_history', { p_limit: 100 })),
    site: async () => siteHtml((await call('drive_site_settings')).coin_ca),
  };
  const names = async () => new Map((await list).map((t) => [t.id, t.name]));
  async function show() {
    const mine = ++ask;
    for (const b of root.querySelectorAll('[data-tab]')) b.classList.toggle('on', b.dataset.tab === tab);
    for (const el of root.querySelectorAll('[data-filter]')) el.hidden = el.dataset.filter !== tab;
    body.innerHTML = '<p class="note">Loading…</p>';
    let html;
    try { html = await views[tab](); } catch (e) { html = `<p class="note">Couldn't load: ${esc(e.message)}</p>`; }
    if (mine === ask) body.innerHTML = html;
  }
  for (const b of root.querySelectorAll('[data-tab]')) b.addEventListener('click', () => { tab = b.dataset.tab; show(); });
  days.addEventListener('change', show);
  day.addEventListener('change', show);
  body.addEventListener('click', async (e) => {
    const site = e.target.closest('button[data-site]')?.dataset.site;
    if (site) {
      const input = body.querySelector('[data-ca]'), status = body.querySelector('[data-site-msg]');
      const value = site === 'save' ? input.value.trim() : '';
      if (site === 'save' && !value) { status.textContent = 'Enter an address, or use Clear to hide the line.'; return; }
      if (site === 'clear' && !confirm('Clear the community coin address? The line disappears from the home screen.')) return;
      for (const b of body.querySelectorAll('button[data-site]')) b.disabled = true;
      status.textContent = 'Saving…';
      try {
        await call('drive_admin_set_site_setting', { p_key: 'coin_ca', p_value: value });
        await show();
        const note = body.querySelector('[data-site-msg]');
        if (note) note.textContent = value ? 'Saved. The home screen now shows it.' : 'Cleared. The home screen line is hidden.';
      } catch (x) {
        status.textContent = `Didn't work: ${x.message}`;
        for (const b of body.querySelectorAll('button[data-site]')) b.disabled = false;
      }
      return;
    }
    const video = e.target.closest('button[data-video]')?.dataset.video; // the day the list on screen is for
    if (video) { openVideoDialog(video, () => call('drive_admin_day_paths', { p_day_id: video, p_run_id: null })); return; }
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const { act, run, name } = b.dataset;
    const question = { hide: `Hide this run by ${name} from the leaderboards and replays?`, restore: `Restore this run by ${name}?`, name: `Rename every run by this player (${name}) to "Driver"? This can't be undone here.` }[act];
    if (!confirm(question)) return;
    b.disabled = true;
    try {
      if (act === 'name') await call('drive_admin_reset_name', { p_run_id: Number(run) });
      else await call('drive_admin_set_hidden', { p_run_id: Number(run), p_hidden: act === 'hide' });
      await show();
    } catch (x) { alert(`Didn't work: ${x.message}`); b.disabled = false; }
  });
  show();
}

const gate = await adminGate(sb);
if (gate.state !== 'signin') clearPending(localStorage);
if (gate.state === 'signin') signIn();
else if (gate.state === 'ok') dashboard(gate.email);
else {
  shell(`<p class="note">${gate.state === 'denied' ? `${esc(gate.email || 'This account')} isn't an admin.` : `Couldn't check this account: ${esc(gate.error)}`}</p><button class="btn" data-out>Sign out</button>`);
  signOutButton();
}
