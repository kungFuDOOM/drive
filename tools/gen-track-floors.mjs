#!/usr/bin/env node
// Prints the per-track minimum lap times (drive.track_floors) as one insert. Takes a few minutes.
// Each floor is MARGIN x the fastest dry solo AI lap in the daily's car and handling, over several pace factors.
// Run it for a new or reshaped circuit and paste the rows into a NEW migration:   node tools/gen-track-floors.mjs [ids...]
import { soloLaps } from '../src/aiSim.js';
import { DAILY_RULES } from '../src/daily/rules.js';
import { ROTATIONS } from '../src/daily/schedule.js';
import { DAILY_ONLY_TRACKS, dailyTracks } from '../src/tracks/daily/index.js';

const MARGIN = 0.7;
const FACTORS = [1.0, 1.1, 1.18, 1.25, 1.3]; // 1.18 is the clean limit driver; faster ones may be ragged but quicker
const ids = process.argv.length > 2 ? process.argv.slice(2) : [...new Set([...ROTATIONS.flatMap((r) => r.tracks), ...Object.keys(DAILY_ONLY_TRACKS)])];

const rows = [];
for (const id of ids) {
  if (dailyTracks.has(id) && !await dailyTracks.load(id)) throw new Error(`could not load ${id}`);
  const laps = FACTORS.map((f) => soloLaps(id, f, { laps: 3, difficulty: DAILY_RULES.difficulty }).lap).filter((t) => t > 0);
  const ai = Math.round(Math.min(...laps) * 1000);
  console.error(`${id.padEnd(16)} ai ${ai}  floor ${Math.round(ai * MARGIN)}`);
  rows.push({ id, ai, floor: Math.round(ai * MARGIN) });
}
console.log(`insert into drive.track_floors (track_id, min_ms) values\n${rows.map((r, i) => `  ('${r.id}', ${r.floor})${i < rows.length - 1 ? ',' : ''} -- ai ${r.ai}`).join('\n')}\non conflict (track_id) do update set min_ms = excluded.min_ms;`);
