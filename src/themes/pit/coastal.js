// Coastal pit row: a Monaco-style harbour paddock. Terracotta pitch over white stucco, a navy-and-white
// awning, a timber quay beam, marina clutter on the apron and an 80 board on the pit wall.
// Loose props go through carClears. Roof, shutters and the awning are on the building, above the cars.
// The Low preset keeps the pitch, the beam, the rail, the apron and one speed board. Stripes, tiles,
// shutters and apron props sit on the hi-detail mesh.
import { apronD, apronSpots, limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';

const NAVY = 0x1a6eae;
const CREAM = 0xf7f4ee;
const TILE = 0xc45a3a;
const TILE_DARK = 0xa84830;
const TIMBER = 0x6a5344;
const ROPE = 0xc4a882;
const SAND = 0xd9c7a4;
const BUOY = 0xe25a22;

const BOARD = { board: 0xf4f7fb, ink: 0x14324e, rim: 0xc41a14 };

function bayProps(track) {
  const spots = [];
  const add = (s, d, y, w, h, l, col) => spots.push({ mesh: 'hi', s, d, y, w, h, l, col });
  for (let k = 0; k < 10; k++) {
    const s = track.pit.boxStart + k * track.pit.boxStep + (k % 2 ? 1.2 : -1.2);
    const d = apronD(track, s, 0.8);
    const kind = k % 4;
    if (kind === 0) {
      add(s, d, 0.5, 0.26, 1.0, 0.26, CREAM);
      add(s, d, 0.78, 0.32, 0.12, 0.32, NAVY);
      add(s, d - 0.2, 0.82, 0.06, 0.06, 0.5, ROPE);
    } else if (kind === 1) {
      add(s, d, 0.55, 0.14, 1.1, 0.14, TIMBER);
      add(s, d, 1.32, 0.08, 0.1, 0.48, 0xf4f7fb);
      add(s, d, 0.98, 0.08, 0.1, 0.48, BUOY);
      add(s - 0.19, d, 1.15, 0.08, 0.34, 0.1, 0xf4f7fb);
      add(s + 0.19, d, 1.15, 0.08, 0.34, 0.1, BUOY);
    } else if (kind === 2) {
      add(s, d, 0.28, 0.7, 0.5, 0.55, 0x8a6848);
      add(s, d, 0.58, 0.62, 0.1, 0.48, 0x6e5038);
      add(s, d, 0.78, 0.28, 0.28, 0.28, NAVY);
    } else {
      add(s, d, 0.1, 0.72, 0.16, 0.72, ROPE);
      add(s, d, 0.24, 0.52, 0.14, 0.52, 0xb08a62);
      add(s, d, 0.36, 0.34, 0.12, 0.34, 0x8e6844);
    }
  }
  return spots;
}

function mapProps(track, id) {
  if (id !== 'tidewall') return [];
  const spots = [];
  for (let k = 0; k < 9; k++) {
    const s = track.pit.boxStart + k * track.pit.boxStep + 8;
    const d = apronD(track, s, 2.6);
    spots.push({ mesh: 'hi', s, d, y: 0.32, w: 0.42, h: 0.42, l: 0.42, col: BUOY });
    spots.push({ mesh: 'hi', s, d, y: 0.32, w: 0.18, h: 0.18, l: 0.18, col: CREAM });
  }
  return spots;
}

/** Loose geometry (tested for car clearance). Building dress is separate. */
export function coastalSpots(track, id) {
  return [
    ...apronSpots(track, SAND, 0xe7d7b8),
    ...limiterSpots(track, CREAM, 0xd23a32),
    railSpot(track, CREAM),
    ...speedBoardSpots(track, BOARD),
    ...bayProps(track),
    ...mapProps(track, id),
  ];
}

function roofPitch(ctx) {
  const p = (a, y, f) => ctx.Lp(a, y, f);
  const A = p(9.05, 6.7, -104), B = p(9.05, 6.7, 104), C = p(6.4, 7.55, 104), D = p(6.4, 7.55, -104);
  ctx.facade.quad(A, B, C, D, TILE);
  ctx.facade.quad(A, D, C, B, TILE_DARK);
  ctx.LB(ctx.facade, 9.15, 6.82, 0, 0.22, 0.26, 208, CREAM);
}

export function dressPit(ctx) {
  ctx = withFrame(ctx);
  ctx.facade.surface();
  ctx.hi.surface();
  ctx.props.surface();
  placeSpots(ctx, coastalSpots(ctx.track, ctx.id));
  roofPitch(ctx);
  // timber quay along the foot of the garage, on the apron side of the doors
  ctx.LB(ctx.facade, 9.7, 0.28, 0, 0.32, 0.28, 200, TIMBER);
  ctx.LB(ctx.facade, 9.95, 0.58, 0, 0.08, 0.08, 200, ROPE);
  // navy-and-white awning stripes, barrel tiles and shutters: Medium and High only
  for (let i = 0, f = -90; f <= 90.1; f += 6, i++) {
    ctx.LB(ctx.hi, 11.64, 4.46, f + 3, 0.1, 0.4, 5.5, i % 2 ? CREAM : NAVY);
  }
  for (let f = -96; f <= 96.1; f += 6) ctx.LB(ctx.hi, 8.55, 7.02, f, 0.55, 0.14, 0.7, iTone(f));
  for (let f = -56; f <= 56.1; f += 16) {
    ctx.LB(ctx.hi, 6.24, 8.1, f - 0.7, 0.06, 1.35, 0.22, NAVY);
    ctx.LB(ctx.hi, 6.24, 8.1, f + 0.7, 0.06, 1.35, 0.22, NAVY);
  }
  dressMap(ctx);
}

function iTone(f) {
  return ((Math.round(f / 6) % 3) === 0) ? TILE_DARK : TILE;
}

function dressMap(ctx) {
  const id = ctx.id;
  if (id === 'coastal') {
    // Saltspray's own mark: a banded harbour lamp on the roof, clear of race control
    ctx.LB(ctx.hi, 2.2, 10.9, 30, 0.8, 1.7, 0.8, CREAM);
    ctx.LB(ctx.hi, 2.2, 11.85, 30, 0.98, 0.24, 0.98, 0xb42318);
    ctx.LB(ctx.hi, 2.2, 12.2, 30, 0.58, 0.48, 0.58, CREAM);
    ctx.LB(ctx.hi, 2.2, 12.55, 30, 0.74, 0.18, 0.74, 0xb42318);
    ctx.LB(ctx.hi, 2.2, 12.78, 30, 0.14, 0.28, 0.14, 0x1c1e22);
  } else if (id === 'corniche') {
    // cliff-road balustrade along the terrace, in front of the metal rail
    for (let f = -84; f <= 84.1; f += 12) ctx.LB(ctx.hi, 8.55, 7.4, f, 0.38, 0.9, 0.38, 0xe4d8c4);
    ctx.LB(ctx.hi, 8.55, 7.9, 0, 0.28, 0.16, 168, 0xe4d8c4);
  } else if (id === 'tidewall') {
    ctx.LB(ctx.hi, 11.72, 4.95, 0, 0.08, 0.12, 190, NAVY);
  }
}
