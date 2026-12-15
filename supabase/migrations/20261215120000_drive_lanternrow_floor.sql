-- Lantern Row was reworked on Marina Bay lines (sharp square street corners linked by flat-out kinks and sweeps), so its
-- minimum lap is reset to the new layout (node tools/gen-track-floors.mjs lanternrow): 0.70 x the fastest dry solo AI lap
-- ("ai", in ms). Apply after 20261207000000_drive_launch_hardening.sql, which creates drive.track_floors.

insert into drive.track_floors (track_id, min_ms) values
  ('lanternrow', 30730) -- ai 43900
on conflict (track_id) do update set min_ms = excluded.min_ms;
