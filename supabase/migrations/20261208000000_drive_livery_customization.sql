-- Car customization: lets the stored livery carry the new cosmetic keys. Apply after
-- 20261207000000_drive_launch_hardening.sql, before or with the client that sends them. Only drive.clean_livery
-- and the size check on the two livery columns change: no grant or other function does, and no stored row is rewritten.
--
-- A livery as stored: { pattern, c1, c2, c3?, number? } as before, plus any of
--   v: 2; p2 (newer pattern; `pattern` then holds its original-seven stand-in); fin; helmet; plate;
--   rim, tw, h1, h2 (24-bit integer colours); dc ("side.nose.wing.cover"); kit ("wing.nose.fin.pod").
-- A bad required field (pattern, c1, c2) still gives null; a bad optional one is dropped; unknown keys are dropped.
-- The size cap goes from 300 to 480 bytes, here and in the check on profiles.livery and daily_runs.livery. Never raises.
-- The lists below match src/livery.js (src/liverySql.test.js).
create or replace function drive.clean_livery(p jsonb)
returns jsonb language plpgsql immutable set search_path = '' as $$
declare
  c_patterns constant text[] := array['stripes', 'chevrons', 'split', 'fade', 'flash', 'hoops', 'checker'];
  c_new_patterns constant text[] := array['pinstripe', 'halves', 'sash', 'dart', 'blocks', 'tips'];
  c_fin constant text[] := array['matte', 'metallic', 'chrome', 'carbon'];
  c_helmet constant text[] := array['stripe', 'band', 'split', 'star', 'flame'];
  c_plate constant text[] := array['round', 'slant', 'bare'];
  c_decals constant text[] := array['flame', 'star', 'stars', 'bolt', 'chek', 'tri', 'isle', 'n7', 'n13', 'zoop', 'blip', 'moxo'];
  c_wing constant text[] := array['std', 'big', 'swan', 'twin'];
  c_nose constant text[] := array['std', 'wide', 'dart'];
  c_finpart constant text[] := array['std', 'shark', 'none'];
  c_pod constant text[] := array['std', 'wing', 'vane'];
  v_out jsonb;
  v_key text;
  v_text text;
  v_num numeric;
  v_decal text;
begin
  if p is null or jsonb_typeof(p) <> 'object' or octet_length(p::text) > 480 then return null; end if;
  if not coalesce(p ->> 'pattern' = any (c_patterns), false) then return null; end if;
  v_out := jsonb_build_object('pattern', p ->> 'pattern');
  foreach v_key in array array['c1', 'c2', 'c3', 'number', 'rim', 'tw', 'h1', 'h2'] loop
    v_num := case when jsonb_typeof(p -> v_key) = 'number' then (p ->> v_key)::numeric end;
    if v_num = trunc(v_num) and v_num between (case when v_key = 'number' then 1 else 0 end)
        and (case when v_key = 'number' then 99 else 16777215 end) then
      v_out := v_out || jsonb_build_object(v_key, v_num::integer);
    elsif v_key in ('c1', 'c2') then
      return null;
    end if;
  end loop;
  foreach v_key in array array['p2', 'fin', 'helmet', 'plate'] loop
    v_text := case when jsonb_typeof(p -> v_key) = 'string' then p ->> v_key end;
    if v_text = any (case v_key when 'p2' then c_new_patterns when 'fin' then c_fin when 'helmet' then c_helmet else c_plate end) then
      v_out := v_out || jsonb_build_object(v_key, v_text);
    end if;
  end loop;
  -- four decal slots, each empty or a preset id; kept only if every slot is valid and one is used
  v_text := case when jsonb_typeof(p -> 'dc') = 'string' then p ->> 'dc' end;
  if array_length(string_to_array(v_text, '.'), 1) = 4 and v_text <> '...' then
    foreach v_decal in array string_to_array(v_text, '.') loop
      if v_decal <> '' and not v_decal = any (c_decals) then v_text := null; exit; end if;
    end loop;
    if v_text is not null then v_out := v_out || jsonb_build_object('dc', v_text); end if;
  end if;
  v_text := case when jsonb_typeof(p -> 'kit') = 'string' then p ->> 'kit' end;
  if array_length(string_to_array(v_text, '.'), 1) = 4
      and split_part(v_text, '.', 1) = any (c_wing) and split_part(v_text, '.', 2) = any (c_nose)
      and split_part(v_text, '.', 3) = any (c_finpart) and split_part(v_text, '.', 4) = any (c_pod) then
    v_out := v_out || jsonb_build_object('kit', v_text);
  end if;
  if p -> 'v' = '2'::jsonb then v_out := v_out || '{"v": 2}'::jsonb; end if;
  return v_out;
end $$;
revoke all on function drive.clean_livery(jsonb) from public, anon, authenticated;

alter table drive.profiles drop constraint if exists profiles_livery_check;
alter table drive.profiles add constraint profiles_livery_check check (octet_length(livery::text) <= 480);

alter table drive.daily_runs drop constraint if exists daily_runs_livery_check;
alter table drive.daily_runs add constraint daily_runs_livery_check check (octet_length(livery::text) <= 480);
