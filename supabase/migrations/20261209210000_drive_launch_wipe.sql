-- Launch wipe (Daily #1 = 2026-12-09 Pacific). The owner asked to scrub all records of past races for everyone.
-- Clears every daily race record (laps, times, paths/ghosts) for all days, including launch day so far.
-- Also clears the older in-database copy drive.daily_runs_backup_20261129, which held the same kind of records.
-- A private export of both tables was taken first.
-- Kept: profiles (name, livery), auth users, admins, admin keys, admin_log, site_settings (CA), daily_schedule,
-- track_floors, submit_rate. The daily_runs id sequence is not reset: nothing in the UI shows run ids as numbers.

delete from drive.daily_runs;
delete from drive.daily_runs_backup_20261129;
