import { describe, it, expect } from 'vitest';
import { createTracker, recordCheckpoints, checkpointGap, gapLabel } from './timingTower.js';

describe('timing tower gaps', () => {
  it('uses checkpoint time differences, laps down, and the leader label', () => {
    const tr = createTracker(2, 1000, 25);
    for (let t = 0.01; t < 10; t += 0.01) {
      recordCheckpoints(tr, 0, 50 * t, t, 0.01);
      recordCheckpoints(tr, 1, 40 * t, t, 0.01);
    }
    const order = [{ _ti: 0, progress: 500 }, { _ti: 1, progress: 400 }];
    expect(checkpointGap(tr, 1, 0)).toBeCloseTo(1.875, 3); // car 1 last crossed the 375 m checkpoint at 9.375 s; car 0 at 7.5 s
    expect(gapLabel(tr, order, 0, 4000)).toBe('LEADER');
    expect(gapLabel(tr, order, 1, 4000)).toBe('+1.875s');
    // swap: car 0 is listed behind car 1 but crossed every checkpoint earlier -> distance estimate, numeric, not a dash
    expect(checkpointGap(tr, 0, 1)).toBeLessThan(0);
    expect(gapLabel(tr, [{ _ti: 1, progress: 600, v: 40 }, { _ti: 0, progress: 590, v: 50 }], 1, 4000, 'interval')).toBe('+0.200s');
    // side by side (equal checkpoint times): numeric, never a dash
    const tr3 = createTracker(2, 1000, 25);
    for (let t = 0.01; t < 10; t += 0.01) { recordCheckpoints(tr3, 0, 50 * t, t, 0.01); recordCheckpoints(tr3, 1, 50 * t, t, 0.01); }
    expect(gapLabel(tr3, [{ _ti: 0, progress: 500, v: 50 }, { _ti: 1, progress: 500, v: 50 }], 1, 4000, 'interval')).toBe('+0.000s');
    // leader mode: numbers for trailing cars, even with no shared checkpoint yet
    const order2 = [{ _ti: 0, progress: 500, v: 50 }, { _ti: 1, progress: 400, v: 40 }];
    expect(gapLabel(tr, order2, 1, 4000)).toMatch(/^\+\d+\.\d{3}s$/);
    expect(gapLabel(createTracker(2, 1000, 25), order2, 1, 4000)).toMatch(/^\+\d+\.\d{3}s$/);
    expect(gapLabel(tr, [{ _ti: 0, progress: 12000 }, { _ti: 1, progress: 4000 }], 1, 4000)).toBe('+2 LAPS');
  });
});
