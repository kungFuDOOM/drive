import { describe, expect, it } from 'vitest';
import { Track } from '../../track.js';
import { COASTAL } from '../../tracks/coastal.js';
import corniche from '../../tracks/daily/corniche.js';
import tidewall from '../../tracks/daily/tidewall.js';
import cider from '../../tracks/daily/cider.js';
import haywire from '../../tracks/daily/haywire.js';
import elsol from '../../tracks/daily/elsol.js';
import pinatapass from '../../tracks/daily/pinatapass.js';
import zocalo from '../../tracks/daily/zocalo.js';
import { PIT_ROW } from '../../track.js';
import { GANTRY_PIT_OFFSET } from '../pitRow.js';
import { carClears, speedLimitKmh } from './clear.js';
import { coastalSpots } from './coastal.js';
import { orchardSpots } from './orchard.js';
import { fiestaSpots } from './fiesta.js';

const MAPS = [
  [COASTAL, coastalSpots],
  [corniche, coastalSpots],
  [tidewall, coastalSpots],
  [cider, orchardSpots],
  [haywire, orchardSpots],
  [elsol, fiestaSpots],
  [pinatapass, fiestaSpots],
  [zocalo, fiestaSpots],
];

describe('pit-row props stay off the car paths', () => {
  it('rejects the lane, the boxes and the gantry foot, and keeps every dressed prop clear', () => {
    const coastal = new Track(COASTAL);
    const half = coastal.halfAt(0);
    expect(carClears(coastal, 0, half + PIT_ROW.lane, 0.4, 0.4)).toBe(false);
    expect(carClears(coastal, 20, half + PIT_ROW.box, 0.4, 0.4)).toBe(false);
    expect(carClears(coastal, 0, half + GANTRY_PIT_OFFSET, 0.4, 0.4)).toBe(false);
    expect(carClears(coastal, 20, half + PIT_ROW.garage - 1.2, 0.6, 0.8)).toBe(true);
    for (const [def, spotsOf] of MAPS) {
      const track = new Track(def);
      expect(speedLimitKmh(track)).toBe(80);
      const spots = spotsOf(track, def.id).filter((s) => !s.paint && s.y - s.h * 0.5 < 2.45);
      expect(spots.length, def.id).toBeGreaterThan(10);
      for (const s of spots) {
        expect(carClears(track, s.s, s.d, s.w, s.l), `${def.id} @${s.s.toFixed(1)},${s.d.toFixed(1)}`).toBe(true);
      }
    }
  });
});
