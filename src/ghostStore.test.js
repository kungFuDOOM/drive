import { test, expect } from 'vitest';
import { withLivery, ghostTeam } from './ghostStore.js';
import { teamFromCustom, teamLivery } from './livery.js';

const car = (livery) => teamFromCustom({ name: 'Northline Racing', livery });
const LAP = { hz: 10, time: 60, samples: [[0, 0, 0], [1, 0, 0]] };
const then = car({ pattern: 'dart', c1: 0xd9dde6, c2: 0xe8472a, number: 7, fin: 'chrome' });
const now = car({ pattern: 'stripes', c1: 0xf06aa0, c2: 0x2a2a36, number: 17, fin: 'matte' });

test('a ghost wears the livery its lap was set in, not the current car', () => {
  const saved = JSON.parse(JSON.stringify(withLivery(LAP, then)));
  expect(saved).toMatchObject(LAP);
  expect(teamLivery(ghostTeam(saved, now))).toEqual(teamLivery(then));
});

test('a ghost with no or junk livery wears the current car, else the default one', () => {
  for (const livery of [undefined, 'junk', { pattern: 'nope' }]) expect(ghostTeam({ ...LAP, livery }, now)).toBe(now);
  expect(ghostTeam(LAP, null)).toEqual(teamFromCustom(null));
});
