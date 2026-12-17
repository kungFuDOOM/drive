import { describe, it, expect } from 'vitest';
import { TRACKS, QUICKPLAY_IDS, loadQuickplayTracks, quickplayGroups } from './index.js';

describe('Quick Play track list', () => {
  it('lists all 25 tracks: the 6 main ones first, then the 19 daily maps, each loadable', async () => {
    const list = await loadQuickplayTracks();
    expect(list).toHaveLength(25);
    expect(QUICKPLAY_IDS).toHaveLength(25);
    expect(list.map((t) => t.id)).toEqual(QUICKPLAY_IDS);
    expect(list.slice(0, 6)).toEqual(TRACKS);
    expect(new Set(list.map((t) => t.id)).size).toBe(25);
    for (const t of list) expect(t.points.length, t.id).toBeGreaterThan(3);
  });

  it('groups that list into Main, then Daily, without reordering', () => {
    const { main, daily } = quickplayGroups([TRACKS[0], { id: 'elsol', name: 'El Sol' }, TRACKS[1]]);
    expect(main).toEqual([TRACKS[0], TRACKS[1]]);
    expect(daily).toEqual([{ id: 'elsol', name: 'El Sol' }]);
  });
});
