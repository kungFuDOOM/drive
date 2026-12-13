-- Torii Ring was reshaped (one less ess in S1, a banked bowl for the last turn) and laps faster, so its minimum lap
-- is lowered (node tools/gen-track-floors.mjs torii): 0.70 x the fastest dry solo AI lap ("ai", in ms). Apply after
-- 20261207000000_drive_launch_hardening.sql, which creates drive.track_floors.

insert into drive.track_floors (track_id, min_ms) values
  ('torii', 21126) -- ai 30180
on conflict (track_id) do update set min_ms = excluded.min_ms;
