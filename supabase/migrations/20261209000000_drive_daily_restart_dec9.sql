-- Daily restart: the 15 new daily maps start on 2026-12-09 (every other day, to 2027-01-06). Rows from
-- node tools/gen-daily-schedule-sql.mjs 2026-12-09 2027-01-06. Past days are unchanged.

insert into drive.daily_schedule (day_id, track_id, twist) values
  ('2026-12-09', 'tidewall', 'dry'),
  ('2026-12-10', 'highpine', 'dry'),
  ('2026-12-11', 'ardenne', 'dry'),
  ('2026-12-12', 'citadel', 'dry'),
  ('2026-12-13', 'torii', 'rain'),
  ('2026-12-14', 'dripwood', 'dry'),
  ('2026-12-15', 'lanternrow', 'dry'),
  ('2026-12-16', 'dripwood', 'rain'),
  ('2026-12-17', 'oasisstrip', 'dry'),
  ('2026-12-18', 'lampwick', 'dry'),
  ('2026-12-19', 'larchwood', 'dry'),
  ('2026-12-20', 'desert', 'dry'),
  ('2026-12-21', 'millpond', 'dry'),
  ('2026-12-22', 'highpine', 'rain'),
  ('2026-12-23', 'embassycrescent', 'dry'),
  ('2026-12-24', 'dripwood', 'rain'),
  ('2026-12-25', 'pinatapass', 'dry'),
  ('2026-12-26', 'citadel', 'dry'),
  ('2026-12-27', 'orbitdelta', 'dry'),
  ('2026-12-28', 'citadel', 'dry'),
  ('2026-12-29', 'haywire', 'dry'),
  ('2026-12-30', 'dripwood', 'dry'),
  ('2026-12-31', 'corniche', 'dry'),
  ('2027-01-01', 'desert', 'rain'),
  ('2027-01-02', 'mosshollow', 'dry'),
  ('2027-01-03', 'highpine', 'dry'),
  ('2027-01-04', 'zocalo', 'dry'),
  ('2027-01-05', 'desert', 'dry'),
  ('2027-01-06', 'mesaswitch', 'dry')
on conflict (day_id) do update set track_id = excluded.track_id, twist = excluded.twist;
