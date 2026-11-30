-- Daily mode: the best lap of the day counts (it was: the first completed lap). Apply after the baseline, and
-- before the client that sends p_started_at goes live. Older open tabs keep working: p_started_at is optional.
--
-- drive.daily_runs now holds ONE record per player per day: their fastest lap and its path. A faster lap replaces
-- it; a slower one is not stored. Every row is therefore a board row, so `official` is always true.

-- Rows that never counted are removed (this cannot be undone). Counted rows, hidden ones included, are kept as
-- they are, so earlier days' boards and replays do not change.
delete from drive.daily_runs where not official;

alter table drive.daily_runs alter column official set default true;
alter table drive.daily_runs add constraint daily_runs_all_official check (official);
create unique index if not exists daily_runs_one_per_day on drive.daily_runs (day_id, player_id);
drop index if exists drive.daily_runs_one_official;

alter table drive.daily_runs add column if not exists started_at timestamptz; -- when the stored lap began
update drive.daily_runs set started_at = created_at - make_interval(secs => time_ms / 1000.0) where started_at is null;
alter table drive.daily_runs alter column started_at set not null;

-- Submissions can no longer be counted from the runs, so each sender has one counter. No lap data.
create table if not exists drive.submit_rate (
  bucket text primary key, -- 'player:<uuid>' or 'ip:<hash>'
  window_start timestamptz not null,
  hits integer not null
);
alter table drive.submit_rate enable row level security; -- no policies
revoke all on table drive.submit_rate from public, anon, authenticated;

drop function if exists public.drive_submit_run(text, text, text, uuid, text, integer, text);

-- Submit one finished lap. A lap belongs to the Pacific day it STARTED on.
-- -> { official: this lap is now the player's record, rank, best_ms: the record's time }
-- rank and best_ms are null when the player has no visible record (hidden by an admin, or over the network limit).
create or replace function public.drive_submit_run(
  p_day_id text, p_track_id text, p_twist text, p_player_id uuid, p_name text, p_time_ms integer, p_path text,
  p_started_at timestamptz default null)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_name, '')), '[^A-Za-z0-9 _.\-]', '', 'g');
  v_day date;
  v_open timestamptz;   -- the Pacific midnight that starts the day
  v_cutoff timestamptz; -- the Pacific midnight that ends it
  v_start timestamptz;
  v_ip text := nullif(split_part(coalesce((current_setting('request.headers', true)::json ->> 'x-forwarded-for'), ''), ',', 1), '');
  v_ip_hash text;
  v_bucket text;
  v_hits integer;
  v_old record;
  v_stored boolean := false;
  v_rank integer;
  v_best integer;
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
    -- a fresh player id from the same network gets on the board only a few times a day
    if v_ip_hash is null or (select count(*) from drive.daily_runs where day_id = p_day_id and ip_hash = v_ip_hash) < 3 then
      insert into drive.daily_runs (day_id, track_id, twist, player_id, name, time_ms, path, ip_hash, started_at)
      values (p_day_id, left(coalesce(p_track_id, ''), 32), left(coalesce(p_twist, ''), 16), p_player_id, v_name, p_time_ms, p_path, v_ip_hash, v_start);
      v_stored := true;
    end if;
  elsif not v_old.hidden and p_time_ms < v_old.time_ms then -- a hidden record stays as it is, and off the board
    -- time and path always change together; created_at is when this time was set (it breaks ties)
    update drive.daily_runs set track_id = left(coalesce(p_track_id, ''), 32), twist = left(coalesce(p_twist, ''), 16),
      name = v_name, time_ms = p_time_ms, path = p_path, started_at = v_start, created_at = now()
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
revoke all on function public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz)
  from public, anon, authenticated;
grant execute on function public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz)
  to anon, authenticated, service_role;
