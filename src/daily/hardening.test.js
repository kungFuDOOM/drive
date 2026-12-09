import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { addDays } from './date.js';
import { FIRST_DAILY_DAY, ROTATIONS, dailyMap } from './schedule.js';
import { encodePath } from './runPath.js';
import { MIN_BYTES_PER_SAMPLE, PATH_TOLERANCE, pathPlausible } from './pathRule.js';
import { DAILY_ONLY_TRACKS } from '../tracks/daily/index.js';
import { createGhostRecorder, finishGhost, recordGhost } from '../timing.js';

const dir = new URL('../../supabase/migrations/', import.meta.url);
const sql = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort().map((f) => fs.readFileSync(new URL(f, dir), 'utf8')).join('\n');
const latest = (re) => new Map([...sql.matchAll(re)].map((m) => [m[1], m.slice(2)])); // a later migration's row wins

describe('the server’s daily schedule', () => {
  it('starts the new daily maps on 2026-12-09 with tidewall', () => {
    expect(dailyMap('2026-12-09').trackId).toBe('tidewall');
  });
  it('matches schedule.js on every day', () => {
    const rows = latest(/^\s*\('(\d{4}-\d{2}-\d{2})', '(\w+)', '(\w+)'\)/gm);
    for (let id = FIRST_DAILY_DAY; id <= '2027-12-31'; id = addDays(id, 1)) {
      const { trackId, twist } = dailyMap(id);
      expect(rows.get(id), `${id}: add a NEW migration with the rows from tools/gen-daily-schedule-sql.mjs for the future days that changed (past days never change)`)
        .toEqual([trackId, twist]);
    }
  });
});

describe('track floors', () => {
  it('cover every daily circuit, well under the AI’s lap', () => {
    const floors = latest(/^\s*\('(\w+)', (\d+)\),? -- ai (\d+)/gm);
    for (const id of new Set([...ROTATIONS.flatMap((r) => r.tracks), ...Object.keys(DAILY_ONLY_TRACKS)])) {
      expect(floors.has(id), `${id}: add its floor in a new migration (tools/gen-track-floors.mjs ${id})`).toBe(true);
      const [min, ai] = floors.get(id).map(Number);
      expect(min).toBeGreaterThan(10000);
      expect(min).toBeLessThan(0.8 * ai);
    }
  });

  it('let the real laps on the board through with room to spare', () => {
    const floors = latest(/^\s*\('(\w+)', (\d+)\),? -- ai (\d+)/gm);
    const real = { coastal: 58320, lampwick: 42365, desert: 52768, citadel: 44180, dripwood: 35552, elsol: 34403, petalstone: 44758 };
    for (const [id, ms] of Object.entries(real)) expect(Number(floors.get(id)[0]), id).toBeLessThan(0.8 * ms);
  });
});

describe('path rule', () => {
  /** A lap recorded as the game does it, at 60 Hz. */
  const lap = (seconds) => {
    const rec = createGhostRecorder(10);
    for (let k = 0; k / 60 <= seconds; k++) { const t = k / 60; recordGhost(rec, t, 300 * Math.cos(t / 7), 300 * Math.sin(t / 7), t / 7); }
    return finishGhost(rec, seconds);
  };

  it('passes real recordings, short, long and thinned to fit', () => {
    for (const s of [10, 10.0004, 34.403, 58.32, 899.999]) expect(pathPlausible(encodePath(lap(s)), Math.round(s * 1000)), `${s}`).toBe(true);
    expect(pathPlausible(encodePath(lap(900), 8000), 900000)).toBe(true);
  });

  it('refuses junk, another lap’s path and a bare header', () => {
    const path = encodePath(lap(60));
    for (const bad of ['', 'p1:', 'p2:' + path.slice(3), path + '!', path.slice(0, 15)]) expect(pathPlausible(bad, 60000), bad.slice(0, 20)).toBe(false);
    expect(pathPlausible(path, 30000)).toBe(false);
    expect(pathPlausible(encodePath({ hz: 10, time: 60, samples: [[0, 0, 0], [1, 1, 0]] }), 60000)).toBe(false);
  });

  it('has the numbers the SQL uses', () => {
    expect(sql).toContain(`p_time_ms * ${PATH_TOLERANCE}`);
    expect(sql).toContain(`>= v_vals[3] * ${MIN_BYTES_PER_SAMPLE};`);
  });
});
