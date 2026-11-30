import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import { adminGate, clearPending, readPending, savePending, sendLink, verifyCode } from './auth.js';
import { allTrackIds, scheduleAhead, trackList } from './trackList.js';
import { runsHtml, tracksHtml } from './view.js';
import { ADMIN_AUTH_KEY, adminApi, parseAdminLaunch, readAdminToken, replayHref, testHref } from '../daily/adminSession.js';
import { createDailyApi } from '../daily/api.js';
import { PAST_CLOSED, leaderboardView } from '../daily/boardView.js';
import { savesProgress, testRaceOptions, TEST_KIND } from '../testMode.js';

const file = (path) => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const client = (user, answer = { data: false, error: null }) => ({
  auth: { getSession: async () => ({ data: { session: user && { user } } }), signInWithOtp: vi.fn(async () => ({ error: null })) },
  rpc: vi.fn(async () => answer),
});

describe('admin gate', () => {
  const user = { email: 'someone@example.com' };
  it('asks signed-out and anonymous visitors to sign in, without calling the server check', async () => {
    for (const sb of [client(null), client({ is_anonymous: true })]) {
      expect(await adminGate(sb)).toEqual({ state: 'signin' });
      expect(sb.rpc).not.toHaveBeenCalled();
    }
  });
  it('lets in only an account the database calls an admin', async () => {
    expect(await adminGate(client(user))).toMatchObject({ state: 'denied' });
    expect(await adminGate(client(user, { data: null, error: { message: 'no function' } }))).toMatchObject({ state: 'error' });
    const sb = client(user, { data: true, error: null });
    expect(await adminGate(sb)).toMatchObject({ state: 'ok' });
    expect(sb.rpc).toHaveBeenCalledWith('drive_is_admin');
  });
  it('never creates an account from the sign-in form', async () => {
    const sb = client(null);
    await sendLink(sb, user.email, 'https://example.com/admin.html');
    expect(sb.auth.signInWithOtp.mock.calls[0][0].options).toEqual({ shouldCreateUser: false, emailRedirectTo: 'https://example.com/admin.html' });
  });
});

describe('admin email code', () => {
  it('verifies the typed code as an email OTP, ignoring pasted spaces', async () => {
    const sb = { auth: { verifyOtp: vi.fn(async () => ({ error: null })) } };
    await verifyCode(sb, 'someone@example.com', ' 012 345 ');
    expect(sb.auth.verifyOtp).toHaveBeenCalledWith({ email: 'someone@example.com', token: '012345', type: 'email' });
  });
  it('keeps the code step across a reload for an hour, until cleared', () => {
    const saved = new Map();
    const store = { getItem: (k) => saved.get(k) ?? null, setItem: (k, v) => saved.set(k, v), removeItem: (k) => saved.delete(k) };
    savePending(store, 'someone@example.com', 0);
    expect(readPending(store, 59 * 60_000)).toBe('someone@example.com');
    expect(readPending(store, 60 * 60_000)).toBe('');
    clearPending(store);
    expect(readPending(store, 0)).toBe('');
    expect(readPending(undefined)).toBe('');
  });
});

describe('admin home-screen app', () => {
  it('links a standalone manifest that starts on the admin page, with icons that exist', () => {
    expect(file('../../admin.html')).toContain('<link rel="manifest" href="/admin.webmanifest">');
    const manifest = JSON.parse(file('../../public/admin.webmanifest'));
    expect(manifest).toMatchObject({ start_url: '/admin.html', display: 'standalone' });
    for (const { src } of manifest.icons) expect(fs.existsSync(new URL(`../../public${src}`, import.meta.url))).toBe(true);
  });
});

describe('admin links in the game page', () => {
  const store = (session) => ({ getItem: (k) => (k === ADMIN_AUTH_KEY ? JSON.stringify(session) : null) });
  const live = { access_token: 'tok', expires_at: 2000 };

  it('round-trips test and replay links, and ignores other addresses', () => {
    expect(parseAdminLaunch(testHref('elsol', 'rain').slice(2))).toEqual({ kind: 'test', trackId: 'elsol', weather: 'rain' });
    expect(parseAdminLaunch(replayHref('2026-11-27', 12).slice(2))).toEqual({ kind: 'replay', dayId: '2026-11-27', runId: 12 });
    expect(parseAdminLaunch(replayHref('2026-11-27').slice(2))).toMatchObject({ runId: null });
    for (const q of ['', '?autostart=1&track=elsol', '?adminreplay=yesterday']) expect(parseAdminLaunch(q)).toBeNull();
  });
  it('uses only an unexpired sign-in that the server confirms', async () => {
    expect(readAdminToken(store(live), 1_000_000)).toBe('tok');
    expect(readAdminToken(store(live), 3_000_000)).toBeNull();
    expect(readAdminToken({ getItem: () => 'junk' })).toBeNull();
    const makeApi = (data) => () => ({ isAdmin: async () => ({ ok: true, data }) });
    expect(await adminApi(store(null), { makeApi: makeApi(true) })).toBeNull();
    expect(await adminApi(store(live), { makeApi: makeApi(false), now: 0 })).toBeNull();
    expect(await adminApi(store(live), { makeApi: makeApi(true), now: 0 })).not.toBeNull();
  });
  it('sends the admin token with admin calls and none otherwise', async () => {
    const send = vi.fn(async () => ({ ok: true, status: 200, json: async () => [] }));
    await createDailyApi({ fetch: send, token: 'tok' }).adminDayPaths('2026-11-27', 5);
    expect(send.mock.calls[0][0]).toMatch(/\/rpc\/drive_admin_day_paths$/);
    expect(send.mock.calls[0][1].headers.Authorization).toBe('Bearer tok');
    expect(JSON.parse(send.mock.calls[0][1].body)).toEqual({ p_day_id: '2026-11-27', p_run_id: 5 });
    await createDailyApi({ fetch: send }).leaderboard('2026-11-27', 'p');
    expect(send.mock.calls[1][1].headers.Authorization).toBeUndefined();
  });
});

describe('track tester', () => {
  it('lists every track file, including unscheduled and daily-only maps', async () => {
    const files = ['../tracks/', '../tracks/daily/'].flatMap((dir) => fs.readdirSync(new URL(dir, import.meta.url)))
      .filter((f) => f.endsWith('.js') && !f.endsWith('.test.js') && f !== 'index.js').map((f) => f.slice(0, -3));
    expect(allTrackIds()).toHaveLength(files.length);
    const list = await trackList('2026-11-28');
    for (const id of ['elsol', 'gantry', 'cider', 'petalstone']) expect(list.find((t) => t.id === id)).toMatchObject({ dailyOnly: true });
    expect(list.find((t) => t.id === 'gantry').next).toBe('2026-12-04');
    expect(list.every((t) => t.name !== t.id)).toBe(true);
    expect(tracksHtml(list)).toContain('admintest=petalstone');
    expect(scheduleAhead('2026-12-03', 4).map((m) => m.trackId)).toEqual(['elsol', 'gantry', 'cider', 'petalstone']);
  });
  it('cannot submit or save: no daily map to claim, and the lap handler is gated', () => {
    expect(testRaceOptions({ trackId: 'cider', weather: 'dry' })).not.toHaveProperty('daily');
    expect(savesProgress(TEST_KIND)).toBe(false);
    for (const kind of ['quick', 'daily', 'career']) expect(savesProgress(kind)).toBe(true);
    const game = file('../main.js');
    expect(game).toMatch(/if \(!savesProgress\(sessionKind\)\) \{[^}]*\} else if \(sessionKind === 'daily'\)/);
    expect(game.match(/officialRuns\.claim\(/g)).toHaveLength(1); // the only claim, inside the daily branch
    expect(game).toMatch(/if \(sessionKind === 'daily'\) \{[^\n]*\n[^\n]*\n\s*const entry = officialRuns\.claim\(/);
  });
});

describe('past-day leaderboards', () => {
  it('shows only your own row, with no field size', () => {
    const v = leaderboardView({ ok: true, data: { closed: true, total: null, top: [], me: { rank: 4, name: 'Me', time_ms: 80000 } } });
    expect(v).toMatchObject({ rows: [], note: PAST_CLOSED });
    expect(v.you).toMatch(/^YOU #4  ·/);
  });
  // the rule itself lives in the database; these pin the migration's text
  it('is enforced in the migration, which also keeps IP hashes and hidden runs out', () => {
    const sql = file('../../supabase/migrations/20261129000000_drive_baseline.sql');
    expect(sql).toMatch(/p_day_id = to_char\(now\(\) at time zone 'America\/Los_Angeles'[^\n]*\n\s*or public\.drive_is_admin\(\) as open/);
    expect(sql).toContain("'total', case when a.open then");
    expect(sql).toContain("else '[]'::json end");
    for (const fn of ['stats', 'runs', 'day_paths', 'set_hidden', 'reset_name', 'history']) {
      const body = sql.split(`function public.drive_admin_${fn}(`)[1].split('end $$')[0];
      expect(body).toContain('public.drive_require_admin()');
      expect(body).not.toContain('ip_hash');
    }
    expect(sql.match(/official and not hidden/g)).toHaveLength(3); // board, submit rank, shared-key replay
  });
  it('escapes names in the runs table', () => {
    const html = runsHtml('2026-11-27', [{ id: 1, player: 'abc', name: '<img>', time_ms: 60000, track_id: 'x', twist: 'dry', official: true, hidden: false, created_at: '2026-11-27T20:00:00Z' }], new Map());
    expect(html).not.toContain('<img>');
  });
});
