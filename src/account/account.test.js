import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import { PENDING_KEY, PLAYER_AUTH_KEY, authProviders, createAccount, playerRedirect } from './account.js';
import { createProfileUi } from './profileUi.js';
import { profileView } from './profileView.js';
import { ADMIN_AUTH_KEY } from '../daily/adminSession.js';
import { loadPlayer } from '../daily/identity.js';
import { createSubmitter } from '../daily/submit.js';
import { DAILY_SAVE_KEY, clearDailyData, dailyGhostId, defaultDailySave, persistDailySave, switchOfficial } from '../daily/progress.js';
import { ghostStorageKey } from '../ghostStore.js';
import { buildRuns, hslOf, runColor } from '../daily/replayModel.js';
import { createReplayCars } from '../daily/replayCars.js';
import { encodePath } from '../daily/runPath.js';
import { PATTERN_IDS, packLivery } from '../livery.js';

const DEVICE = '11111111-1111-4111-8111-111111111111', CLAIMED = '22222222-2222-4222-8222-222222222222';
const FRESH = '33333333-3333-4333-8333-333333333333';
const paint = { pattern: 'checker', c1: 0x112233, c2: 0xffffff, c3: 0, number: 7 };
const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const client = (profile, user = { email: 'a@example.com' }) => ({
  auth: { getSession: async () => ({ data: { session: user && { user } } }), signInWithOAuth: vi.fn(async () => ({ error: null })), signOut: vi.fn(async () => ({ error: null })) },
  rpc: vi.fn(async () => ({ data: profile, error: null })),
});

describe('claiming the device id', () => {
  it('uses the id the server answers with, keeps it across visits, and starts a new guest on sign-out', async () => {
    let made = 0;
    const storage = memory(), player = loadPlayer(storage, () => [DEVICE, FRESH][made++]);
    const sb = client({ player_id: CLAIMED, name: 'Ada', livery: paint });
    const onIdentity = vi.fn(), onLivery = vi.fn();
    const account = createAccount({ player, makeClient: () => sb, checkProviders: async () => ({ discord: true }), localLivery: () => null, onIdentity, onLivery });
    await account.init({ pending: true });
    expect(sb.rpc).toHaveBeenCalledWith('drive_claim_player', { p_player_id: DEVICE, p_name: null, p_livery: null });
    expect(player).toMatchObject({ id: CLAIMED, name: 'Ada' });
    expect(onIdentity).toHaveBeenCalledWith(DEVICE);
    expect(onLivery).toHaveBeenCalledWith(paint);
    expect(loadPlayer(storage).id).toBe(CLAIMED);
    await account.signOut();
    expect(sb.auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
    expect(loadPlayer(storage)).toMatchObject({ id: FRESH, name: '' });
    expect(account.state).toMatchObject({ user: null, ready: false });
  });

  it('never keeps the account’s id after sign-out, even where it was the guest id', async () => {
    let made = 0;
    const player = loadPlayer(memory(), () => [DEVICE, FRESH][made++]);
    const account = createAccount({ player, makeClient: () => client({ player_id: DEVICE, name: 'Ada' }), checkProviders: async () => ({}) });
    await account.load();
    await account.signOut();
    expect(player).toMatchObject({ id: FRESH, name: '' });
  });

  it('clears the daily data on sign-out and nothing else', async () => {
    const m = new Map();
    const storage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; } };
    const keep = ['drive-save-v1', 'drive-career-v1', 'drive-garage-v1', ghostStorageKey('citadel', 'gp')];
    for (const key of [...keep, ghostStorageKey(dailyGhostId('2026-11-27'), 'gp'), ghostStorageKey(dailyGhostId('2026-11-28'), 'gp')]) m.set(key, '{}');
    const save = defaultDailySave();
    save.bests['2026-11-27'] = { time: 80 };
    save.officialBy[CLAIMED] = { '2026-11-27': {} };
    persistDailySave(storage, save);
    expect(m.has(DAILY_SAVE_KEY)).toBe(true);
    const account = createAccount({ player: loadPlayer(memory()), makeClient: () => client(null, null), onSignedOut: () => clearDailyData(storage, save) });
    await account.signOut();
    expect([...m.keys()].sort()).toEqual(keep.sort());
    expect(save).toEqual(defaultDailySave());
  });

  it('stays on the device id signed out, anonymous, or when the claim fails', async () => {
    for (const sb of [client(null, null), client(null, { is_anonymous: true }), { ...client(), rpc: async () => ({ data: null, error: { message: 'no function' } }) }]) {
      const player = loadPlayer(memory(), () => DEVICE);
      const account = createAccount({ player, makeClient: () => sb, checkProviders: async () => ({ discord: true }) });
      await account.init({ pending: true });
      await account.save({ name: 'x' });
      expect(player.id).toBe(DEVICE);
      expect(account.state.ready).toBe(false);
      expect(await account.history()).toBeNull();
    }
  });

  it('keeps each id’s server times apart', () => {
    const save = defaultDailySave(), mine = { timeMs: 80000, status: 'official', rank: 1 };
    save.official['2026-11-27'] = mine;
    switchOfficial(save, DEVICE, CLAIMED);
    expect(save.official).toEqual({});
    switchOfficial(save, CLAIMED, DEVICE);
    expect(save.official['2026-11-27']).toEqual(mine);
  });

  it('has its own session key and redirect', () => {
    expect(PLAYER_AUTH_KEY).not.toBe(ADMIN_AUTH_KEY);
    expect(playerRedirect({ hostname: 'www.drivegp.xyz', origin: 'https://www.drivegp.xyz', pathname: '/x' })).toBe('https://drivegp.xyz/');
    expect(playerRedirect({ hostname: 'localhost', origin: 'http://localhost:5173', pathname: '/' })).toBe('http://localhost:5173/');
  });
});

const profileScreen = (options, extra = {}) => {
  const els = new Map();
  const $ = (id) => {
    if (!els.has(id)) {
      const hidden = new Set(['hidden']);
      const on = {};
      els.set(id, { style: {}, on, addEventListener: (type, fn) => { on[type] = fn; }, classList: { toggle: (c, on) => (on ? hidden.add(c) : hidden.delete(c)), contains: (c) => hidden.has(c) } });
    }
    return els.get(id);
  };
  globalThis.document ??= { activeElement: null };
  const player = loadPlayer(memory(), () => DEVICE);
  const account = createAccount({ player, ...options });
  const ui = createProfileUi({ $, account, player, getSave: defaultDailySave, getTeam: () => ({ c1: 0, c2: 0, livery: paint }), today: () => '2026-11-27', ...extra });
  return { account, $, shown: (id = 'profileDiscord') => { ui.render(); return !$(id).classList.contains('hidden'); } };
};

describe('Discord button', () => {
  const settings = async (body, ok = true) => (await authProviders({ fetch: async () => ({ ok, json: async () => body }) })).discord;
  it('is offered only when the project says Discord is on', async () => {
    expect(await settings({ external: { discord: true } })).toBe(true);
    for (const body of [{ external: { discord: false } }, { external: { github: true } }, { external: {} }, {}]) expect(await settings(body)).toBe(false);
    expect(await settings({ external: { discord: true } }, false)).toBe(false);
    expect(await authProviders({ fetch: async () => { throw new TypeError('offline'); } })).toEqual({ discord: false, x: false, email: false });
  });

  it('is hidden when the provider is off, and no sign-in is started', async () => {
    let on = false;
    const sb = client(null, null);
    const { account, shown } = profileScreen({ makeClient: () => sb, checkProviders: async () => ({ discord: on }) });
    await account.init();
    expect(shown()).toBe(false);
    on = true; await account.checkProvider(); // a first check that failed is asked again
    expect(shown()).toBe(true);
    on = false; await account.signIn(); // switched off since the page loaded
    expect(sb.auth.signInWithOAuth).not.toHaveBeenCalled();
    expect(shown()).toBe(false);
    expect(fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8')).toMatch(/class="btn nav hidden" id="profileDiscord">SIGN IN WITH DISCORD</);
  });

  it('signs in with Discord', async () => {
    const sb = client(null, null);
    const { account } = profileScreen({ makeClient: () => sb, checkProviders: async () => ({ discord: true }), redirectTo: 'https://drivegp.xyz/' });
    await account.signIn();
    expect(sb.auth.signInWithOAuth).toHaveBeenCalledWith({ provider: 'discord', options: { redirectTo: 'https://drivegp.xyz/' } });
  });

  it('stays hidden once sign-in says the provider is disabled, whatever the settings say', async () => {
    const disabled = 'Unsupported provider: provider is not enabled';
    const sb = client(null, null);
    sb.auth.signInWithOAuth = vi.fn(async () => ({ error: { message: disabled } }));
    const options = { makeClient: () => sb, checkProviders: async () => ({ discord: true }) };
    const clicked = profileScreen(options), returned = profileScreen(options);
    await clicked.account.init();
    expect(clicked.shown()).toBe(true);
    await clicked.account.signIn();
    await returned.account.init({ returnError: disabled });
    for (const { account, shown } of [clicked, returned]) {
      await account.checkProvider(); // the Profile screen asks again on every visit
      expect(shown()).toBe(false);
      expect(account.state.error).toBe('');
    }
  });
});

describe('email link and X', () => {
  const screen = async (providers, sb = client(null, null)) => {
    sb.auth.signInWithOtp ??= vi.fn(async () => ({ error: null }));
    const made = profileScreen({ makeClient: () => sb, checkProviders: async () => providers, redirectTo: 'https://drivegp.xyz/' });
    await made.account.init();
    return { ...made, sb };
  };

  it('sends a link that can make an account, then says to check the email', async () => {
    const { account, shown, $, sb } = await screen({ email: true });
    expect([shown('profileEmailForm'), shown('profileSent')]).toEqual([true, false]);
    $('profileEmail').value = ' a@example.com ';
    $('profileEmailForm').on.submit({ preventDefault() {} });
    await vi.waitFor(() => expect(account.state.sentTo).toBe('a@example.com'));
    expect(sb.auth.signInWithOtp).toHaveBeenCalledWith({ email: 'a@example.com', options: { emailRedirectTo: 'https://drivegp.xyz/', shouldCreateUser: true } });
    expect([shown('profileEmailForm'), shown('profileSent')]).toEqual([false, true]);
    expect($('profileSentText').textContent).toMatch(/check your email/i);
  });

  it('keeps the form and says why when no link was sent', async () => {
    const { account, shown, $, sb } = await screen({ email: true });
    const says = async (address, text) => {
      await account.sendLink(address);
      expect(shown('profileEmailForm')).toBe(true);
      expect($('profileMsg').textContent).toMatch(text);
      expect(account.state).toMatchObject({ sentTo: '', sending: false });
    };
    await says('nope', /valid email/);
    expect(sb.auth.signInWithOtp).not.toHaveBeenCalled();
    sb.auth.signInWithOtp.mockResolvedValueOnce({ error: { status: 429, message: 'email rate limit exceeded' } });
    await says('a@example.com', /Too many/);
    sb.auth.signInWithOtp.mockRejectedValueOnce(new TypeError('offline'));
    await says('a@example.com', /connection/);
    sb.auth.signInWithOtp.mockResolvedValueOnce({ error: { code: 'email_provider_disabled', message: 'Email logins are disabled' } });
    await account.sendLink('a@example.com');
    await account.checkProvider();
    expect(shown('profileEmailForm')).toBe(false);
  });

  it('offers email and X only when the settings say so, never X for twitter', async () => {
    const read = (external) => authProviders({ fetch: async () => ({ ok: true, json: async () => ({ external }) }) });
    expect(await read({ email: true, twitter: true })).toEqual({ discord: false, x: false, email: true });
    expect(await read({ email: false, x: true })).toEqual({ discord: false, x: true, email: false });
    const { account, shown, sb } = await screen({ discord: true, x: false, email: false });
    expect([shown('profileEmailForm'), shown('profileX')]).toEqual([false, false]);
    await account.signIn('x');
    await account.sendLink('a@example.com');
    expect(sb.auth.signInWithOAuth).not.toHaveBeenCalled();
    expect(sb.auth.signInWithOtp).not.toHaveBeenCalled();
  });

  it('asks the authorize address about X when the settings leave it out', async () => {
    const read = async (external, authorize) => {
      const send = vi.fn(async (url) => (url.endsWith('/settings') ? { ok: true, json: async () => ({ external }) } : authorize()));
      return [(await authProviders({ fetch: send, url: 'https://p.test' })).x, send.mock.calls.slice(1)];
    };
    const probe = [['https://p.test/auth/v1/authorize?provider=x', { redirect: 'manual', credentials: 'omit' }]];
    expect(await read({ twitter: false }, () => ({ type: 'opaqueredirect', status: 0 }))).toEqual([true, probe]);
    expect(await read({ twitter: false }, () => ({ type: 'cors', status: 400 }))).toEqual([false, probe]);
    expect(await read({ twitter: false }, () => { throw new TypeError('offline'); })).toEqual([false, probe]);
    expect(await read({ x: false }, () => ({ type: 'opaqueredirect' }))).toEqual([false, []]); // a stated answer wins
    expect(await read(undefined, () => ({ type: 'opaqueredirect' }))).toEqual([false, []]);
  });

  it('signs in with the x provider', async () => {
    const { shown, $, sb } = await screen({ x: true });
    expect(shown('profileX')).toBe(true);
    $('profileX').on.click();
    await vi.waitFor(() => expect(sb.auth.signInWithOAuth).toHaveBeenCalledWith({ provider: 'x', options: { redirectTo: 'https://drivegp.xyz/' } }));
  });
});

describe('email code and bot check', () => {
  const sbWith = () => {
    let user = null;
    const sb = client({ player_id: CLAIMED }, null);
    sb.auth.getSession = async () => ({ data: { session: user && { user } } });
    sb.auth.signInWithOtp = vi.fn(async () => ({ error: null }));
    sb.auth.verifyOtp = vi.fn(async ({ token }) => (token === '12345678' ? (user = { email: 'a@example.com' }, { error: null }) : { error: { status: 403, message: 'Token has expired or is invalid' } }));
    return sb;
  };
  const store = () => { const s = memory(), m = new Set(); return { ...s, setItem: (k, v) => { m.add(k); s.setItem(k, v); }, removeItem: (k) => { m.delete(k); s.setItem(k, null); }, has: (k) => m.has(k) }; };

  it('signs in with the typed code, after a reload too', async () => {
    const sb = sbWith(), storage = store();
    const options = { makeClient: () => sb, checkProviders: async () => ({ email: true }), storage };
    const first = profileScreen(options);
    await first.account.init();
    await first.account.sendLink('a@example.com');
    const { account, shown } = profileScreen(options); // the page was reloaded
    expect(shown('profileSent')).toBe(true);
    await account.verifyCode('123');
    expect(sb.auth.verifyOtp).not.toHaveBeenCalled();
    await account.verifyCode('000000');
    expect(account.state.error).toMatch(/wrong or has expired/);
    await account.verifyCode(' 1234 5678 ');
    expect(sb.auth.verifyOtp).toHaveBeenLastCalledWith({ email: 'a@example.com', token: '12345678', type: 'email' });
    expect(account.state).toMatchObject({ ready: true, sentTo: '', error: '' });
    expect(storage.has(PENDING_KEY)).toBe(false);
  });

  it('needs a passed bot check when a key is set, and uses each token once', async () => {
    const sb = sbWith(), reset = vi.fn();
    let token = '';
    const mount = vi.fn(() => Object.assign(() => token, { reset }));
    const { account, shown, $ } = profileScreen({ makeClient: () => sb, checkProviders: async () => ({ email: true }) }, { captchaKey: 'site', mount });
    expect(shown('profileEmailForm')).toBe(false);
    expect(mount).not.toHaveBeenCalled(); // no script until the form is shown
    await account.init();
    expect(shown('profileEmailForm')).toBe(true);
    $('profileEmail').value = 'a@example.com';
    await $('profileEmailForm').on.submit({ preventDefault() {} });
    expect(account.state.error).toBe('Complete the bot check first.');
    expect(sb.auth.signInWithOtp).not.toHaveBeenCalled();
    token = 't1';
    await $('profileEmailForm').on.submit({ preventDefault() {} });
    expect(sb.auth.signInWithOtp.mock.calls[0][0].options.captchaToken).toBe('t1');
    expect(reset).toHaveBeenCalledTimes(1);
    expect(mount).toHaveBeenCalledTimes(1);
  });
});

describe('livery', () => {
  it('is kept exactly, or dropped as junk', () => {
    expect(packLivery({ ...paint, extra: 'x' })).toEqual(paint);
    expect(packLivery({ pattern: 'split', c1: 1, c2: 2, c3: -1, number: 100 })).toEqual({ pattern: 'split', c1: 1, c2: 2 });
    for (const junk of [null, 'red', {}, { ...paint, pattern: 'flames' }, { ...paint, c1: '#112233' }, { ...paint, c2: 1.5 }]) expect(packLivery(junk)).toBeNull();
  });

  it('goes with a signed-out lap under the local id', async () => {
    const submitRun = vi.fn(async () => ({ ok: true, data: { official: true, rank: 1 } }));
    const player = loadPlayer(memory(), () => DEVICE);
    const submitter = createSubmitter({ api: { submitRun }, player, livery: () => paint });
    await submitter.submit({ dayId: '2026-11-27', trackId: 'citadel', twist: 'dry' }, 80, { hz: 10, time: 80, samples: [[0, 0, 0], [1, 1, 0]] }, 0).done;
    expect(submitRun.mock.calls[0][0]).toMatchObject({ playerId: DEVICE, livery: paint });
  });

  it('colours the replay cars, with the rank colour for older laps', () => {
    const path = encodePath({ hz: 10, time: 20, samples: [[0, 0, 0], [1, 1, 0]] });
    const { runs } = buildRuns([{ name: 'A', time_ms: 20000, path, livery: paint }, { name: 'B', time_ms: 21000, path, livery: null }]);
    expect(runs.map((r) => r.color)).toEqual([hslOf(paint.c1), runColor(1)]);
    expect(hslOf(0xff0000)).toEqual({ h: 0, s: 1, l: 0.5 });
    for (const pattern of PATTERN_IDS) {
      const cars = createReplayCars([{ color: runColor(0), livery: { ...paint, pattern } }, runs[1]]);
      expect(cars.group.children).toHaveLength(3); // body, dark parts, one pattern
      cars.set(0, null, 1); cars.set(1, null, 1); cars.commit(); cars.dispose();
    }
  });
});

describe('profile history', () => {
  it('shows this device’s bests signed out and the account’s signed in, marking each track’s best', () => {
    const save = defaultDailySave();
    save.bests['2026-12-11'] = { time: 80 };
    expect(profileView({ save, todayId: '2026-12-11' })).toMatchObject({ todayBest: '1:20.000', rows: [{ dayId: '2026-12-11', trackBest: true }] });
    const row = (day_id, time_ms) => ({ day_id, track_id: 'citadel', time_ms });
    const v = profileView({ save, history: [row('2026-12-09', 70000), row('2026-12-10', 75000), row('2026-12-06', 60000)], todayId: '2026-12-11' });
    expect(v.rows.map((r) => [r.dayId, r.trackBest])).toEqual([['2026-12-10', false], ['2026-12-09', true]]); // pre-launch 2026-12-06 hidden
    expect(v).toMatchObject({ todayBest: null, streak: { current: 2, longest: 2 } });
  });
});
