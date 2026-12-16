import { describe, expect, it } from 'vitest';
import { Track } from '../../track.js';
import { LAMPWICK } from '../../tracks/lampwick.js';
import { DESERT } from '../../tracks/desert.js';
import lantern from '../../tracks/daily/lanternrow.js';
import embassy from '../../tracks/daily/embassycrescent.js';
import petal from '../../tracks/daily/petalstone.js';
import mesa from '../../tracks/daily/mesaswitch.js';
import oasis from '../../tracks/daily/oasisstrip.js';
import gantry from '../../tracks/daily/gantry.js';
import orbit from '../../tracks/daily/orbitdelta.js';
import { carClears } from './clear.js';
import { neonSpots } from './neonStreet.js';
import { capitalSpots } from './capital.js';
import { desertSpots } from './desertNight.js';
import { spaceportSpots } from './spaceport.js';

const MAPS = [
  [LAMPWICK, neonSpots],
  [lantern, neonSpots],
  [embassy, capitalSpots],
  [petal, capitalSpots],
  [DESERT, desertSpots],
  [mesa, desertSpots],
  [oasis, desertSpots],
  [gantry, spaceportSpots],
  [orbit, spaceportSpots],
];

describe('neon, capital, desert and spaceport pit props stay off the car paths', () => {
  it('keeps every standing rail and speed board clear of the lane and the boxes', () => {
    for (const [def, spotsOf] of MAPS) {
      const track = new Track(def);
      const spots = spotsOf(track).filter((s) => !s.paint && s.y - s.h * 0.5 < 2.45);
      expect(spots.length, def.id).toBeGreaterThan(0);
      for (const s of spots) {
        expect(carClears(track, s.s, s.d, s.w, s.l), `${def.id} @${s.s.toFixed(1)}`).toBe(true);
      }
    }
  });
});
