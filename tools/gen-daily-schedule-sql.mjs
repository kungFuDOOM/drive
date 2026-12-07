#!/usr/bin/env node
// Prints the server's copy of the daily schedule (drive.daily_schedule) as one insert, from src/daily/schedule.js.
// Paste it into a NEW migration; never edit an applied one. Past days never change, so start a later run at the
// first day that differs:   node tools/gen-daily-schedule-sql.mjs [from] [to]
import { addDays } from '../src/daily/date.js';
import { FIRST_DAILY_DAY, dailyMap } from '../src/daily/schedule.js';

const [from = FIRST_DAILY_DAY, to = '2027-12-31'] = process.argv.slice(2);
const rows = [];
for (let id = from; id <= to; id = addDays(id, 1)) {
  const { trackId, twist } = dailyMap(id);
  rows.push(`  ('${id}', '${trackId}', '${twist}')`);
}
console.log(`insert into drive.daily_schedule (day_id, track_id, twist) values\n${rows.join(',\n')}\non conflict (day_id) do update set track_id = excluded.track_id, twist = excluded.twist;`);
