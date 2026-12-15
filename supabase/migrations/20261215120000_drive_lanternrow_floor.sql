-- Lantern Row was reworked for flow (linked flat-out esses and sweepers instead of stop-start bends) and laps faster,
-- so its minimum lap is lowered (node tools/gen-track-floors.mjs lanternrow): 0.70 x the fastest dry solo AI lap
-- ("ai", in ms). Apply after 20261207000000_drive_launch_hardening.sql, which creates drive.track_floors.

insert into drive.track_floors (track_id, min_ms) values
  ('lanternrow', 25361) -- ai 36230
on conflict (track_id) do update set min_ms = excluded.min_ms;
