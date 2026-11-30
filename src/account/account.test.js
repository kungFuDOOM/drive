import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import { PLAYER_AUTH_KEY, createAccount, discordEnabled, playerRedirect } from './account.js';
import { createProfileUi } from './profileUi.js';
import { profileView } from './profileView.js';
import { ADMIN_AUTH_KEY } from '../daily/adminSession.js';
import { loadPlayer } from '../daily/identity.js';
import { createSubmitter } from '../daily/submit.js';
import { defaultDailySave, switchOfficial } from '../daily/progress.js';
import { buildRuns, hslOf, runColor } from '../daily/replayModel.js';
import { createReplayCars } from '../daily/replayCars.js';
import { encodePath } from '../daily/runPath.js';
import { PATTERN_IDS, packLivery } from '../livery.js';

const DEVICE = '11111111-1111-4111-8111-111111111111', CLAIMED = '22222222-2222-4222-8222-222222222222';
const paint = { pattern: 'checker', c1: 0x112233, c2: 0xffffff, c3: 0, number: 7 };
const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const client = (profile, user = { email: 'a@example.com' }) => ({
  auth: { getSession: async () => ({ data: { session: user && { user } } }), signInWithOAuth: vi.fn(async () => ({ error: null })), signOut: vi.fn(async () => ({ error: null })) },
  rpc: vi.fn(async () => ({ data: profile, error: null })),
});

describe('claiming the device id', () => {
  it('uses the id the server answers with, keeps it across visits, and goes back on sign-out', async () => {
    const storage = memory(), player = loadPlayer(storage, () => DEVICE);
    const sb = client({ player_id: CLAIMED, name: 'Ada', livery: paint });
    const onIdentity = vi.fn(), onLivery = vi.fn();
    const account = createAccount({ player, makeClient: () => sb, checkDiscord: async () => true, localLivery: () => null, onIdentity, onLivery });
    await account.init({ pending: true });
    expect(sb.rpc).toHaveBeenCalledWith('drive_claim_player', { p_player_id: DEVICE, p_name: null, p_livery: null });
    expect(player).toMatchObject({ id: CLAIMED, name: 'Ada' });
    expect(onIdentity).toHaveBeenCalledWith(DEVICE);
    expect(onLivery).toHaveBeenCalledWith(paint);
    expect(loadPlayer(storage).id).toBe(CLAIMED);
    await account.signOut();
    expect(sb.auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
    expect(loadPlayer(storage).id).toBe(DEVICE);
    expect(account.state).toMatchObject({ user: null, ready: false });
  });

  it('stays on the device id signed out, anonymous, or when the claim fails', async () => {
    for (const sb of [client(null, null), client(null, { is_anonymous: true }), { ...client(), rpc: async () => ({ data: null, error: { message: 'no function' } }) }]) {
      const player = loadPlayer(memory(), () => DEVICE);
      const account = createAccount({ player, makeClient: () => sb, checkDiscord: async () => true });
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

describe('Discord button', () => {
  const settings = (body, ok = true) => discordEnabled({ fetch: async () => ({ ok, json: async () => body }) });
  it('is offered only when the project says Discord is on', async () => {
    expect(await settings({ external: { discord: true } })).toBe(true);
    for (const body of [{ external: { discord: false } }, { external: { github: true } }, { external: {} }, {}]) expect(await settings(body)).toBe(false);
    expect(await settings({ external: { discord: true } }, false)).toBe(false);
    expect(await discordEnabled({ fetch: async () => { throw new TypeError('offline'); } })).toBe(false);
  });

  const profileScreen = (options) => {
    const els = new Map();
    const $ = (id) => {
      if (!els.has(id)) {
        const hidden = new Set(['hidden']);
        els.set(id, { style: {}, addEventListener() {}, classList: { toggle: (c, on) => (on ? hidden.add(c) : hidden.delete(c)), contains: (c) => hidden.has(c) } });
      }
      return els.get(id);
    };
    globalThis.document ??= { activeElement: null };
    const player = loadPlayer(memory(), () => DEVICE);
    const account = createAccount({ player, ...options });
    const ui = createProfileUi({ $, account, player, getSave: defaultDailySave, getTeam: () => ({ c1: 0, c2: 0, livery: paint }), today: () => '2026-11-27' });
    return { account, shown: () => { ui.render(); return !$('profileDiscord').classList.contains('hidden'); } };
  };

  it('is hidden when the provider is off, and no sign-in is started', async () => {
    let on = false;
    const sb = client(null, null);
    const { account, shown } = profileScreen({ makeClient: () => sb, checkDiscord: async () => on });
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
    const { account } = profileScreen({ makeClient: () => sb, checkDiscord: async () => true, redirectTo: 'https://drivegp.xyz/' });
    await account.signIn();
    expect(sb.auth.signInWithOAuth).toHaveBeenCalledWith({ provider: 'discord', options: { redirectTo: 'https://drivegp.xyz/' } });
  });

  it('stays hidden once sign-in says the provider is disabled, whatever the settings say', async () => {
    const disabled = 'Unsupported provider: provider is not enabled';
    const sb = client(null, null);
    sb.auth.signInWithOAuth = vi.fn(async () => ({ error: { message: disabled } }));
    const options = { makeClient: () => sb, checkDiscord: async () => true };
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
    save.bests['2026-11-27'] = { time: 80 };
    expect(profileView({ save, todayId: '2026-11-27' })).toMatchObject({ todayBest: '1:20.000', rows: [{ dayId: '2026-11-27', trackBest: true }] });
    const row = (day_id, time_ms) => ({ day_id, track_id: 'citadel', time_ms });
    const v = profileView({ save, history: [row('2026-11-25', 70000), row('2026-11-26', 75000)], todayId: '2026-11-27' });
    expect(v.rows.map((r) => [r.dayId, r.trackBest])).toEqual([['2026-11-26', false], ['2026-11-25', true]]);
    expect(v).toMatchObject({ todayBest: null, streak: { current: 2, longest: 2 } });
  });
});
