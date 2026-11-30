// Optional Discord sign-in and the player's profile. Nothing here is needed to play: every failure leaves the game
// on this device's own id. `sb` is a supabase-js client (a mock in tests); the database decides who owns what.
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../supabaseConfig.js';
import { packLivery } from '../livery.js';

export const PLAYER_AUTH_KEY = 'drive.player.auth'; // supabase-js storage key, apart from the admin's and every save
const PROVIDER_OFF = /provider is not enabled|unsupported provider/i;

/** Discord sign-in always returns to the live game, except when working locally. */
export const playerRedirect = ({ hostname, origin, pathname }) =>
  ['localhost', '127.0.0.1', '[::1]'].includes(hostname) ? origin + pathname : 'https://drivegp.xyz/';

/**
 * Is Discord switched on for the project? Anything but a clear yes is no. No timeout: a slow reply only keeps the
 * button hidden, and a wall-clock one can drop a good reply while the first load blocks the page (see api.js).
 */
export async function discordEnabled({ fetch: send = (...a) => globalThis.fetch(...a), url = SUPABASE_URL, key = SUPABASE_PUBLISHABLE_KEY } = {}) {
  try {
    const res = await send(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    return res.ok && (await res.json())?.external?.discord === true;
  } catch { return false; }
}

/** Does this page load need the auth library: a saved sign-in, or a return from Discord? */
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
 * onChange(): `state` changed.
 */
export function createAccount({ player, makeClient = makePlayerClient, checkDiscord = discordEnabled, redirectTo, localLivery = () => null, onIdentity = () => {}, onLivery = () => {}, onChange = () => {} }) {
  // user: { email } while signed in. ready: the profile is loaded (the claimed id is in use).
  const state = { discord: false, user: null, ready: false, error: '' };
  let client = null, loading = null, refused = false; // refused: sign-in itself said the provider is off
  const sb = () => (client ||= Promise.resolve(makeClient()).catch((e) => { client = null; throw e; }));
  const set = (patch) => { Object.assign(state, patch); onChange(); };

  function refuse() {
    refused = true;
    set({ discord: false });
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
      set({ user: { email: user.email ?? '' }, error: '' });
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
    /** Find out whether to offer Discord, and pick up a sign-in if `pending` (see signInPending). */
    async init({ pending = false, returnError = '' } = {}) {
      if (PROVIDER_OFF.test(returnError)) refuse();
      const offered = checkDiscord().then((on) => {
        set({ discord: on && !refused, ...(returnError && !refused ? { error: 'Discord sign-in did not finish.' } : {}) });
      });
      await Promise.all([offered, pending ? this.load() : null]);
    },
    /** Ask again while Discord is not offered: one failed request must not hide the button for the whole visit. */
    async checkProvider() { if (!state.discord && !refused && (await checkDiscord())) set({ discord: !refused }); },
    /** Claim or reload the signed-in profile. Also the retry after a failure. */
    load() { return (loading ||= claim().finally(() => { loading = null; })); },
    async signIn() {
      if (!(await checkDiscord())) { set({ discord: false }); return; }
      try {
        const { error } = await (await sb()).auth.signInWithOAuth({ provider: 'discord', options: { redirectTo } });
        if (!error) return;
        if (PROVIDER_OFF.test(error.message)) refuse();
        else set({ error: 'Discord sign-in could not start.' });
      } catch { set({ error: 'Discord sign-in could not start.' }); }
    },
    async signOut() {
      try {
        const { error } = await (await sb()).auth.signOut({ scope: 'local' }); // this device only
        if (error) throw error;
      } catch { set({ error: 'Could not sign out. Try again.' }); return; }
      changeId(() => player.useGuest());
      set({ user: null, ready: false, error: '' });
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
