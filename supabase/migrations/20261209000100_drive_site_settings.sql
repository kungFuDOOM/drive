-- Site settings the owner can change from admin.html without a deploy. First key: coin_ca, the Solana community
-- coin's contract address, shown on the home screen only while it is set.

create table if not exists drive.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

-- no policies: reachable only through the security definer functions below.
alter table drive.site_settings enable row level security;
revoke all on table drive.site_settings from public, anon, authenticated;

-- Public read. -> { "coin_ca": "<address>" | null }
create or replace function public.drive_site_settings()
returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('coin_ca', (select s.value from drive.site_settings s where s.key = 'coin_ca'));
$$;

-- Admin write. Only known keys. A null or empty value clears the setting.
create or replace function public.drive_admin_set_site_setting(p_key text, p_value text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  me uuid;
  v_value text := nullif(btrim(coalesce(p_value, '')), '');
begin
  perform public.drive_require_admin();
  me := auth.uid();
  if p_key is distinct from 'coin_ca' then
    raise exception 'unknown setting: %', coalesce(left(p_key, 40), 'null') using errcode = '22023';
  end if;
  if v_value is null then
    delete from drive.site_settings where key = p_key;
    insert into drive.admin_log (admin, action, detail) values (me, 'clear coin CA', null);
    return;
  end if;
  -- a Solana address: base58 (no 0, O, I, l), 32 to 44 characters
  if v_value !~ '^[1-9A-HJ-NP-Za-km-z]{32,44}$' then
    raise exception 'That does not look like a Solana address: 32 to 44 base58 characters (no 0, O, I or l).' using errcode = '22023';
  end if;
  insert into drive.site_settings (key, value, updated_at, updated_by) values (p_key, v_value, now(), me)
  on conflict (key) do update set value = excluded.value, updated_at = now(), updated_by = excluded.updated_by;
  insert into drive.admin_log (admin, action, detail) values (me, 'set coin CA', v_value);
end $$;

-- Supabase may grant new public functions to its API roles by default: revoke from each by name, then grant.
revoke all on function public.drive_site_settings(), public.drive_admin_set_site_setting(text, text)
  from public, anon, authenticated;
grant execute on function public.drive_site_settings() to anon, authenticated, service_role;
grant execute on function public.drive_admin_set_site_setting(text, text) to authenticated, service_role;
