// Hand-placed set pieces for a daily map. A track's `scenery(ctx)` calls these with the theme build
// context. Nothing here runs unless that track asks: career circuits and the other daily maps are untouched.
//
// Box axes after a yaw of the track heading: local X is across the road (left positive), local Z runs
// down the road. kit.solids().box(x, y, z, across, height, along, color, yaw) matches that.
import * as THREE from 'three';
import { PIT_ROW } from '../track.js';
import { kit } from './sceneryKit.js';

/** First contiguous run of samples whose section is `name`. A section that wraps the start line is not one run. */
export function sectionRun(T, name) {
  let i0 = -1, i1 = -1;
  for (let i = 0; i < T.n; i++) if (T.sectionName(i) === name) { if (i0 < 0) i0 = i; i1 = i; }
  if (i0 < 0) return null;
  return { i0, i1, s0: i0 * T.ds, s1: i1 * T.ds, mid: ((i0 + i1) / 2) * T.ds };
}

/** +1 = left of travel. The outside of a bend is the side the car is not turning toward. */
export function outsideSide(T, s) {
  const i = Math.floor(((s % T.length) + T.length) % T.length / T.ds) % T.n;
  return T.kappaS[i] >= 0 ? -1 : 1;
}

function atS(T, s) {
  s = ((s % T.length) + T.length) % T.length;
  const i = Math.floor(s / T.ds) % T.n;
  return { s, i, th: T.theta[i] };
}

/**
 * Posts just outside the walls and a beam clear of the car. `lower` (metres under the main beam) adds a
 * second crosspiece, the way a torii or a tunnel portal has two.
 */
export function spanOver(solids, T, s, opt = {}) {
  const { i, th } = atS(T, s);
  const out = opt.out ?? 0.8;
  // In the pit the post stands past the asphalt, short of the garage, so it is not in the lane.
  const dl = T.pitTaper[i] > 0.02 ? T.half[i] + PIT_ROW.asphalt + 1.6 : T.leftWall[i] + out;
  const dr = -(T.rightWall[i] + out);
  const A = T.at(s, dl), B = T.at(s, dr);
  const h = opt.lift ?? 8.4;
  const pw = opt.pw ?? 0.7;
  const post = opt.post ?? 0x2a241c, beam = opt.beam ?? 0x1c140e;
  solids.box(A.x, A.y + h / 2, A.z, pw, h, pw, post, th);
  solids.box(B.x, B.y + h / 2, B.z, pw, h, pw, post, th);
  const mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2, my = (A.y + B.y) / 2 + h;
  const span = Math.hypot(B.x - A.x, B.z - A.z) + pw;
  solids.box(mx, my, mz, span, opt.bh ?? 0.72, opt.along ?? 0.9, beam, th);
  if (opt.lower) solids.box(mx, my - opt.lower, mz, span - 1.4, opt.bh2 ?? 0.4, opt.along2 ?? 0.55, opt.lowerCol ?? beam, th);
  return { mx, mz, my, th, span };
}

/** Grandstands along a named section. `side` defaults to the outside of the bend. */
export function standsAlong(ctx, name, opt = {}) {
  const run = sectionRun(ctx.T, name);
  if (!run) return;
  const T = ctx.T;
  const every = opt.every ?? 56, len = opt.len ?? 36, rows = opt.rows ?? 4;
  for (let s = run.s0 + (opt.inset ?? 16); s < run.s1 - 12; s += every) {
    const side = opt.side ?? outsideSide(T, s);
    const i = Math.floor(s / T.ds) % T.n;
    if (side > 0 && T.pitTaper[i] > 0.02) continue;
    const w = side > 0 ? T.leftWall[i] : T.rightWall[i];
    for (const extra of [8, 14, 22, 32]) if (ctx.stand(s, side * (w + extra), len, rows, side)) break;
  }
}

/** Claim a round footprint off to one side of a named corner and hand it to `draw(spot, heading, side)`. */
export function atCorner(k, ctx, name, draw, opt = {}) {
  const run = sectionRun(ctx.T, name);
  if (!run) return null;
  const T = ctx.T;
  const s = run.s0 + (run.s1 - run.s0) * (opt.u ?? 0.5);
  const side = opt.side ?? outsideSide(T, s);
  const { i, th } = atS(T, s);
  const w = side > 0 ? T.leftWall[i] : T.rightWall[i];
  const p0 = T.at(s, side * (w + (opt.extra ?? 18)));
  const spot = k.claim(opt.kind ?? 'setpiece', p0.x, p0.z, opt.r ?? 11, opt.reach ?? 80);
  if (!spot) return null;
  draw(spot, th, side);
  return spot;
}

/** Walls, a roof lip and an optional sign band. `d` is the depth across the road, `w` the length along it. */
export function hall(solids, spot, th, spec) {
  const { x, y, z } = spot;
  const w = spec.w ?? 18, d = spec.d ?? 12, h = spec.h ?? 12;
  solids.box(x, y + 0.4, z, d + 1.4, 0.8, w + 1.4, spec.plinth ?? spec.wall, th);
  solids.box(x, y + h / 2 + 0.6, z, d, h, w, spec.wall, th);
  solids.box(x, y + h + 1.15, z, d + 1.4, 0.9, w + 1.4, spec.roof, th);
  if (spec.band != null) solids.box(x, y + h * 0.7, z, d + 0.3, spec.bandH ?? 1.3, w * 0.62, spec.band, th);
  if (spec.sign != null) solids.box(x, y + h + 3.1, z, 0.7, 2.8, Math.min(9, w * 0.55), spec.sign, th);
}

/** Poles and lamps just outside one wall, every `every` metres along a named section. */
export function lampsAlong(built, glow, T, name, opt = {}) {
  const run = sectionRun(T, name);
  if (!run) return;
  const side = opt.side ?? -1;
  const every = opt.every ?? 42;
  for (let s = run.s0 + 8; s < run.s1 - 6; s += every) {
    const { i, th } = atS(T, s);
    if (side > 0 && T.pitTaper[i] > 0.02) continue;
    const w = side > 0 ? T.leftWall[i] : T.rightWall[i];
    const p = T.at(s, side * (w + (opt.out ?? 1.4)));
    const h = opt.h ?? 5.4;
    built.box(p.x, p.y + h / 2, p.z, 0.22, h, 0.22, opt.post ?? 0x241c14, th);
    if (glow) glow.box(p.x, p.y + h + 0.15, p.z, opt.lamp ?? 0.85, opt.lampH ?? 1.05, opt.lamp ?? 0.85, 0xffffff, th);
  }
}

/** Bright unlit mesh. Vertex colours stay white; `color` (linear, may be above 1) is the lamp colour. */
export function glowMesh(ctx, solids, name, color) {
  if (!solids.parts.length) return null;
  const mat = ctx.keep(new THREE.MeshBasicMaterial({ vertexColors: true, color, toneMapped: false }));
  return solids.mesh(name, mat, false);
}

export function pieces(ctx) {
  return { k: kit(ctx), T: ctx.T };
}
