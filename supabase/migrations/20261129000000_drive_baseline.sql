-- Drive baseline: the whole database for Drive's own Supabase project. Apply alone to an empty project.
-- It replaces the migrations in ../pokejam-legacy/ (from when Drive shared another app's project).
--
-- Admins are the rows of public.drive_admins, signed in with a real email account. Every admin function checks
-- that itself. To add one: create the account (Dashboard > Authentication > Users > Add user), then run this in
-- the SQL editor with your own values in place of the placeholders. It must report 1 row inserted.
--   insert into public.drive_admins(user_id, note) select id, '<handle>' from auth.users where email = '<address>';

create extension if not exists pgcrypto with schema extensions; -- for extensions.digest

create schema if not exists drive;
revoke all on schema drive from public, anon, authenticated;

create table if not exists drive.daily_runs (
  id bigint generated always as identity primary key,
  day_id text not null check (day_id ~ '^\d{4}-\d{2}-\d{2}$'),
  track_id text not null check (char_length(track_id) between 1 and 32),
  twist text not null default '' check (char_length(twist) <= 16),
  player_id uuid not null, -- a random id made by the player's browser, not an auth user
  name text not null check (char_length(name) between 1 and 16),
  time_ms integer not null check (time_ms between 10000 and 900000),
  path text not null check (octet_length(path) <= 60000),
  ip_hash text,
  created_at timestamptz not null default now(),
  official boolean not null default false, -- one per player per day: the first completed run
  hidden boolean not null default false
);
create index if not exists daily_runs_day_time on drive.daily_runs (day_id, time_ms);
create index if not exists daily_runs_player on drive.daily_runs (player_id, created_at);
create index if not exists daily_runs_ip on drive.daily_runs (ip_hash, created_at);
create unique index if not exists daily_runs_one_official on drive.daily_runs (day_id, player_id) where official;
create index if not exists daily_runs_ip_day on drive.daily_runs (ip_hash, day_id) where official;

create table if not exists drive.admin_keys (
  key_hash text primary key,
  created_at timestamptz not null default now()
);

create table if not exists drive.admin_log (
  id bigint generated always as identity primary key,
  admin uuid not null,
  action text not null,
  run_id bigint,
  day_id text,
  detail text,
  at timestamptz not null default now()
);

-- no policies: these tables are reachable only through the security definer functions below.
alter table drive.daily_runs enable row level security;
alter table drive.admin_keys enable row level security;
alter table drive.admin_log enable row level security;
revoke all on all tables in schema drive from public, anon, authenticated;

create table if not exists public.drive_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  note text,
  created_at timestamptz default now()
);
alter table public.drive_admins enable row level security; -- no policies
revoke all on table public.drive_admins from public, anon, authenticated;

-- False (never an error) with no session and for anonymous sign-ins.
create or replace function public.drive_is_admin()
returns boolean language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then return false; end if;
  return exists (select 1 from public.drive_admins where user_id = auth.uid());
end $$;

create or replace function public.drive_require_admin()
returns uuid language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.drive_is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return auth.uid();
end $$;

-- Today's board (Pacific) is public. Any other day gives a non-admin only their own row: no top, no total.
create or replace function public.drive_leaderboard(p_day_id text, p_player_id uuid default null, p_limit integer default 10)
returns json language sql stable security definer set search_path = '' as $$
  with access as (
    select coalesce(p_day_id = to_char(now() at time zone 'America/Los_Angeles', 'YYYY-MM-DD'), false)
      or public.drive_is_admin() as open
  ), ranked as (
    select player_id, name, time_ms, rank() over (order by time_ms, created_at) as rank
    from drive.daily_runs where day_id = p_day_id and official and not hidden
  )
  select json_build_object(
    'closed', not a.open,
    'total', case when a.open then (select count(*) from ranked) end,
    'top', case when a.open then coalesce((select json_agg(json_build_object('rank', rank, 'name', name, 'time_ms', time_ms, 'me', player_id = p_player_id) order by rank)
              from (select * from ranked order by rank limit least(greatest(coalesce(p_limit, 10), 1), 50)) t), '[]'::json)
           else '[]'::json end,
    'me', (select json_build_object('rank', rank, 'name', name, 'time_ms', time_ms) from ranked where player_id = p_player_id)
  ) from access a;
$$;

-- Submit one finished lap. -> { official, rank }. Only today's map (Pacific); hidden runs don't count in the rank.
create or replace function public.drive_submit_run(
  p_day_id text, p_track_id text, p_twist text, p_player_id uuid, p_name text, p_time_ms integer, p_path text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_name, '')), '[^A-Za-z0-9 _.\-]', '', 'g');
  v_today date := (now() at time zone 'America/Los_Angeles')::date;
  v_day date;
  v_ip text := nullif(split_part(coalesce((current_setting('request.headers', true)::json ->> 'x-forwarded-for'), ''), ',', 1), '');
  v_ip_hash text;
  v_official boolean;
  v_rank integer;
begin
  if p_day_id is null or p_day_id !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'bad day'; end if;
  v_day := p_day_id::date;
  -- only today's map (a minute of slack either side of the Pacific midnight reset)
  if v_day <> v_today and not (v_day = v_today - 1 and (now() at time zone 'America/Los_Angeles')::time < '00:15')
                       and not (v_day = v_today + 1 and (now() at time zone 'America/Los_Angeles')::time > '23:45') then
    raise exception 'not today';
  end if;
  if char_length(v_name) = 0 then v_name := 'Driver'; end if;
  v_name := left(v_name, 16);
  if p_time_ms is null or p_time_ms < 10000 or p_time_ms > 900000 then raise exception 'bad time'; end if;
  if p_path is null or octet_length(p_path) > 60000 then raise exception 'bad path'; end if;
  if p_player_id is null then raise exception 'bad player'; end if;
  if v_ip is not null then v_ip_hash := encode(extensions.digest(v_ip || ':drive', 'sha256'), 'hex'); end if;

  if (select count(*) from drive.daily_runs where player_id = p_player_id and created_at > now() - interval '10 minutes') >= 30
    or (v_ip_hash is not null and (select count(*) from drive.daily_runs where ip_hash = v_ip_hash and created_at > now() - interval '10 minutes') >= 60)
  then raise exception 'rate limited'; end if;

  perform pg_advisory_xact_lock(hashtext('drive:' || p_day_id || ':' || p_player_id::text));
  -- a hidden official run still uses up the attempt
  v_official := not exists (select 1 from drive.daily_runs where day_id = p_day_id and player_id = p_player_id and official)
    -- a fresh player id from the same network counts only a few times a day (clearing storage is not a free retry)
    and (v_ip_hash is null or (select count(*) from drive.daily_runs where day_id = p_day_id and ip_hash = v_ip_hash and official) < 3);

  insert into drive.daily_runs (day_id, track_id, twist, player_id, name, time_ms, path, ip_hash, official)
  values (p_day_id, left(coalesce(p_track_id, ''), 32), left(coalesce(p_twist, ''), 16), p_player_id, v_name, p_time_ms, p_path, v_ip_hash, v_official);

  select r.rank into v_rank from (
    select player_id, rank() over (order by time_ms, created_at) as rank
    from drive.daily_runs where day_id = p_day_id and official and not hidden) r
  where r.player_id = p_player_id;
  return json_build_object('official', v_official, 'rank', v_rank);
end $$;

-- Shared-key replay (key hashes in drive.admin_keys): the day's official runs with paths, hidden ones left out.
create or replace function public.drive_admin_replay(p_key text, p_day_id text)
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if p_key is null or not exists (select 1 from drive.admin_keys where key_hash = encode(extensions.digest(p_key, 'sha256'), 'hex')) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return coalesce((
    select json_agg(json_build_object('name', name, 'time_ms', time_ms, 'track_id', track_id, 'twist', twist, 'path', path) order by time_ms, created_at)
    from drive.daily_runs where day_id = p_day_id and official and not hidden), '[]'::json);
end $$;

-- Counts and times per day (the last p_days) and per track (all time). Official and unofficial; hidden runs left out.
create or replace function public.drive_admin_stats(p_days integer default 30)
returns json language plpgsql stable security definer set search_path = '' as $$
declare
  v_from text := to_char((now() at time zone 'America/Los_Angeles')::date - (least(greatest(coalesce(p_days, 30), 1), 365) - 1), 'YYYY-MM-DD');
begin
  perform public.drive_require_admin();
  return json_build_object(
    'days', coalesce((select json_agg(d order by d.day_id desc, d.track_id, d.twist) from (
      select day_id, track_id, twist, count(*) as runs, count(distinct player_id) as racers,
        count(*) filter (where official) as official, min(time_ms) as best_ms, round(avg(time_ms))::integer as avg_ms
      from drive.daily_runs where not hidden and day_id >= v_from group by day_id, track_id, twist) d), '[]'::json),
    'tracks', coalesce((select json_agg(t order by t.track_id) from (
      select track_id, count(*) as runs, count(distinct player_id) as racers, count(distinct day_id) as days,
        count(*) filter (where official) as official, min(time_ms) as best_ms, round(avg(time_ms))::integer as avg_ms
      from drive.daily_runs where not hidden group by track_id) t), '[]'::json));
end $$;

-- Every run of one day, hidden ones included and marked. Never ip_hash; paths come from drive_admin_day_paths.
create or replace function public.drive_admin_runs(p_day_id text)
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.drive_require_admin();
  return coalesce((select json_agg(json_build_object('id', id, 'player', left(player_id::text, 8), 'name', name, 'time_ms', time_ms,
      'track_id', track_id, 'twist', twist, 'official', official, 'hidden', hidden, 'created_at', created_at) order by time_ms, created_at)
    from drive.daily_runs where day_id = p_day_id), '[]'::json);
end $$;

-- Replay data: the day's visible runs, or just one of them. Hidden runs are never returned.
create or replace function public.drive_admin_day_paths(p_day_id text, p_run_id bigint default null)
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.drive_require_admin();
  return coalesce((select json_agg(json_build_object('name', name, 'time_ms', time_ms, 'track_id', track_id, 'twist', twist, 'path', path) order by time_ms, created_at)
    from (select * from drive.daily_runs
          where day_id = p_day_id and not hidden and (p_run_id is null or id = p_run_id)
          order by time_ms, created_at limit 200) r), '[]'::json);
end $$;

create or replace function public.drive_admin_set_hidden(p_run_id bigint, p_hidden boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.drive_require_admin(); r record;
begin
  update drive.daily_runs set hidden = p_hidden where id = p_run_id returning day_id, name, time_ms into r;
  if not found then raise exception 'no such run'; end if;
  insert into drive.admin_log (admin, action, run_id, day_id, detail)
  values (me, case when p_hidden then 'hide run' else 'restore run' end, p_run_id, r.day_id, r.name || ' ' || r.time_ms || ' ms');
end $$;

-- Renames every stored run of that run's player to 'Driver'. (A later lap sends whatever their device has then.)
create or replace function public.drive_admin_reset_name(p_run_id bigint)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.drive_require_admin(); r record;
begin
  select player_id, day_id, name into r from drive.daily_runs where id = p_run_id;
  if not found then raise exception 'no such run'; end if;
  update drive.daily_runs set name = 'Driver' where player_id = r.player_id;
  insert into drive.admin_log (admin, action, run_id, day_id, detail) values (me, 'reset name', p_run_id, r.day_id, r.name);
end $$;

create or replace function public.drive_admin_history(p_limit integer default 100)
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.drive_require_admin();
  return coalesce((select json_agg(json_build_object('at', l.at, 'action', l.action, 'run_id', l.run_id, 'day_id', l.day_id,
      'detail', l.detail, 'by', left(l.admin::text, 8)) order by l.at desc, l.id desc)
    from (select * from drive.admin_log order by at desc, id desc limit least(greatest(coalesce(p_limit, 100), 1), 500)) l), '[]'::json);
end $$;

-- Supabase may grant new public functions to its API roles by default: revoke from each by name, then grant.
revoke all on function
  public.drive_is_admin(), public.drive_require_admin(), public.drive_leaderboard(text, uuid, integer),
  public.drive_submit_run(text, text, text, uuid, text, integer, text), public.drive_admin_replay(text, text),
  public.drive_admin_stats(integer), public.drive_admin_runs(text), public.drive_admin_day_paths(text, bigint),
  public.drive_admin_set_hidden(bigint, boolean), public.drive_admin_reset_name(bigint), public.drive_admin_history(integer)
  from public, anon, authenticated;
grant execute on function
  public.drive_submit_run(text, text, text, uuid, text, integer, text), public.drive_leaderboard(text, uuid, integer),
  public.drive_admin_replay(text, text)
  to anon, authenticated;
grant execute on function
  public.drive_is_admin(), public.drive_admin_stats(integer), public.drive_admin_runs(text),
  public.drive_admin_day_paths(text, bigint), public.drive_admin_set_hidden(bigint, boolean),
  public.drive_admin_reset_name(bigint), public.drive_admin_history(integer)
  to authenticated;
grant execute on function
  public.drive_is_admin(), public.drive_require_admin(), public.drive_leaderboard(text, uuid, integer),
  public.drive_submit_run(text, text, text, uuid, text, integer, text), public.drive_admin_replay(text, text),
  public.drive_admin_stats(integer), public.drive_admin_runs(text), public.drive_admin_day_paths(text, bigint),
  public.drive_admin_set_hidden(bigint, boolean), public.drive_admin_reset_name(bigint), public.drive_admin_history(integer)
  to service_role;
