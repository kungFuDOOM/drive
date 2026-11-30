-- Optional accounts: a private profile per signed-in player, and the car's livery stored with each day's best lap.
-- Apply after 20261129120000_drive_best_lap.sql and BEFORE the client that sends p_livery goes live. Older tabs
-- keep working: p_livery is optional. Signing in is never needed to play or to submit a lap.

-- A livery as stored: { pattern, c1, c2, c3?, number? }, colours as 24-bit integers. Anything else is null;
-- unknown keys are dropped. Never raises.
create or replace function drive.clean_livery(p jsonb)
returns jsonb language plpgsql immutable set search_path = '' as $$
declare
  v_out jsonb;
  v_key text;
  v_num numeric;
begin
  if p is null or jsonb_typeof(p) <> 'object' or octet_length(p::text) > 300 then return null; end if;
  if coalesce(p ->> 'pattern', '') not in ('stripes', 'chevrons', 'split', 'fade', 'flash', 'hoops', 'checker') then return null; end if;
  v_out := jsonb_build_object('pattern', p ->> 'pattern');
  foreach v_key in array array['c1', 'c2', 'c3', 'number'] loop
    v_num := case when jsonb_typeof(p -> v_key) = 'number' then (p ->> v_key)::numeric end;
    if v_num = trunc(v_num) and v_num between (case when v_key = 'number' then 1 else 0 end)
        and (case when v_key = 'number' then 99 else 16777215 end) then
      v_out := v_out || jsonb_build_object(v_key, v_num::integer);
    elsif v_key in ('c1', 'c2') then
      return null;
    end if;
  end loop;
  return v_out;
end $$;
revoke all on function drive.clean_livery(jsonb) from public, anon, authenticated;

create table if not exists drive.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  player_id uuid not null unique, -- the claimed daily id (drive.daily_runs.player_id)
  name text not null default '' check (char_length(name) <= 16),
  livery jsonb check (octet_length(livery::text) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- The API roles have no grant on this schema or table: a browser reaches profiles only through the functions below,
-- so it can never write player_id itself. The own-row policies hold even if a grant is ever added.
alter table drive.profiles enable row level security;
revoke all on table drive.profiles from public, anon, authenticated;
create policy profiles_select_own on drive.profiles for select to authenticated using (user_id = auth.uid());
create policy profiles_insert_own on drive.profiles for insert to authenticated with check (user_id = auth.uid());
create policy profiles_update_own on drive.profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

alter table drive.daily_runs add column if not exists livery jsonb check (octet_length(livery::text) <= 300); -- null: older laps

-- The signed-in account's id. Refuses no session and anonymous sign-ins.
create or replace function drive.require_player()
returns uuid language plpgsql stable set search_path = '' as $$
begin
  if auth.uid() is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return auth.uid();
end $$;
revoke all on function drive.require_player() from public, anon, authenticated;

-- Called after sign-in. -> { player_id, name, livery }
-- First time: links this device's player_id (and so its daily history) to the account. If another account already
-- holds that id, this account gets a fresh one instead. After that the account's id never changes, whatever is sent.
-- p_name and p_livery only fill what the profile does not have yet.
create or replace function public.drive_claim_player(p_player_id uuid, p_name text default null, p_livery jsonb default null)
returns json language plpgsql security definer set search_path = '' as $$
declare
  me uuid := drive.require_player();
  v_name text := left(btrim(regexp_replace(coalesce(p_name, ''), '[^A-Za-z0-9 _.\-]', '', 'g')), 16);
  v_livery jsonb := drive.clean_livery(p_livery);
  v_id uuid := p_player_id;
  r drive.profiles;
begin
  if p_player_id is null then raise exception 'bad player'; end if;
  perform pg_advisory_xact_lock(hashtext('drive:claim-user:' || me::text));
  select * into r from drive.profiles where user_id = me;
  if not found then
    perform pg_advisory_xact_lock(hashtext('drive:claim-player:' || p_player_id::text));
    if exists (select 1 from drive.profiles where player_id = v_id) then v_id := gen_random_uuid(); end if;
    insert into drive.profiles (user_id, player_id, name, livery) values (me, v_id, v_name, v_livery) returning * into r;
  elsif (r.name = '' and v_name <> '') or (r.livery is null and v_livery is not null) then
    update drive.profiles set name = case when name = '' then v_name else name end,
      livery = coalesce(livery, v_livery), updated_at = now()
    where user_id = me returning * into r;
  end if;
  return json_build_object('player_id', r.player_id, 'name', r.name, 'livery', r.livery);
end $$;

-- Changes the caller's own name and/or livery. A null (or junk livery) leaves that field as it is.
create or replace function public.drive_save_profile(p_name text default null, p_livery jsonb default null)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := drive.require_player();
begin
  update drive.profiles set
    name = case when p_name is null then name else left(btrim(regexp_replace(p_name, '[^A-Za-z0-9 _.\-]', '', 'g')), 16) end,
    livery = coalesce(drive.clean_livery(p_livery), livery), updated_at = now()
  where user_id = me;
  if not found then raise exception 'no profile'; end if;
end $$;

-- The caller's own best lap of each day, newest first. No parameter names a player: the id comes from their profile.
create or replace function public.drive_my_history(p_limit integer default 400)
returns json language plpgsql stable security definer set search_path = '' as $$
declare me uuid := drive.require_player();
begin
  return coalesce((
    select json_agg(json_build_object('day_id', day_id, 'track_id', track_id, 'twist', twist, 'time_ms', time_ms) order by day_id desc)
    from (select d.* from drive.daily_runs d join drive.profiles p on p.player_id = d.player_id
          where p.user_id = me order by d.day_id desc limit least(greatest(coalesce(p_limit, 400), 1), 1000)) t), '[]'::json);
end $$;

drop function if exists public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz);

-- As in 20261129120000_drive_best_lap.sql, plus p_livery, which is stored and replaced with the time and path.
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
  v_ip text := nullif(split_part(coalesce((current_setting('request.headers', true)::json ->> 'x-forwarded-for'), ''), ',', 1), '');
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

-- The two replay functions now return each run's livery (null for older laps). Their grants are unchanged.
create or replace function public.drive_admin_replay(p_key text, p_day_id text)
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if p_key is null or not exists (select 1 from drive.admin_keys where key_hash = encode(extensions.digest(p_key, 'sha256'), 'hex')) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return coalesce((
    select json_agg(json_build_object('name', name, 'time_ms', time_ms, 'track_id', track_id, 'twist', twist, 'path', path, 'livery', livery) order by time_ms, created_at)
    from drive.daily_runs where day_id = p_day_id and official and not hidden), '[]'::json);
end $$;

create or replace function public.drive_admin_day_paths(p_day_id text, p_run_id bigint default null)
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.drive_require_admin();
  return coalesce((select json_agg(json_build_object('name', name, 'time_ms', time_ms, 'track_id', track_id, 'twist', twist, 'path', path, 'livery', livery) order by time_ms, created_at)
    from (select * from drive.daily_runs
          where day_id = p_day_id and not hidden and (p_run_id is null or id = p_run_id)
          order by time_ms, created_at limit 200) r), '[]'::json);
end $$;

-- Supabase may grant new public functions to its API roles by default: revoke from each by name, then grant.
revoke all on function
  public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz, jsonb),
  public.drive_claim_player(uuid, text, jsonb), public.drive_save_profile(text, jsonb), public.drive_my_history(integer)
  from public, anon, authenticated;
grant execute on function public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz, jsonb)
  to anon, authenticated, service_role;
grant execute on function
  public.drive_claim_player(uuid, text, jsonb), public.drive_save_profile(text, jsonb), public.drive_my_history(integer)
  to authenticated, service_role;
