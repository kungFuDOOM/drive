import { describe, expect, it } from 'vitest';
import { PIT_ROW, Track } from './track.js';
import { TRACKS } from './tracks/index.js';
import { GANTRY_FOOT, GANTRY_PIT_OFFSET, pitGantryClearance, PIT_CAR_HALF, PIT_POLE_MARGIN } from './themes/pitRow.js';

const dailyMods = import.meta.glob(['./tracks/daily/*.js', '!./tracks/daily/*.test.js', '!./tracks/daily/index.js'], { eager: true });
const daily = Object.values(dailyMods).map((m) => m.default).filter((d) => d?.points && d.pit);

describe('pit lane clears the start gantry', () => {
  it('is wider than the old 16 m lane, and the gantry foot stays on the track side of the wall on every track', () => {
    expect(PIT_ROW.asphalt).toBeGreaterThan(16);
    expect(PIT_ROW.lane).toBeGreaterThan(4.5);
    expect(PIT_ROW.box).toBeGreaterThan(11.5);
    expect(PIT_ROW.garage).toBeGreaterThan(19);
    // Driving line clears the divider, and the apron props sit past the boxes.
    expect(PIT_ROW.lane).toBeGreaterThan(PIT_ROW.wall + PIT_ROW.wallThick + PIT_CAR_HALF + PIT_POLE_MARGIN);
    expect(PIT_ROW.garage - 1.85 - 0.7).toBeGreaterThan(PIT_ROW.box + PIT_CAR_HALF + PIT_POLE_MARGIN);
    // The pit-side leg, foot included, is behind the divider. Scenic posts stand past the asphalt.
    expect(GANTRY_PIT_OFFSET + GANTRY_FOOT / 2).toBeLessThan(PIT_ROW.wall - 0.15);
    expect(PIT_ROW.asphalt + 1.6).toBeGreaterThan(PIT_ROW.box + PIT_CAR_HALF + PIT_POLE_MARGIN);
    expect(PIT_ROW.asphalt + 1.6 + 0.6).toBeLessThan(PIT_ROW.garage);
    const all = [...TRACKS, ...daily];
    expect(all.length).toBeGreaterThan(20);
    for (const def of all) {
      const gap = pitGantryClearance(new Track(def));
      expect(gap, def.id).toBeGreaterThanOrEqual(PIT_POLE_MARGIN);
    }
  });
});
