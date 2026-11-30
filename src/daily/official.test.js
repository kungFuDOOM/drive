import { describe, it, expect, vi } from 'vitest';
import { createOfficialRuns, getOfficial } from './official.js';
import { createSubmitter } from './submit.js';
import { defaultDailySave, loadDailySave, persistDailySave } from './progress.js';
import { NOT_RACED, lapRows, officialView, runSummary } from './view.js';
import { dayStart } from './date.js';

const day = '2026-11-27';
const map = { dayId: day, trackId: 'citadel', twist: 'dry' };
const noon = dayStart(day) + 12 * 3600e3, flip = dayStart('2026-11-28');
const ghost = { hz: 10, time: 80, samples: [[0, 0, 0], [1, 1, 0]] };
const accepted = { ok: true, data: { official: true, rank: 4, best_ms: 95000 } };
const offline = { ok: false, offline: true, error: 'offline' };
const board = (me) => ({ ok: true, data: { total: 1, top: [], me } });

function setup(answer = accepted, me = null) {
  const stored = new Map(), storage = { getItem: (k) => stored.get(k) ?? null, setItem: (k, v) => stored.set(k, v) };
  const save = defaultDailySave();
  const api = { submitRun: vi.fn(async () => answer), leaderboard: vi.fn(async () => board(me)) };
  let runs;
  const submitter = createSubmitter({ api, player: { id: 'p', name: 'Ada' }, onAnswer: (e) => runs.answered(e) });
  runs = createOfficialRuns({ save, persist: () => persistDailySave(storage, save), api, submitter, playerId: 'p' });
  return { save, api, runs, submitter, storage };
}

describe('best lap of the day', () => {
  const ghostFor = (x) => ({ hz: 10, time: 80, samples: [[x, 0, 0], [x + 1, 1, 0]] });

  it('sends every lap that beats the day’s best, with its own replay and start time, and no slower one', async () => {
    const { save, api, runs, submitter, storage } = setup();
    expect(officialView(save, day)).toMatchObject({ used: false, line: NOT_RACED });
    expect(runs.claim(map, 95, ghostFor(1), noon)).not.toBeNull();
    await submitter.settled();
    expect(runs.claim(map, 90, ghostFor(2), noon + 95e3)).not.toBeNull();
    await submitter.settled();
    expect(runs.claim(map, 92, ghostFor(3), noon + 185e3)).toBeNull();
    expect(runs.claim(map, 90, ghostFor(4), noon + 277e3)).toBeNull(); // equal is not faster
    const [first, second] = api.submitRun.mock.calls.map((c) => c[0]);
    expect(api.submitRun).toHaveBeenCalledTimes(2);
    expect(second).toMatchObject({ timeMs: 90000, startedAt: new Date(noon + 95e3).toISOString() });
    expect(second.path).not.toBe(first.path);
    expect(loadDailySave(storage).official[day]).toEqual({ timeMs: 90000, status: 'official', rank: 4 });
    expect(officialView(save, day)).toMatchObject({ used: true, line: 'Best today: 1:30.000 · #4', button: 'RETRY' });
  });

  it('counts a lap by when it started: before midnight is that day, after it is not', () => {
    const { runs } = setup();
    expect(runs.claim(map, 95, ghost, flip - 1)).not.toBeNull(); // finishes after the flip
    expect(runs.claim(map, 70, ghost, flip)).toBeNull();
    expect(runs.claim({ ...map, dayId: '2026-11-28' }, 99, ghost, flip)).not.toBeNull();
    expect(runs.claim(map, 60, ghost, undefined)).toBeNull();
  });

  it('believes the server: a refused lap, or a faster record it already holds', async () => {
    const refused = setup({ ok: true, data: { official: false, rank: null, best_ms: null } });
    refused.runs.claim(map, 95, ghost, noon);
    await refused.submitter.settled();
    expect(getOfficial(refused.save, day).status).toBe('rejected');
    expect(officialView(refused.save, day).line).toBe('Your lap did not count');
    const held = setup({ ok: true, data: { official: false, rank: 2, best_ms: 88000 } });
    held.runs.claim(map, 95, ghost, noon);
    await held.submitter.settled();
    expect(getOfficial(held.save, day)).toEqual({ timeMs: 88000, status: 'official', rank: 2 });
  });

  it('never lets a slower board time replace a faster lap, and sends that lap again', async () => {
    const first = setup(offline);
    first.runs.claim(map, 85, ghost, noon);
    await first.submitter.settled();
    first.runs.board(day, board({ time_ms: 90000, rank: 3 }));
    expect(getOfficial(first.save, day)).toMatchObject({ status: 'pending', timeMs: 85000 });
    expect(officialView(first.save, day, { time_ms: 90000, rank: 3 }).line).toBe('Best today: 1:25.000 · not confirmed yet');
    const again = setup(accepted, { time_ms: 90000, rank: 3 }); // after a reload
    Object.assign(again.save, loadDailySave(first.storage));
    await again.runs.sync(day);
    expect(again.api.submitRun.mock.calls[0][0]).toMatchObject({ timeMs: 85000, startedAt: new Date(noon).toISOString() });
    expect(getOfficial(again.save, day).status).toBe('official');
    again.runs.board(day, board({ time_ms: 80000, rank: 1 })); // a faster record (another tab) is taken
    expect(getOfficial(again.save, day).timeMs).toBe(80000);
  });

  it('does not resend a lap the board already has, or one from an earlier day', async () => {
    const arrived = setup(offline, { time_ms: 95000, rank: 1 });
    arrived.runs.claim(map, 95, ghost, noon);
    await arrived.runs.sync(day);
    expect(arrived.api.submitRun).toHaveBeenCalledTimes(1);
    expect(getOfficial(arrived.save, day).status).toBe('official');
    const stale = setup(offline);
    stale.runs.claim(map, 95, ghost, noon);
    await stale.runs.sync('2026-11-28');
    expect(stale.api.submitRun).toHaveBeenCalledTimes(1);
  });

  it('marks the best lap and says NEW BEST when the day’s time improves', () => {
    const save = defaultDailySave();
    save.official[day] = { timeMs: 90000, status: 'official', rank: 2 };
    const sent = { run: { dayId: day, timeMs: 90000 }, status: 'sent', official: true, bestMs: 90000, rank: 2 };
    const run = { dayId: day, sent, improved: true, counted: [true, true, false] };
    expect(runSummary(save, run, [95, 90, 80], day)).toMatchObject({ kind: 'official', title: 'DAILY · NEW BEST', best: '1:30.000' });
    expect(lapRows(save, run, [95, 90, 80]).map((r) => r.label)).toEqual(['', 'NEW BEST', 'UNOFFICIAL']);
    expect(runSummary(save, { dayId: day, sent: null, counted: [true] }, [99], day)).toMatchObject({ kind: 'slower', extra: 'BEST TODAY: 1:30.000 · #2' });
  });
});
