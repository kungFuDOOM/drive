import { describe, it, expect, beforeAll } from 'vitest';
import * as THREE from 'three';
import { Track } from './track.js';
import { findTrack } from './tracks/index.js';
import ardenne from './tracks/daily/ardenne.js';
import { Race } from './race.js';
import { createTheme } from './themes/index.js';
import { DAILY_RULES, applyTwist } from './daily/rules.js';
import { dailyMap } from './daily/schedule.js';

function stubDocument() {
  const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx, style: {} }) };
}

const dailyRace = (dayId) => {
  const map = dailyMap(dayId);
  const r = new Race(new Track(findTrack('citadel')), { ...DAILY_RULES, weather: map.twist });
  applyTwist(r, map.twist);
  return { map, r };
};

describe('daily weather and starting tyres agree', () => {
  it('today (2026-12-11, Ardenne Ridge) is a dry daily and starts on dry tyres', () => {
    const { map, r } = dailyRace('2026-12-11');
    expect(map.twist).toBe('dry');
    expect([r.rain, r.wetness, r.player.tire]).toEqual([0, 0, 'dry']);
  });

  it('a rain daily starts wet with the player on wet tyres', () => {
    const { map, r } = dailyRace('2026-12-13');
    expect(map.twist).toBe('rain');
    expect(r.rain).toBe(1);
    expect(r.wetness).toBeGreaterThanOrEqual(0.7);
    expect(r.player.tire).toBe('wet');
  });
});

describe('no cosmetic rain: the forest look follows the real weather everywhere', () => {
  let scene, theme;
  beforeAll(() => {
    stubDocument();
    scene = new THREE.Scene();
    theme = createTheme(ardenne.theme);
    theme.build(scene, new Track(ardenne));
  }, 60000);

  it('no theme keeps a cosmetic rain or wet floor', async () => {
    const { FOREST_STYLE } = await import('./themes/forest.js');
    expect(FOREST_STYLE.ambientRain || 0).toBe(0);
    expect(FOREST_STYLE.ambientWet || 0).toBe(0);
  });

  it('dry weather looks dry (menus, daily preview and races alike), wet weather still looks wet', () => {
    const puddles = () => theme.group.getObjectByName('puddles');
    theme.setWeather({ rain: 0, wetness: 0 });
    expect(theme.fx.rain).toBe(0);
    expect(puddles()?.visible).toBe(false);
    theme.setWeather({ rain: 1, wetness: 1 });
    expect(theme.fx.rain).toBe(1);
    expect(puddles()?.visible).toBe(true);
    theme.setWeather({ rain: 0, wetness: 0 });
    expect(theme.fx.rain).toBe(0);
    expect(puddles()?.visible).toBe(false);
  });
});
