import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import gantry from './gantry.js';
import cider from './cider.js';
import petalstone from './petalstone.js';
import { Track } from '../../track.js';
import { TRACKS } from '../index.js';
import { DAILY_ONLY_TRACKS } from './index.js';
import { Race, seededRandom } from '../../race.js';
import { createTheme } from '../../themes/index.js';
import { dailyMap } from '../../daily/schedule.js';

const MAPS = [
  [gantry, '2026-12-04', ['countdown', 'spaceport', 'dish', 'reeds']],
  [cider, '2026-12-05', ['barns', 'millwheel', 'applecrowns', 'pumpkins', 'haybales', 'mist', 'leaves']],
  [petalstone, '2026-12-06', ['marble', 'pool', 'petals']],
];

describe('daily maps for 4 to 6 December', () => {
  it('are scheduled, daily-only, and leave the days before them alone', () => {
    for (const [def, day] of MAPS) {
      expect(dailyMap(day).trackId).toBe(def.id);
      expect(DAILY_ONLY_TRACKS[def.id]).toBeTypeOf('function');
      expect(TRACKS.map((t) => t.id)).not.toContain(def.id);
    }
    const before = ['2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03'].map((d) => `${dailyMap(d).trackId} ${dailyMap(d).twist}`);
    expect(before).toEqual(['desert dry', 'citadel dry', 'highpine dry', 'dripwood dry', 'elsol dry']);
  });

  it.each(MAPS.map((m) => [m[0].id, ...m]))('%s: the solo AI laps it without leaving the asphalt or hitting a wall', (id, def) => {
    const T = new Track(def), race = new Race(T, { mode: 'tt', weather: 'dry', rng: seededRandom(1) });
    race.autopilot = true;
    const p = race.player;
    let off = 0, hits = 0;
    for (let k = 0; k < 60 * 150 && p.progress < T.length; k++) {
      race.step(1 / 60);
      hits += race.events.filter((e) => e.type === 'hit').length; race.events.length = 0;
      if (p.progress >= 0 && !['asphalt', 'pit', 'kerb'].includes(p.surface)) off++;
    }
    expect(p.progress).toBeGreaterThanOrEqual(T.length);
    expect([off, hits]).toEqual([0, 0]);
  }, 60000);

  it.each(MAPS.map((m) => [m[0].id, ...m]))('%s: its theme builds with its landmarks, keeps props off the road, animates and disposes', (id, def, day, names) => {
    const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
    globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx, style: {} }) };
    const T = new Track(def), scene = new THREE.Scene(), theme = createTheme(def.theme);
    theme.build(scene, T);
    expect(theme.name).toBe(def.theme);
    for (const name of [...names, 'horizon']) expect(scene.getObjectByName(name), name).toBeTruthy();
    expect(theme.placements.filter((p) => !p.exempt && p.r != null && T.clearance(p.x, p.z) - p.r < 0.5)).toEqual([]);
    for (const kind of { spaceport: ['launchpad', 'hangar', 'tank', 'dish', 'marsh'], orchard: ['barn', 'mill', 'appletree', 'pumpkins'], capital: ['obelisk', 'assembly', 'hall', 'pool', 'stand'] }[def.theme]) {
      expect(theme.placements.some((p) => p.kind === kind), kind).toBe(true);
    }
    // enough halls actually stand along the street (three footprint circles each)
    if (def.theme === 'capital') expect(theme.placements.filter((p) => p.kind === 'hall').length).toBeGreaterThan(60);
    theme.update(1 / 60, new THREE.PerspectiveCamera(), { x: 0, y: 0, z: 0, half: 80, dist: 30 });
    theme.dispose();
    expect(scene.children.length).toBe(0);
  }, 60000);
});
