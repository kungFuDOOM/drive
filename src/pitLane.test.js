import { describe, expect, it } from 'vitest';
import { Track } from './track.js';
import { TRACKS } from './tracks/index.js';
import { pitGantryClearance, PIT_POLE_MARGIN } from './themes/pitRow.js';

const dailyMods = import.meta.glob(['./tracks/daily/*.js', '!./tracks/daily/*.test.js', '!./tracks/daily/index.js'], { eager: true });
const daily = Object.values(dailyMods).map((m) => m.default).filter((d) => d?.points && d.pit);

describe('pit lane clears the start gantry', () => {
  it('keeps the lane and the boxes a margin away from the pit-side gantry leg on every track', () => {
    const all = [...TRACKS, ...daily];
    expect(all.length).toBeGreaterThan(20);
    for (const def of all) {
      const gap = pitGantryClearance(new Track(def));
      expect(gap, def.id).toBeGreaterThanOrEqual(PIT_POLE_MARGIN);
    }
  });
});
