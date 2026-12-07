// Optional sign-in (Discord, X or an emailed link) and the player's profile. Nothing here is needed to play: every failure leaves the game
// on this device's own id. `sb` is a supabase-js client (a mock in tests); the database decides who owns what.
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../supabaseConfig.js';
import { packLivery } from '../livery.js';
import { clearPending, readPending, savePending } from '../pending.js';

export const PLAYER_AUTH_KEY = 'drive.player.auth'; // supabase-js storage key, apart from the admin's and every save
export const PENDING_KEY = 'drive.player.pending';
const PROVIDER_OFF = /provider is not enabled|unsupported provider/i;

/** Every sign-in always returns to the live game, except when working locally. */
export const playerRedirect = ({ hostname, origin, pathname }) =>
  ['localhost', '127.0.0.1', '[::1]'].includes(hostname) ? origin + pathname : 'https://drivegp.xyz/';

const NO_PROVIDERS = Object.freeze({ discord: false, x: false, email: false });
const OAUTH = { discord: 'Discord', x: 'X' }; // 'x' is Supabase's OAuth 2.0 provider; the legacy 'twitter' one is never used

/**
 * The settings reply has no `x` entry (its `twitter` is the legacy provider), so ask sign-in itself: without following
 * it, the authorize address redirects when X is on and answers 400 when it is off.
 */
async function xRedirects(send, url) {
  try {
    const res = await send(`${url}/auth/v1/authorize?provider=x`, { redirect: 'manual', credentials: 'omit' });
    return res.type === 'opaqueredirect'; // all a browser shows of a redirect it was told not to follow
  } catch { return false; }
}

/**
 * Which sign-in methods are switched on for the project? Anything but a clear yes is no. No timeout: a slow reply only
 * keeps them hidden, and a wall-clock one can drop a good reply while the first load blocks the page (see api.js).
 */
export async function authProviders({ fetch: send = (...a) => globalThis.fetch(...a), url = SUPABASE_URL, key = SUPABASE_PUBLISHABLE_KEY } = {}) {
  try {
    const res = await send(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    const on = res.ok ? (await res.json())?.external : null;
    const x = typeof on?.x === 'boolean' ? on.x : !!on && await xRedirects(send, url);
    return { discord: on?.discord === true, x, email: on?.email === true };
  } catch { return NO_PROVIDERS; }
}

/** What to tell the player when a sign-in link was not sent. */
function linkError({ status, code = '', message = '', name = '' }) {
  if (status === 429 || /rate.?limit|security purposes/i.test(`${code} ${message}`)) return 'Too many sign-in emails. Wait a bit, then try again.';
  if (/captcha/i.test(`${code} ${message}`)) return 'The bot check failed. Try it again.';
  if (code === 'email_address_invalid' || /invalid.*email|email.*invalid|validate email/i.test(message)) return BAD_EMAIL;
  if (name === 'AuthRetryableFetchError' || status === 0) return 'Could not reach the sign-in service. Check your connection and try again.';
  return 'The sign-in link could not be sent. Try again later.';
}
const BAD_EMAIL = 'Enter a valid email address.';

/** What to tell the player when a typed code did not sign them in. */
function codeError({ status, name = '', message = '' }) {
  if (status === 429 || /rate.?limit/i.test(message)) return 'Too many tries. Wait a bit, then try again.';
  if (name === 'AuthRetryableFetchError' || status === 0) return 'Could not reach the sign-in service. Check your connection and try again.';
  return 'That code is wrong or has expired. Check it, or send a new email.';
}

/** Does this page load need the auth library: a saved sign-in, or a return from signing in? */
export function signInPending(storage, { search = '', hash = '' } = {}) {
  let saved = null;
  try { saved = storage?.getItem(PLAYER_AUTH_KEY); } catch { /* storage unavailable */ }
  return !!saved || /[?&](code|error_description)=/.test(search) || /[#&](access_token|error_description)=/.test(hash);
}

/** Downloaded only when someone signs in or already has. */
export async function makePlayerClient() {
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { storageKey: PLAYER_AUTH_KEY, persistSession: true, detectSessionInUrl: true, flowType: 'pkce' },
  });
}

/**
 * player: from loadPlayer. localLivery(): this device's own customization, or null if the car was never customized.
 * onIdentity(previousId): the player id changed. onLivery(livery): the profile's livery should be on the car.
 * onChange(): `state` changed. onSignedOut(): the player signed out here. storage: keeps the address awaiting a code.
 */
export function createAccount({ player, makeClient = makePlayerClient, checkProviders = authProviders, redirectTo, localLivery = () => null, onIdentity = () => {}, onLivery = () => {}, onChange = () => {}, onSignedOut = () => {}, storage = null }) {
  // discord, x, email: offered. sentTo: where a sign-in email has just gone. user: { email } while signed in.
  // ready: the profile is loaded (the claimed id is in use).
  const state = { ...NO_PROVIDERS, sentTo: readPending(storage, PENDING_KEY), sending: false, verifying: false, user: null, ready: false, error: '' };
  const refused = new Set(); // sign-in itself said these providers are off
  let client = null, loading = null;
  const sb = () => (client ||= Promise.resolve(makeClient()).catch((e) => { client = null; throw e; }));
  const set = (patch) => { Object.assign(state, patch); onChange(); };

  function refuse(...names) {
    for (const name of names) refused.add(name);
    set(Object.fromEntries(names.map((name) => [name, false])));
  }
  const offer = (on) => Object.fromEntries(Object.keys(NO_PROVIDERS).map((name) => [name, on[name] === true && !refused.has(name)]));
  /** Ask again just before signing in: the provider may have been switched off since the page loaded. */
  async function stillOn(name) {
    if ((await checkProviders())[name] === true) return true;
    set({ [name]: false });
    return false;
  }

  async function rpc(fn, args) {
    try {
      const { data, error } = await (await sb()).rpc(fn, args);
      return error ? { ok: false, error: error.message } : { ok: true, data };
    } catch { return { ok: false, error: 'offline' }; }
  }

  function changeId(change) {
    const before = player.id;
    change();
    if (player.id !== before) onIdentity(before);
  }

  async function claim() {
    try {
      const { data } = await (await sb()).auth.getSession();
      const user = data?.session?.user;
      if (!user || user.is_anonymous) { set({ user: null, ready: false }); return; }
      clearPending(storage, PENDING_KEY);
      set({ sentTo: '', user: { email: user.email ?? '' }, error: '' });
      const answer = await rpc('drive_claim_player', { p_player_id: player.id, p_name: player.name || null, p_livery: localLivery() });
      if (!answer.ok || !answer.data?.player_id) { set({ ready: false, error: 'Your profile could not be loaded. You can keep playing.' }); return; }
      changeId(() => player.useAccount(answer.data.player_id, answer.data.name));
      const livery = packLivery(answer.data.livery);
      if (livery) onLivery(livery);
      set({ ready: true });
    } catch { set({ error: 'Sign-in is unavailable right now. You can keep playing.' }); }
  }

  return {
    state,
    /** Find out which sign-in methods to offer, and pick up a sign-in if `pending` (see signInPending). */
    async init({ pending = false, returnError = '' } = {}) {
      const off = PROVIDER_OFF.test(returnError);
      if (off) refuse(...Object.keys(OAUTH)); // the return doesn't say which of them it was
      const offered = checkProviders().then((on) => {
        set({ ...offer(on), ...(returnError && !off ? { error: 'Sign-in did not finish. Try again.' } : {}) });
      });
      await Promise.all([offered, pending ? this.load() : null]);
    },
    /** Ask again while something is not offered: one failed request must not hide it for the whole visit. */
    async checkProvider() {
      if (Object.keys(NO_PROVIDERS).every((name) => state[name] || refused.has(name))) return;
      const on = offer(await checkProviders());
      set(Object.fromEntries(Object.entries(on).filter(([, yes]) => yes)));
    },
    /** Claim or reload the signed-in profile. Also the retry after a failure. */
    load() { return (loading ||= claim().finally(() => { loading = null; })); },
    /** provider: 'discord' or 'x'. */
    async signIn(provider = 'discord') {
      if (!(await stillOn(provider))) return;
      const failed = `${OAUTH[provider]} sign-in could not start.`;
      set({ error: '' });
      try {
        const { error } = await (await sb()).auth.signInWithOAuth({ provider, options: { redirectTo } });
        if (!error) return;
        if (PROVIDER_OFF.test(error.message)) refuse(provider);
        else set({ error: failed });
      } catch { set({ error: failed }); }
    },
    /**
     * Email a sign-in link and code, making the account if there isn't one.
     * captchaToken: null without a bot check; '' while it is not passed yet.
     */
    async sendLink(address, captchaToken = null) {
      if (!state.email || state.sending) return;
      const email = String(address ?? '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { set({ error: BAD_EMAIL }); return; }
      if (captchaToken === '') { set({ error: 'Complete the bot check first.' }); return; }
      set({ sending: true, error: '' });
      try {
        const { error } = await (await sb()).auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo, shouldCreateUser: true, ...(captchaToken ? { captchaToken } : {}) } });
        if (!error) { savePending(storage, PENDING_KEY, email); set({ sentTo: email }); }
        else if (error.code === 'email_provider_disabled' || /email (logins|provider).*(disabled|not enabled)/i.test(error.message)) {
          refuse('email'); // switched off since the page loaded
          set({ error: 'Email sign-in is unavailable right now.' });
        } else set({ error: linkError(error) });
      } catch { set({ error: linkError({ status: 0 }) }); } finally { set({ sending: false }); }
    },
    /** The code from that email: signs in right here, wherever the link would have opened. */
    async verifyCode(code) {
      if (!state.sentTo || state.verifying) return;
      const token = String(code ?? '').replace(/\s/g, '');
      if (!/^\d{6,10}$/.test(token)) { set({ error: 'Enter the code from the email.' }); return; }
      set({ verifying: true, error: '' });
      try {
        const { error } = await (await sb()).auth.verifyOtp({ email: state.sentTo, token, type: 'email' });
        if (error) set({ error: codeError(error) });
        else { await loading; await this.load(); } // a load begun before the session existed doesn't count
      } catch { set({ error: codeError({ status: 0 }) }); } finally { set({ verifying: false }); }
    },
    /** Back from "check your email" to the form. */
    changeEmail() { clearPending(storage, PENDING_KEY); set({ sentTo: '', error: '' }); },
    async signOut() {
      try {
        const { error } = await (await sb()).auth.signOut({ scope: 'local' }); // this device only
        if (error) throw error;
      } catch { set({ error: 'Could not sign out. Try again.' }); return; }
      changeId(() => player.useGuest());
      clearPending(storage, PENDING_KEY);
      onSignedOut();
      set({ sentTo: '', user: null, ready: false, error: '' });
    },
    /** patch: { name?, livery? }. Does nothing signed out: both are already saved on this device. */
    async save({ name = null, livery = null }) {
      if (!state.ready) return;
      const answer = await rpc('drive_save_profile', { p_name: name, p_livery: livery });
      if (!answer.ok) set({ error: 'Your profile could not be saved. It is kept on this device.' });
    },
    /** The signed-in player's own daily bests, or null (signed out, or unavailable). */
    async history() {
      if (!state.ready) return null;
      const answer = await rpc('drive_my_history', {});
      return answer.ok && Array.isArray(answer.data) ? answer.data : null;
    },
  };
}
