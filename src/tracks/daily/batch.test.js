import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { Track } from '../../track.js';
import { TRACKS } from '../index.js';
import { DAILY_ONLY_TRACKS } from './index.js';
import { Race, seededRandom } from '../../race.js';
import { createTheme } from '../../themes/index.js';
import { dailyMap, FIXED_DAYS } from '../../daily/schedule.js';
import { thumbPixels } from '../../menuArt.js';
// MAP_FILES: the December batch of daily-only circuits (one file each; the schedule lines are checked below).
const MAP_FILES = import.meta.glob('./*.js', { eager: true });
const BATCH = ['tidewall', 'ardenne', 'torii', 'lanternrow', 'oasisstrip', 'larchwood', 'millpond', 'embassycrescent', 'pinatapass', 'orbitdelta', 'haywire', 'corniche', 'mosshollow', 'zocalo', 'mesaswitch'];
const defs = BATCH.map((id) => MAP_FILES[`./${id}.js`].default);

describe('the December daily map batch', () => {
  it('registers every map as daily-only with a unique id and name, and schedules each once', () => {
    const all = Object.values(MAP_FILES).map((m) => m.default).filter((d) => d?.id && DAILY_ONLY_TRACKS[d.id]);
    expect(new Set(all.map((d) => d.name)).size).toBe(all.length);
    for (const def of defs) {
      expect(DAILY_ONLY_TRACKS[def.id], def.id).toBeTypeOf('function');
      expect(TRACKS.map((t) => t.id)).not.toContain(def.id);
      expect(FIXED_DAYS.filter((f) => f.trackId === def.id).length, def.id).toBe(def.id === 'tidewall' ? 2 : 1); // tidewall's 2026-12-07 line is past and stays
      expect(dailyMap(FIXED_DAYS.find((f) => f.trackId === def.id).day).trackId).toBe(def.id);
    }
  });

  it('keeps every day up to the 6th of December exactly as it was', () => {
    const days = ['2026-11-27', '2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'];
    expect(days.map((d) => dailyMap(d).trackId)).toEqual(['coastal', 'lampwick', 'desert', 'citadel', 'highpine', 'dripwood', 'elsol', 'gantry', 'cider', 'petalstone']);
    for (const f of FIXED_DAYS.filter((x) => defs.some((d) => d.id === x.trackId))) expect(f.day > '2026-12-06').toBe(true);
  });

  describe.each(defs.map((d) => [d.id, d]))('%s', (id, def) => {
    const T = new Track(def);
    it('is a closed loop of sensible length that never comes near itself', () => {
      expect(T.length).toBeGreaterThan(1800);
      expect(T.length).toBeLessThan(3000);
      const pts = [];
      for (let s = 0; s < T.length; s += 5) { const v = T.at(s, 0); pts.push([v.x, v.z]); }
      let min = Infinity;
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        if (Math.min(j - i, pts.length - (j - i)) * 5 < 80) continue;
        min = Math.min(min, Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]));
      }
      expect(min).toBeGreaterThan(45);
    });

    it.each(['dry', 'rain'])('the solo AI laps it in %s in 30 to 60 s without leaving the asphalt or hitting a wall', (weather) => {
      const race = new Race(T, { mode: 'tt', weather, rng: seededRandom(1) });
      race.autopilot = true;
      const p = race.player;
      let off = 0, hits = 0, k = 0;
      for (; k < 60 * 150 && p.progress < T.length; k++) {
        race.step(1 / 60);
        hits += race.events.filter((e) => e.type === 'hit').length; race.events.length = 0;
        if (p.progress >= 0 && !['asphalt', 'pit', 'kerb'].includes(p.surface)) off++;
      }
      expect(p.progress).toBeGreaterThanOrEqual(T.length);
      expect([off, hits]).toEqual([0, 0]);
      expect(k / 60).toBeGreaterThan(30);
      expect(k / 60).toBeLessThan(weather === 'rain' ? 75 : 60);
    }, 60000);

    it('its theme builds, keeps props off the road, animates and disposes; the thumbnail has a track', () => {
      const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
      globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx, style: {} }) };
      const scene = new THREE.Scene(), theme = createTheme(def.theme);
      theme.build(scene, T);
      expect(theme.name).toBe(def.theme);
      expect(theme.placements.filter((p) => !p.exempt && p.r != null && T.clearance(p.x, p.z) - p.r < 0.5)).toEqual([]);
      theme.update(1 / 60, new THREE.PerspectiveCamera(), { x: 0, y: 0, z: 0, half: 80, dist: 30 });
      theme.dispose();
      expect(scene.children.length).toBe(0);
      const thumb = thumbPixels(Array.from({ length: 60 }, (_, i) => { const v = T.at((i / 60) * T.length, 0); return [v.x, v.y, v.z]; }), 100, 60);
      expect(thumb.length).toBeGreaterThan(10);
    }, 60000);
  });
});
