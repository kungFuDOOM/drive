// Start lights: every light, the fifth included, is lit for a readable time before lights out, and nothing starts before GO.
import { describe, it, expect } from 'vitest';
import { Race, LIGHTS_HOLD } from './race.js';
import { Track } from './track.js';
import { TRACKS } from './tracks/index.js';

const track = new Track(TRACKS[0]), dt = 1 / 60;

describe('start lights', () => {
  for (const mode of ['race', 'tt']) for (const roll of [0, 0.999]) {
    it(`${mode} (rng ${roll}): all five light, the fifth holds before lights out, then GO`, () => {
      const race = new Race(track, { mode, weather: 'dry', rng: () => roll });
      const lit = new Set(), beeps = [];
      let allLit = 0;
      for (let i = 0; i < 600 && race.phase === 'countdown'; i++) {
        race.step(dt);
        beeps.push(...race.events.filter((e) => e.type === 'light').map((e) => e.n));
        if (race.phase !== 'countdown') break;
        race.events.length = 0;
        for (let n = 1; n <= race.lights; n++) lit.add(n);
        if (race.lights === 5) allLit += dt;
        expect(race.time).toBe(0);
        for (const c of race.cars) expect(c.v).toBe(0);
      }
      expect([...lit]).toEqual([1, 2, 3, 4, 5]);
      expect(beeps.at(-1)).toBe(5);
      expect(allLit).toBeGreaterThanOrEqual(LIGHTS_HOLD - 2 * dt);
      expect(race.phase).toBe('racing');
      expect(race.lights).toBe(0);
      expect(race.events.some((e) => e.type === 'go')).toBe(true);
    });
  }
});
