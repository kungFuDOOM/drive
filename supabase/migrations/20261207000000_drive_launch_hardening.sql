-- Launch hardening: a lap must be on the day's circuit, no faster than that circuit allows, and carry a path of
-- about its own length; the sender's address is read from a header the sender cannot set. Apply after
-- 20261130000000_drive_profiles.sql. The signature of drive_submit_run is unchanged, so open tabs keep working.
-- These checks only raise the cost of a made-up lap: the client still reports its own time.

-- The server's copy of src/daily/schedule.js (node tools/gen-daily-schedule-sql.mjs). A schedule change needs a new
-- migration with the rows for the days it changes; days without a row are not checked.
create table if not exists drive.daily_schedule (
  day_id text primary key,
  track_id text not null,
  twist text not null
);
alter table drive.daily_schedule enable row level security; -- no policies
revoke all on table drive.daily_schedule from public, anon, authenticated;

insert into drive.daily_schedule (day_id, track_id, twist) values
  ('2026-11-27', 'coastal', 'rain'),
  ('2026-11-28', 'lampwick', 'dry'),
  ('2026-11-29', 'desert', 'dry'),
  ('2026-11-30', 'citadel', 'dry'),
  ('2026-12-01', 'highpine', 'dry'),
  ('2026-12-02', 'dripwood', 'dry'),
  ('2026-12-03', 'elsol', 'dry'),
  ('2026-12-04', 'gantry', 'dry'),
  ('2026-12-05', 'cider', 'dry'),
  ('2026-12-06', 'petalstone', 'dry'),
  ('2026-12-07', 'tidewall', 'dry'),
  ('2026-12-08', 'highpine', 'rain'),
  ('2026-12-09', 'ardenne', 'dry'),
  ('2026-12-10', 'highpine', 'dry'),
  ('2026-12-11', 'torii', 'dry'),
  ('2026-12-12', 'citadel', 'dry'),
  ('2026-12-13', 'lanternrow', 'rain'),
  ('2026-12-14', 'dripwood', 'dry'),
  ('2026-12-15', 'oasisstrip', 'dry'),
  ('2026-12-16', 'dripwood', 'rain'),
  ('2026-12-17', 'larchwood', 'dry'),
  ('2026-12-18', 'lampwick', 'dry'),
  ('2026-12-19', 'millpond', 'dry'),
  ('2026-12-20', 'desert', 'dry'),
  ('2026-12-21', 'embassycrescent', 'dry'),
  ('2026-12-22', 'highpine', 'rain'),
  ('2026-12-23', 'pinatapass', 'dry'),
  ('2026-12-24', 'dripwood', 'rain'),
  ('2026-12-25', 'orbitdelta', 'dry'),
  ('2026-12-26', 'citadel', 'dry'),
  ('2026-12-27', 'haywire', 'dry'),
  ('2026-12-28', 'citadel', 'dry'),
  ('2026-12-29', 'corniche', 'dry'),
  ('2026-12-30', 'dripwood', 'dry'),
  ('2026-12-31', 'mosshollow', 'dry'),
  ('2027-01-01', 'desert', 'rain'),
  ('2027-01-02', 'zocalo', 'dry'),
  ('2027-01-03', 'highpine', 'dry'),
  ('2027-01-04', 'mesaswitch', 'dry'),
  ('2027-01-05', 'desert', 'dry'),
  ('2027-01-06', 'dripwood', 'dry'),
  ('2027-01-07', 'lampwick', 'dry'),
  ('2027-01-08', 'citadel', 'dry'),
  ('2027-01-09', 'coastal', 'dry'),
  ('2027-01-10', 'highpine', 'rain'),
  ('2027-01-11', 'desert', 'rain'),
  ('2027-01-12', 'lampwick', 'dry'),
  ('2027-01-13', 'dripwood', 'rain'),
  ('2027-01-14', 'lampwick', 'dry'),
  ('2027-01-15', 'desert', 'dry'),
  ('2027-01-16', 'coastal', 'dry'),
  ('2027-01-17', 'citadel', 'dry'),
  ('2027-01-18', 'highpine', 'dry'),
  ('2027-01-19', 'dripwood', 'rain'),
  ('2027-01-20', 'citadel', 'dry'),
  ('2027-01-21', 'dripwood', 'rain'),
  ('2027-01-22', 'desert', 'rain'),
  ('2027-01-23', 'lampwick', 'dry'),
  ('2027-01-24', 'highpine', 'dry'),
  ('2027-01-25', 'coastal', 'dry'),
  ('2027-01-26', 'dripwood', 'dry'),
  ('2027-01-27', 'highpine', 'dry'),
  ('2027-01-28', 'desert', 'dry'),
  ('2027-01-29', 'coastal', 'dry'),
  ('2027-01-30', 'lampwick', 'rain'),
  ('2027-01-31', 'citadel', 'dry'),
  ('2027-02-01', 'highpine', 'rain'),
  ('2027-02-02', 'desert', 'dry'),
  ('2027-02-03', 'lampwick', 'rain'),
  ('2027-02-04', 'dripwood', 'dry'),
  ('2027-02-05', 'coastal', 'dry'),
  ('2027-02-06', 'citadel', 'dry'),
  ('2027-02-07', 'coastal', 'rain'),
  ('2027-02-08', 'desert', 'dry'),
  ('2027-02-09', 'dripwood', 'dry'),
  ('2027-02-10', 'lampwick', 'rain'),
  ('2027-02-11', 'highpine', 'dry'),
  ('2027-02-12', 'citadel', 'rain'),
  ('2027-02-13', 'lampwick', 'dry'),
  ('2027-02-14', 'citadel', 'rain'),
  ('2027-02-15', 'coastal', 'dry'),
  ('2027-02-16', 'dripwood', 'rain'),
  ('2027-02-17', 'highpine', 'rain'),
  ('2027-02-18', 'desert', 'rain'),
  ('2027-02-19', 'dripwood', 'dry'),
  ('2027-02-20', 'desert', 'dry'),
  ('2027-02-21', 'citadel', 'rain'),
  ('2027-02-22', 'coastal', 'dry'),
  ('2027-02-23', 'highpine', 'dry'),
  ('2027-02-24', 'lampwick', 'rain'),
  ('2027-02-25', 'coastal', 'dry'),
  ('2027-02-26', 'citadel', 'dry'),
  ('2027-02-27', 'dripwood', 'dry'),
  ('2027-02-28', 'desert', 'dry'),
  ('2027-03-01', 'highpine', 'dry'),
  ('2027-03-02', 'lampwick', 'rain'),
  ('2027-03-03', 'dripwood', 'rain'),
  ('2027-03-04', 'desert', 'rain'),
  ('2027-03-05', 'citadel', 'rain'),
  ('2027-03-06', 'highpine', 'dry'),
  ('2027-03-07', 'coastal', 'rain'),
  ('2027-03-08', 'lampwick', 'rain'),
  ('2027-03-09', 'citadel', 'dry'),
  ('2027-03-10', 'highpine', 'dry'),
  ('2027-03-11', 'desert', 'dry'),
  ('2027-03-12', 'coastal', 'dry'),
  ('2027-03-13', 'dripwood', 'dry'),
  ('2027-03-14', 'lampwick', 'rain'),
  ('2027-03-15', 'dripwood', 'dry'),
  ('2027-03-16', 'desert', 'dry'),
  ('2027-03-17', 'lampwick', 'dry'),
  ('2027-03-18', 'coastal', 'dry'),
  ('2027-03-19', 'citadel', 'dry'),
  ('2027-03-20', 'highpine', 'rain'),
  ('2027-03-21', 'citadel', 'rain'),
  ('2027-03-22', 'desert', 'dry'),
  ('2027-03-23', 'dripwood', 'rain'),
  ('2027-03-24', 'coastal', 'dry'),
  ('2027-03-25', 'lampwick', 'rain'),
  ('2027-03-26', 'highpine', 'rain'),
  ('2027-03-27', 'lampwick', 'dry'),
  ('2027-03-28', 'coastal', 'dry'),
  ('2027-03-29', 'desert', 'rain'),
  ('2027-03-30', 'dripwood', 'dry'),
  ('2027-03-31', 'highpine', 'dry'),
  ('2027-04-01', 'citadel', 'dry'),
  ('2027-04-02', 'coastal', 'dry'),
  ('2027-04-03', 'highpine', 'dry'),
  ('2027-04-04', 'dripwood', 'rain'),
  ('2027-04-05', 'citadel', 'dry'),
  ('2027-04-06', 'desert', 'dry'),
  ('2027-04-07', 'lampwick', 'dry'),
  ('2027-04-08', 'highpine', 'dry'),
  ('2027-04-09', 'lampwick', 'dry'),
  ('2027-04-10', 'dripwood', 'rain'),
  ('2027-04-11', 'desert', 'dry'),
  ('2027-04-12', 'citadel', 'dry'),
  ('2027-04-13', 'coastal', 'dry'),
  ('2027-04-14', 'highpine', 'dry'),
  ('2027-04-15', 'coastal', 'dry'),
  ('2027-04-16', 'desert', 'dry'),
  ('2027-04-17', 'dripwood', 'dry'),
  ('2027-04-18', 'citadel', 'dry'),
  ('2027-04-19', 'lampwick', 'dry'),
  ('2027-04-20', 'dripwood', 'dry'),
  ('2027-04-21', 'lampwick', 'dry'),
  ('2027-04-22', 'highpine', 'rain'),
  ('2027-04-23', 'citadel', 'dry'),
  ('2027-04-24', 'coastal', 'dry'),
  ('2027-04-25', 'desert', 'rain'),
  ('2027-04-26', 'highpine', 'rain'),
  ('2027-04-27', 'lampwick', 'dry'),
  ('2027-04-28', 'citadel', 'rain'),
  ('2027-04-29', 'desert', 'dry'),
  ('2027-04-30', 'dripwood', 'dry'),
  ('2027-05-01', 'coastal', 'rain'),
  ('2027-05-02', 'citadel', 'rain'),
  ('2027-05-03', 'coastal', 'dry'),
  ('2027-05-04', 'highpine', 'rain'),
  ('2027-05-05', 'lampwick', 'dry'),
  ('2027-05-06', 'desert', 'dry'),
  ('2027-05-07', 'dripwood', 'dry'),
  ('2027-05-08', 'highpine', 'dry'),
  ('2027-05-09', 'dripwood', 'rain'),
  ('2027-05-10', 'lampwick', 'dry'),
  ('2027-05-11', 'desert', 'rain'),
  ('2027-05-12', 'citadel', 'dry'),
  ('2027-05-13', 'coastal', 'dry'),
  ('2027-05-14', 'desert', 'dry'),
  ('2027-05-15', 'dripwood', 'dry'),
  ('2027-05-16', 'coastal', 'rain'),
  ('2027-05-17', 'citadel', 'dry'),
  ('2027-05-18', 'highpine', 'dry'),
  ('2027-05-19', 'lampwick', 'dry'),
  ('2027-05-20', 'coastal', 'dry'),
  ('2027-05-21', 'citadel', 'rain'),
  ('2027-05-22', 'dripwood', 'dry'),
  ('2027-05-23', 'lampwick', 'dry'),
  ('2027-05-24', 'highpine', 'rain'),
  ('2027-05-25', 'desert', 'dry'),
  ('2027-05-26', 'highpine', 'dry'),
  ('2027-05-27', 'desert', 'dry'),
  ('2027-05-28', 'citadel', 'dry'),
  ('2027-05-29', 'coastal', 'dry'),
  ('2027-05-30', 'lampwick', 'dry'),
  ('2027-05-31', 'dripwood', 'rain'),
  ('2027-06-01', 'coastal', 'dry'),
  ('2027-06-02', 'dripwood', 'rain'),
  ('2027-06-03', 'desert', 'dry'),
  ('2027-06-04', 'highpine', 'dry'),
  ('2027-06-05', 'lampwick', 'rain'),
  ('2027-06-06', 'citadel', 'dry'),
  ('2027-06-07', 'desert', 'dry'),
  ('2027-06-08', 'coastal', 'dry'),
  ('2027-06-09', 'citadel', 'rain'),
  ('2027-06-10', 'dripwood', 'dry'),
  ('2027-06-11', 'lampwick', 'dry'),
  ('2027-06-12', 'highpine', 'dry'),
  ('2027-06-13', 'citadel', 'dry'),
  ('2027-06-14', 'dripwood', 'dry'),
  ('2027-06-15', 'desert', 'dry'),
  ('2027-06-16', 'coastal', 'dry'),
  ('2027-06-17', 'lampwick', 'dry'),
  ('2027-06-18', 'highpine', 'dry'),
  ('2027-06-19', 'citadel', 'dry'),
  ('2027-06-20', 'dripwood', 'dry'),
  ('2027-06-21', 'lampwick', 'dry'),
  ('2027-06-22', 'desert', 'dry'),
  ('2027-06-23', 'coastal', 'dry'),
  ('2027-06-24', 'highpine', 'dry'),
  ('2027-06-25', 'lampwick', 'dry'),
  ('2027-06-26', 'highpine', 'rain'),
  ('2027-06-27', 'citadel', 'dry'),
  ('2027-06-28', 'desert', 'dry'),
  ('2027-06-29', 'coastal', 'dry'),
  ('2027-06-30', 'dripwood', 'dry'),
  ('2027-07-01', 'coastal', 'rain'),
  ('2027-07-02', 'lampwick', 'dry'),
  ('2027-07-03', 'desert', 'dry'),
  ('2027-07-04', 'dripwood', 'rain'),
  ('2027-07-05', 'citadel', 'dry'),
  ('2027-07-06', 'highpine', 'rain'),
  ('2027-07-07', 'coastal', 'dry'),
  ('2027-07-08', 'highpine', 'dry'),
  ('2027-07-09', 'dripwood', 'dry'),
  ('2027-07-10', 'desert', 'dry'),
  ('2027-07-11', 'lampwick', 'dry'),
  ('2027-07-12', 'citadel', 'dry'),
  ('2027-07-13', 'highpine', 'dry'),
  ('2027-07-14', 'desert', 'rain'),
  ('2027-07-15', 'coastal', 'dry'),
  ('2027-07-16', 'lampwick', 'dry'),
  ('2027-07-17', 'dripwood', 'dry'),
  ('2027-07-18', 'citadel', 'rain'),
  ('2027-07-19', 'dripwood', 'dry'),
  ('2027-07-20', 'coastal', 'dry'),
  ('2027-07-21', 'citadel', 'dry'),
  ('2027-07-22', 'lampwick', 'rain'),
  ('2027-07-23', 'highpine', 'dry'),
  ('2027-07-24', 'desert', 'rain'),
  ('2027-07-25', 'coastal', 'rain'),
  ('2027-07-26', 'dripwood', 'dry'),
  ('2027-07-27', 'desert', 'dry'),
  ('2027-07-28', 'lampwick', 'dry'),
  ('2027-07-29', 'highpine', 'dry'),
  ('2027-07-30', 'citadel', 'rain'),
  ('2027-07-31', 'highpine', 'rain'),
  ('2027-08-01', 'coastal', 'dry'),
  ('2027-08-02', 'desert', 'rain'),
  ('2027-08-03', 'dripwood', 'rain'),
  ('2027-08-04', 'lampwick', 'rain'),
  ('2027-08-05', 'citadel', 'dry'),
  ('2027-08-06', 'highpine', 'rain'),
  ('2027-08-07', 'lampwick', 'dry'),
  ('2027-08-08', 'desert', 'dry'),
  ('2027-08-09', 'coastal', 'rain'),
  ('2027-08-10', 'citadel', 'rain'),
  ('2027-08-11', 'dripwood', 'dry'),
  ('2027-08-12', 'desert', 'dry'),
  ('2027-08-13', 'dripwood', 'dry'),
  ('2027-08-14', 'citadel', 'dry'),
  ('2027-08-15', 'coastal', 'dry'),
  ('2027-08-16', 'highpine', 'dry'),
  ('2027-08-17', 'lampwick', 'dry'),
  ('2027-08-18', 'coastal', 'dry'),
  ('2027-08-19', 'dripwood', 'rain'),
  ('2027-08-20', 'desert', 'dry'),
  ('2027-08-21', 'highpine', 'dry'),
  ('2027-08-22', 'citadel', 'dry'),
  ('2027-08-23', 'lampwick', 'dry'),
  ('2027-08-24', 'dripwood', 'dry'),
  ('2027-08-25', 'coastal', 'dry'),
  ('2027-08-26', 'desert', 'dry'),
  ('2027-08-27', 'highpine', 'rain'),
  ('2027-08-28', 'lampwick', 'dry'),
  ('2027-08-29', 'citadel', 'dry'),
  ('2027-08-30', 'desert', 'dry'),
  ('2027-08-31', 'highpine', 'dry'),
  ('2027-09-01', 'dripwood', 'dry'),
  ('2027-09-02', 'citadel', 'dry'),
  ('2027-09-03', 'coastal', 'dry'),
  ('2027-09-04', 'lampwick', 'dry'),
  ('2027-09-05', 'dripwood', 'dry'),
  ('2027-09-06', 'coastal', 'dry'),
  ('2027-09-07', 'citadel', 'dry'),
  ('2027-09-08', 'lampwick', 'dry'),
  ('2027-09-09', 'highpine', 'dry'),
  ('2027-09-10', 'desert', 'dry'),
  ('2027-09-11', 'lampwick', 'rain'),
  ('2027-09-12', 'citadel', 'rain'),
  ('2027-09-13', 'dripwood', 'dry'),
  ('2027-09-14', 'coastal', 'dry'),
  ('2027-09-15', 'highpine', 'dry'),
  ('2027-09-16', 'desert', 'dry'),
  ('2027-09-17', 'citadel', 'dry'),
  ('2027-09-18', 'dripwood', 'rain'),
  ('2027-09-19', 'highpine', 'dry'),
  ('2027-09-20', 'desert', 'dry'),
  ('2027-09-21', 'coastal', 'dry'),
  ('2027-09-22', 'lampwick', 'dry'),
  ('2027-09-23', 'desert', 'dry'),
  ('2027-09-24', 'coastal', 'dry'),
  ('2027-09-25', 'dripwood', 'rain'),
  ('2027-09-26', 'lampwick', 'rain'),
  ('2027-09-27', 'highpine', 'rain'),
  ('2027-09-28', 'citadel', 'dry'),
  ('2027-09-29', 'lampwick', 'dry'),
  ('2027-09-30', 'coastal', 'dry'),
  ('2027-10-01', 'citadel', 'rain'),
  ('2027-10-02', 'dripwood', 'rain'),
  ('2027-10-03', 'desert', 'rain'),
  ('2027-10-04', 'highpine', 'dry'),
  ('2027-10-05', 'coastal', 'dry'),
  ('2027-10-06', 'highpine', 'dry'),
  ('2027-10-07', 'citadel', 'rain'),
  ('2027-10-08', 'desert', 'dry'),
  ('2027-10-09', 'lampwick', 'rain'),
  ('2027-10-10', 'dripwood', 'dry'),
  ('2027-10-11', 'desert', 'dry'),
  ('2027-10-12', 'lampwick', 'dry'),
  ('2027-10-13', 'coastal', 'rain'),
  ('2027-10-14', 'citadel', 'dry'),
  ('2027-10-15', 'highpine', 'rain'),
  ('2027-10-16', 'dripwood', 'dry'),
  ('2027-10-17', 'citadel', 'dry'),
  ('2027-10-18', 'coastal', 'dry'),
  ('2027-10-19', 'lampwick', 'dry'),
  ('2027-10-20', 'desert', 'dry'),
  ('2027-10-21', 'dripwood', 'rain'),
  ('2027-10-22', 'highpine', 'rain'),
  ('2027-10-23', 'citadel', 'dry'),
  ('2027-10-24', 'desert', 'dry'),
  ('2027-10-25', 'lampwick', 'rain'),
  ('2027-10-26', 'dripwood', 'rain'),
  ('2027-10-27', 'highpine', 'rain'),
  ('2027-10-28', 'coastal', 'dry'),
  ('2027-10-29', 'desert', 'dry'),
  ('2027-10-30', 'highpine', 'dry'),
  ('2027-10-31', 'dripwood', 'rain'),
  ('2027-11-01', 'coastal', 'dry'),
  ('2027-11-02', 'lampwick', 'dry'),
  ('2027-11-03', 'citadel', 'dry'),
  ('2027-11-04', 'dripwood', 'rain'),
  ('2027-11-05', 'lampwick', 'rain'),
  ('2027-11-06', 'highpine', 'dry'),
  ('2027-11-07', 'desert', 'dry'),
  ('2027-11-08', 'citadel', 'dry'),
  ('2027-11-09', 'coastal', 'dry'),
  ('2027-11-10', 'lampwick', 'dry'),
  ('2027-11-11', 'coastal', 'dry'),
  ('2027-11-12', 'citadel', 'rain'),
  ('2027-11-13', 'desert', 'rain'),
  ('2027-11-14', 'dripwood', 'dry'),
  ('2027-11-15', 'highpine', 'dry'),
  ('2027-11-16', 'citadel', 'dry'),
  ('2027-11-17', 'coastal', 'dry'),
  ('2027-11-18', 'lampwick', 'rain'),
  ('2027-11-19', 'highpine', 'dry'),
  ('2027-11-20', 'dripwood', 'dry'),
  ('2027-11-21', 'desert', 'rain'),
  ('2027-11-22', 'highpine', 'dry'),
  ('2027-11-23', 'desert', 'dry'),
  ('2027-11-24', 'coastal', 'dry'),
  ('2027-11-25', 'lampwick', 'dry'),
  ('2027-11-26', 'citadel', 'dry'),
  ('2027-11-27', 'dripwood', 'dry'),
  ('2027-11-28', 'lampwick', 'dry'),
  ('2027-11-29', 'dripwood', 'rain'),
  ('2027-11-30', 'coastal', 'rain'),
  ('2027-12-01', 'desert', 'dry'),
  ('2027-12-02', 'highpine', 'dry'),
  ('2027-12-03', 'citadel', 'dry'),
  ('2027-12-04', 'lampwick', 'dry'),
  ('2027-12-05', 'citadel', 'dry'),
  ('2027-12-06', 'dripwood', 'dry'),
  ('2027-12-07', 'coastal', 'rain'),
  ('2027-12-08', 'desert', 'dry'),
  ('2027-12-09', 'highpine', 'rain'),
  ('2027-12-10', 'lampwick', 'dry'),
  ('2027-12-11', 'highpine', 'dry'),
  ('2027-12-12', 'dripwood', 'dry'),
  ('2027-12-13', 'coastal', 'dry'),
  ('2027-12-14', 'citadel', 'dry'),
  ('2027-12-15', 'desert', 'dry'),
  ('2027-12-16', 'coastal', 'dry'),
  ('2027-12-17', 'citadel', 'dry'),
  ('2027-12-18', 'desert', 'dry'),
  ('2027-12-19', 'highpine', 'dry'),
  ('2027-12-20', 'dripwood', 'dry'),
  ('2027-12-21', 'lampwick', 'dry'),
  ('2027-12-22', 'highpine', 'dry'),
  ('2027-12-23', 'desert', 'dry'),
  ('2027-12-24', 'coastal', 'dry'),
  ('2027-12-25', 'citadel', 'dry'),
  ('2027-12-26', 'lampwick', 'rain'),
  ('2027-12-27', 'dripwood', 'dry'),
  ('2027-12-28', 'coastal', 'rain'),
  ('2027-12-29', 'desert', 'dry'),
  ('2027-12-30', 'citadel', 'rain'),
  ('2027-12-31', 'dripwood', 'dry')
on conflict (day_id) do update set track_id = excluded.track_id, twist = excluded.twist;

-- Minimum lap per circuit (node tools/gen-track-floors.mjs): 0.70 x the fastest dry solo AI lap ("ai", in ms) in the
-- daily's car and handling, over several pace factors. The margin is deliberately wide: the best real laps so far
-- are about the AI's own pace, so a floor only stops impossible times. Rain laps are slower and share it. A circuit
-- with no row has just the 10 s minimum. Reshaping a circuit to be much shorter needs a new row.
create table if not exists drive.track_floors (
  track_id text primary key,
  min_ms integer not null
);
alter table drive.track_floors enable row level security; -- no policies
revoke all on table drive.track_floors from public, anon, authenticated;

insert into drive.track_floors (track_id, min_ms) values
  ('citadel', 24794), -- ai 35420
  ('highpine', 25116), -- ai 35880
  ('dripwood', 24465), -- ai 34950
  ('desert', 28329), -- ai 40470
  ('lampwick', 21686), -- ai 30980
  ('coastal', 32179), -- ai 45970
  ('elsol', 22841), -- ai 32630
  ('gantry', 36589), -- ai 52270
  ('cider', 26474), -- ai 37820
  ('petalstone', 30520), -- ai 43600
  ('tidewall', 31836), -- ai 45480
  ('ardenne', 32410), -- ai 46300
  ('torii', 25851), -- ai 36930
  ('lanternrow', 30345), -- ai 43350
  ('oasisstrip', 24990), -- ai 35700
  ('larchwood', 25291), -- ai 36130
  ('millpond', 27195), -- ai 38850
  ('embassycrescent', 26089), -- ai 37270
  ('pinatapass', 28231), -- ai 40330
  ('orbitdelta', 27125), -- ai 38750
  ('haywire', 34034), -- ai 48620
  ('corniche', 25564), -- ai 36520
  ('mosshollow', 32879), -- ai 46970
  ('zocalo', 32634), -- ai 46620
  ('mesaswitch', 19831) -- ai 28330
on conflict (track_id) do update set min_ms = excluded.min_ms;

-- A path as src/daily/runPath.js writes it: 'p1:' + base64 of varints hz*1000, lap ms, sample count, then at least
-- 3 bytes a sample. The same rule and numbers are in src/daily/pathRule.js (tolerance 0.25, 3 bytes a sample).
create or replace function drive.path_ok(p_path text, p_time_ms integer)
returns boolean language plpgsql immutable set search_path = '' as $$
declare
  v_b64 text := substr(p_path, 4);
  v_head bytea;
  v_at integer := 0;
  v_byte integer;
  v_n numeric;
  v_scale numeric;
  v_vals numeric[] := '{}'; -- hz*1000, lap ms, sample count
begin
  if p_path !~ '^p1:[A-Za-z0-9+/]+={0,2}$' or length(v_b64) % 4 <> 0 then return false; end if;
  v_head := decode(left(v_b64, 24), 'base64'); -- the header is at most 15 bytes
  for i in 1..3 loop
    v_n := 0;
    v_scale := 1;
    loop
      if v_at >= length(v_head) or v_scale > 268435456 then return false; end if; -- at most 5 bytes
      v_byte := get_byte(v_head, v_at);
      v_at := v_at + 1;
      v_n := v_n + (v_byte % 128) * v_scale;
      exit when v_byte < 128;
      v_scale := v_scale * 128;
    end loop;
    v_vals := v_vals || v_n;
  end loop;
  if v_vals[1] <= 0 or v_vals[3] < 2 then return false; end if;
  return abs(v_vals[2] - p_time_ms) <= p_time_ms * 0.25
    and abs(v_vals[3] * 1000000 / v_vals[1] - p_time_ms) <= p_time_ms * 0.25
    and length(v_b64) / 4 * 3 - (length(v_b64) - length(rtrim(v_b64, '='))) - v_at >= v_vals[3] * 3;
end $$;
revoke all on function drive.path_ok(text, integer) from public, anon, authenticated;

-- The sender's network address. Cloudflare, in front of Supabase, overwrites cf-connecting-ip. The first
-- x-forwarded-for entry is whatever the client sent, so only the right-most one (added by the nearest proxy) is used.
create or replace function drive.client_ip()
returns text language sql stable set search_path = '' as $$
  select coalesce(
    nullif(btrim(h ->> 'cf-connecting-ip'), ''),
    nullif(btrim(h ->> 'x-real-ip'), ''),
    nullif(btrim(reverse(split_part(reverse(h ->> 'x-forwarded-for'), ',', 1))), ''))
  from (select nullif(current_setting('request.headers', true), '')::json as h) r;
$$;
revoke all on function drive.client_ip() from public, anon, authenticated;

-- Which of those headers reach the database: presence and a count only, never an address.
create or replace function public.drive_admin_ip_sources()
returns json language plpgsql stable security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json;
begin
  perform public.drive_require_admin();
  return json_build_object(
    'cf_connecting_ip', coalesce(btrim(h ->> 'cf-connecting-ip') <> '', false),
    'x_real_ip', coalesce(btrim(h ->> 'x-real-ip') <> '', false),
    'x_forwarded_for_entries', coalesce(cardinality(string_to_array(nullif(btrim(h ->> 'x-forwarded-for'), ''), ',')), 0));
end $$;

-- As in 20261130000000_drive_profiles.sql, plus the circuit, floor and path checks, drive.client_ip(), and 25 (was 3)
-- new players per network and day.
create or replace function public.drive_submit_run(
  p_day_id text, p_track_id text, p_twist text, p_player_id uuid, p_name text, p_time_ms integer, p_path text,
  p_started_at timestamptz default null, p_livery jsonb default null)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_name, '')), '[^A-Za-z0-9 _.\-]', '', 'g');
  v_day date;
  v_open timestamptz;   -- the Pacific midnight that starts the day
  v_cutoff timestamptz; -- the Pacific midnight that ends it
  v_start timestamptz;
  v_ip text := drive.client_ip();
  v_ip_hash text;
  v_bucket text;
  v_hits integer;
  v_old record;
  v_stored boolean := false;
  v_rank integer;
  v_best integer;
  v_livery jsonb := drive.clean_livery(p_livery); -- junk becomes null: a bad livery never costs a lap
begin
  if p_day_id is null or p_day_id !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'bad day'; end if;
  v_day := p_day_id::date;
  if p_time_ms is null or p_time_ms < 10000 or p_time_ms > 900000 then raise exception 'bad time'; end if;
  v_open := v_day::timestamp at time zone 'America/Los_Angeles';
  v_cutoff := (v_day + 1)::timestamp at time zone 'America/Los_Angeles';
  -- A finished lap cannot have started later than its own length ago. A start after that (a fast device clock)
  -- is pulled back to it; without a start (an older client) it is the start.
  v_start := least(p_started_at, now() - make_interval(secs => p_time_ms / 1000.0)); -- least() skips nulls
  if p_started_at >= v_cutoff or v_start >= v_cutoff then raise exception 'started after the day ended'; end if;
  -- a lap that began before midnight may still arrive for 15 minutes after it (the longest lap allowed)
  if v_start < v_open or now() >= v_cutoff + interval '15 minutes' then raise exception 'not today'; end if;
  if char_length(v_name) = 0 then v_name := 'Driver'; end if;
  v_name := left(v_name, 16);
  if p_path is null or octet_length(p_path) > 60000 then raise exception 'bad path'; end if;
  if p_player_id is null then raise exception 'bad player'; end if;
  -- the day's own circuit and conditions; a day with no row is not checked
  if exists (select 1 from drive.daily_schedule s where s.day_id = p_day_id
             and (s.track_id is distinct from p_track_id or s.twist is distinct from p_twist)) then
    raise exception 'wrong track';
  end if;
  if exists (select 1 from drive.track_floors f where f.track_id = p_track_id and p_time_ms < f.min_ms) then
    raise exception 'too fast';
  end if;
  if not drive.path_ok(p_path, p_time_ms) then raise exception 'bad path'; end if;
  if v_ip is not null then v_ip_hash := encode(extensions.digest(v_ip || ':drive', 'sha256'), 'hex'); end if;

  -- 30 submissions per player and 60 per network in each 10 minute window
  delete from drive.submit_rate where bucket in (
    select bucket from drive.submit_rate where window_start < now() - interval '1 day' limit 100 for update skip locked);
  foreach v_bucket in array array['player:' || p_player_id::text, 'ip:' || v_ip_hash] loop
    continue when v_bucket is null; -- no network address
    insert into drive.submit_rate as r (bucket, window_start, hits) values (v_bucket, now(), 1)
    on conflict (bucket) do update set
      window_start = case when r.window_start > now() - interval '10 minutes' then r.window_start else now() end,
      hits = case when r.window_start > now() - interval '10 minutes' then r.hits + 1 else 1 end
    returning r.hits into v_hits;
    if v_hits > (case when v_bucket like 'ip:%' then 60 else 30 end) then raise exception 'rate limited'; end if;
  end loop;

  perform pg_advisory_xact_lock(hashtext('drive:' || p_day_id || ':' || p_player_id::text));
  select id, time_ms, hidden into v_old from drive.daily_runs where day_id = p_day_id and player_id = p_player_id for update;
  if not found then
    -- new player ids from one network are capped per day; high enough for a school or a mobile carrier
    if v_ip_hash is null or (select count(*) from drive.daily_runs where day_id = p_day_id and ip_hash = v_ip_hash) < 25 then
      insert into drive.daily_runs (day_id, track_id, twist, player_id, name, time_ms, path, ip_hash, started_at, livery)
      values (p_day_id, left(coalesce(p_track_id, ''), 32), left(coalesce(p_twist, ''), 16), p_player_id, v_name, p_time_ms, p_path, v_ip_hash, v_start, v_livery);
      v_stored := true;
    end if;
  elsif not v_old.hidden and p_time_ms < v_old.time_ms then -- a hidden record stays as it is, and off the board
    -- time, path and livery always change together; created_at is when this time was set (it breaks ties)
    update drive.daily_runs set track_id = left(coalesce(p_track_id, ''), 32), twist = left(coalesce(p_twist, ''), 16),
      name = v_name, time_ms = p_time_ms, path = p_path, livery = v_livery, started_at = v_start, created_at = now()
    where id = v_old.id;
    v_stored := true;
  end if;

  select r.rank, r.time_ms into v_rank, v_best from (
    select player_id, time_ms, rank() over (order by time_ms, created_at) as rank
    from drive.daily_runs where day_id = p_day_id and official and not hidden) r
  where r.player_id = p_player_id;
  return json_build_object('official', v_stored, 'rank', v_rank, 'best_ms', v_best);
end $$;

-- Supabase may grant new public functions to its API roles by default: revoke from each by name, then grant.
revoke all on function
  public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz, jsonb), public.drive_admin_ip_sources()
  from public, anon, authenticated;
grant execute on function public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz, jsonb)
  to anon, authenticated, service_role;
grant execute on function public.drive_admin_ip_sources() to authenticated, service_role;
