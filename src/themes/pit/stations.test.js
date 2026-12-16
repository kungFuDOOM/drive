import { describe, expect, it } from 'vitest';
import { Track } from '../../track.js';
import { CITADEL } from '../../tracks/citadel.js';
import { DRIPWOOD } from '../../tracks/dripwood.js';
import { HIGHPINE } from '../../tracks/highpine.js';
import millpond from '../../tracks/daily/millpond.js';
import torii from '../../tracks/daily/torii.js';
import ardenne from '../../tracks/daily/ardenne.js';
import mosshollow from '../../tracks/daily/mosshollow.js';
import larchwood from '../../tracks/daily/larchwood.js';
import { PIT_ROW } from '../../track.js';
import { BOARD_D, EAVE_D, boardStations } from './place.js';

const MAPS = [CITADEL, millpond, torii, DRIPWOOD, ardenne, mosshollow, HIGHPINE, larchwood];
const CAR = 1.4;

describe('themed pit rows stay off the driven path', () => {
  it('keeps standing boards and the eave past the lane and the boxes', () => {
    for (const def of MAPS) {
      const T = new Track(def);
      for (const s of boardStations(T)) {
        const ss = ((s % T.length) + T.length) % T.length;
        const i = Math.floor(ss / T.ds) % T.n;
        const d = T.halfAt(ss) + BOARD_D;
        expect(d - T.laneD(i) - CAR, `${def.id} board lane`).toBeGreaterThan(2);
        expect(d - T.boxD(i) - CAR, `${def.id} board box`).toBeGreaterThan(2);
        expect(d - CAR * 0.2, `${def.id} board asphalt`).toBeGreaterThan(T.halfAt(ss) + PIT_ROW.asphalt);
      }
      const eave = T.halfAt(0) + EAVE_D;
      expect(eave - (T.boxD(0) + CAR), `${def.id} eave box`).toBeGreaterThan(1.2);
      expect(eave, `${def.id} eave lane`).toBeGreaterThan(T.halfAt(0) + PIT_ROW.lane + 3.8);
    }
  });
});
