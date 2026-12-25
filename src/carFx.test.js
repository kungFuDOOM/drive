import { describe, it, expect } from 'vitest';
import { CarFx, hash01, MAX_PARTICLES } from './carFx.js';
import { makeCar } from './cars.js';
import { TEAMS } from './teams.js';

const car = (o = {}) => ({ id: 3, v: 50, surface: 'asphalt', lockup: 0, wheelSlip: 0, wheelspin: 0, ...o });
const pose = { x: 10, y: 1, z: 20, theta: 0.4 };
const frames = (fx, c, m, n, dt = 1 / 60) => { for (let k = 0; k < n; k++) { pose.x += Math.sin(pose.theta) * c.v * dt; pose.z += Math.cos(pose.theta) * c.v * dt; fx.emitCar(c, m, pose, dt); fx.update(dt); } };

describe('tyre effects pool', () => {
  it('hash is deterministic and in [0,1)', () => {
    expect(hash01(3, 7)).toBe(hash01(3, 7));
    for (let i = 0; i < 200; i++) { const h = hash01(i, 9); expect(h).toBeGreaterThanOrEqual(0); expect(h).toBeLessThan(1); }
    expect(hash01(1, 2)).not.toBe(hash01(2, 1));
  });
  it('dust on grass and gravel, none on asphalt; particles die; the pool never grows', () => {
    const fx = new CarFx(), m = makeCar('gp', TEAMS[0], false, false, 0);
    frames(fx, car(), m, 60); expect(fx.alive()).toBe(0);
    frames(fx, car({ surface: 'grass' }), m, 60); expect(fx.alive()).toBeGreaterThan(5);
    const n = fx.points.geometry.attributes.position.count; expect(n).toBe(MAX_PARTICLES);
    frames(fx, car({ surface: 'gravel', v: 80 }), m, 600); expect(fx.alive()).toBeLessThanOrEqual(MAX_PARTICLES);
    for (let k = 0; k < 240; k++) fx.update(1 / 60); expect(fx.alive()).toBe(0);
  });
  it('lock-up makes grey tyre smoke at the front wheels and skid marks on tarmac; wheelspin launch makes none', () => {
    const fx = new CarFx(), m = makeCar('gp', TEAMS[0], false, false, 0);
    frames(fx, car({ lockup: 0.9, wheelSlip: 0.9 }), m, 90);
    expect(fx.alive()).toBeGreaterThan(10);
    let white = 0; for (let i = 0; i < fx.max; i++) if (fx.life[i] > 0 && fx.col[i * 4] > 0.6) white++;
    expect(white).toBe(0);
    expect(fx.mCount).toBeGreaterThan(5);
    const fy = new CarFx(); frames(fy, car({ wheelspin: 0.8, v: 20 }), m, 60); expect(fy.alive()).toBe(0);
    const fz = new CarFx(); frames(fz, car({ lockup: 0.9, surface: 'grass' }), m, 60); expect(fz.mCount).toBe(0); // no marks on grass
  });
  it('a car sliding well past its grip limit leaves thin rear smoke and lighter marks than a lock-up; cornering at the limit leaves none', () => {
    const run = (o) => { const fx = new CarFx(), m = makeCar('gp', TEAMS[0], false, false, 0); frames(fx, car(o), m, 90); return fx; };
    const clean = run({ latFrac: 1.1 }), slide = run({ latFrac: 2.4 }), lock = run({ lockup: 0.9 });
    expect(clean.alive()).toBe(0); expect(clean.mCount).toBe(0);
    expect(slide.alive()).toBeGreaterThan(5); expect(slide.mCount).toBeGreaterThan(5);
    expect(lock.alive()).toBeGreaterThan(slide.alive());
    expect(Math.max(...slide.mk)).toBeLessThan(Math.max(...lock.mk));
  });
  it('is deterministic (no Math.random) and does nothing for ghosts or a stopped clock', () => {
    const run = () => { pose.x = 10; pose.z = 20; const fx = new CarFx(), m = makeCar('gp', TEAMS[0], false, false, 0); frames(fx, car({ lockup: 0.8, surface: 'asphalt' }), m, 40); frames(fx, car({ surface: 'gravel' }), m, 40); return Array.from(fx.px).concat(Array.from(fx.col)).join(); };
    expect(run()).toBe(run());
    const fx = new CarFx(), ghost = makeCar('gp', TEAMS[0], false, true, 0);
    frames(fx, car({ lockup: 1, surface: 'grass' }), ghost, 30); expect(fx.alive()).toBe(0);
    const m = makeCar('gp', TEAMS[0], false, false, 0);
    for (let k = 0; k < 30; k++) fx.emitCar(car({ lockup: 1 }), m, pose, 0); expect(fx.alive()).toBe(0);
  });
  it('is one Points + one mesh (2 draw calls for the whole field), skid ring buffer wraps', () => {
    const fx = new CarFx(64, 8);
    for (let i = 0; i < 20; i++) fx.mark(i, 0, i + 1, 0, 0, 0.1);
    expect(fx.mCount).toBe(8); expect(fx.mnext).toBe(20 % 8);
    expect(fx.points.isPoints).toBe(true); expect(fx.marks.isMesh).toBe(true);
    fx.clear(); expect(fx.alive()).toBe(0); expect(fx.mCount).toBe(0);
  });

  it('sparks fire on wall scrape, car contact, and impact bursts, hide when idle, and scale with quality', () => {
    const fx = new CarFx(), m = makeCar('gp', TEAMS[0], false, false, 0);
    // Dry clean driving emits zero sparks and keeps sparks mesh hidden (0 draw calls)
    frames(fx, car(), m, 30);
    expect(fx.aliveSparks()).toBe(0);
    expect(fx.sparks.visible).toBe(false);

    // Wall scrape throws continuous bright sparks that bounce and eventually expire
    frames(fx, car({ scrape: 0.15, v: 55 }), m, 20);
    expect(fx.aliveSparks()).toBeGreaterThan(8);
    expect(fx.sparks.visible).toBe(true);
    for (let k = 0; k < 60; k++) fx.update(1 / 60);
    expect(fx.aliveSparks()).toBe(0);
    expect(fx.sparks.visible).toBe(false);

    // Impact bursts scale down on Low vs High and stay deterministic
    const runImpact = (q) => {
      const f = new CarFx(); f.setQuality(q, 1);
      f.emitImpact(car({ v: 60 }), { x: 0, y: 0, z: 0, theta: 0, d: 8 }, 0.9, 'wall');
      f.update(1 / 60);
      return { n: f.aliveSparks(), verts: Array.from(f.sverts.slice(0, 48)).join() };
    };
    const hi = runImpact(2), hi2 = runImpact(2), lo = runImpact(0);
    expect(hi.n).toBe(hi2.n);
    expect(hi.verts).toBe(hi2.verts);
    expect(hi.n).toBeGreaterThan(lo.n);
    expect(lo.n).toBeGreaterThanOrEqual(4);
  });

  it('wet road and rain rooster-tail spray scales with wetness, speed, quality, and hides when dry or weatherFx off', () => {
    const fx = new CarFx(), m = makeCar('gp', TEAMS[0], false, false, 0);
    const runSpray = (c, opts, n = 40) => {
      for (let k = 0; k < n; k++) {
        pose.x += Math.sin(pose.theta) * c.v * (1 / 60);
        pose.z += Math.cos(pose.theta) * c.v * (1 / 60);
        fx.emitCar(c, m, pose, 1 / 60, 'gp', opts);
        fx.update(1 / 60);
      }
    };
    // Dry asphalt: 0 spray, hidden mesh
    runSpray(car({ v: 60 }), { wetness: 0, rain: 0 }, 30);
    expect(fx.aliveSpray()).toBe(0);
    expect(fx.spray.visible).toBe(false);

    // Wet road at speed: generates rooster-tail spray plume
    runSpray(car({ v: 65 }), { wetness: 0.8, rain: 0.6 }, 45);
    const hiSpray = fx.aliveSpray();
    expect(hiSpray).toBeGreaterThan(15);
    expect(fx.spray.visible).toBe(true);

    // Low quality caps active spray pool well below High
    const loFx = new CarFx(), loM = makeCar('gp', TEAMS[0], false, false, 0);
    loFx.setQuality(0, 1);
    for (let k = 0; k < 120; k++) { loFx.emitCar(car({ v: 75 }), loM, pose, 1 / 60, 'gp', { wetness: 1, rain: 1 }); loFx.update(1 / 60); }
    expect(loFx.aliveSpray()).toBeGreaterThan(0);
    expect(loFx.aliveSpray()).toBeLessThanOrEqual(96);

    // weatherFx = off (scale 0) clears and suppresses spray completely
    fx.setQuality(2, 0);
    expect(fx.aliveSpray()).toBe(0);
    expect(fx.spray.visible).toBe(false);
    runSpray(car({ v: 70 }), { wetness: 1, rain: 1 }, 20);
    expect(fx.aliveSpray()).toBe(0);
  });
});

