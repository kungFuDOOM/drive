import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import marigold from './marigold.js';
import { Track } from '../../track.js';
import { TRACKS } from '../index.js';
import { carPose } from '../../pose.js';
import { Race, seededRandom } from '../../race.js';
import { createTheme } from '../../themes/index.js';

const T = new Track(marigold);

describe('daily map marigold', () => {
  it('banks one long right-hander: the inside edge stays put and the outside rises', () => {
    let turn = 0, peak = 0;
    for (let i = 0; i < T.n; i++) if (T.bank[i] > 0.02) { turn -= T.kappa[i] * T.ds; if (T.bank[i] > T.bank[peak]) peak = i; }
    expect(turn * 180 / Math.PI).toBeGreaterThan(200); // positive = turning right
    const s = peak * T.ds, hw = T.half[peak];
    expect(T.at(s, -hw).y).toBeCloseTo(T.yAt(s), 1);
    expect(T.at(s, hw).y - T.yAt(s)).toBeGreaterThan(5);
    expect(T.bankGripAt(peak, hw * 0.8)).toBeGreaterThan(T.bankGripAt(peak, -hw * 0.8)); // the high line grips more
    const pose = carPose(T, s, undefined, 4);
    expect(pose.y).toBeCloseTo(T.surfaceY(s, 4), 1);
    // the sense main.js applies to the car body: its left (+x, outside) side goes up
    expect(new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), pose.roll).y).toBeGreaterThan(0.25);
  });

  it('leaves every flat circuit exactly flat', () => {
    for (const def of TRACKS) {
      const F = new Track(def);
      expect([F.bank, F.liftAt(100, 5), F.bankGripAt(100, 5), F.bankAt(300)], def.id).toEqual([null, 0, 1, 0]);
    }
  });

  it('the solo AI laps it without leaving the asphalt or hitting a wall', () => {
    const race = new Race(T, { mode: 'tt', weather: 'dry', rng: seededRandom(1) });
    race.autopilot = true;
    const p = race.player;
    let off = 0, hits = 0;
    for (let k = 0; k < 60 * 120 && p.progress < T.length; k++) {
      race.step(1 / 60);
      hits += race.events.filter((e) => e.type === 'hit').length; race.events.length = 0;
      if (p.progress >= 0 && !['asphalt', 'pit', 'kerb'].includes(p.surface)) off++;
    }
    expect(p.progress).toBeGreaterThanOrEqual(T.length);
    expect([off, hits]).toEqual([0, 0]);
  }, 60000);

  it('its theme builds, animates and disposes, with the bowl stands in and no prop on the road', () => {
    const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
    globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx, style: {} }) };
    const scene = new THREE.Scene(), theme = createTheme(marigold.theme);
    theme.build(scene, T);
    expect(theme.name).toBe(marigold.theme);
    expect(theme.placements.filter((p) => p.kind === 'stand').length).toBeGreaterThan(10);
    for (const name of ['marigolds', 'bunting', 'balloon', 'confetti', 'horizon']) expect(scene.getObjectByName(name), name).toBeTruthy();
    const bad = theme.placements.filter((p) => !p.exempt && p.r != null && T.clearance(p.x, p.z) - p.r < 0.5);
    expect(bad).toEqual([]);
    theme.update(1 / 60, new THREE.PerspectiveCamera(), { x: 0, y: 0, z: 0, half: 80, dist: 30 });
    theme.dispose();
    expect(scene.children.length).toBe(0);
  }, 60000);
});
