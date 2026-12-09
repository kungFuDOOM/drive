import { describe, it, expect } from 'vitest';
import fs from 'node:fs';

const dir = new URL('../../supabase/migrations/', import.meta.url);
const sql = fs.readFileSync(new URL('20261129000000_drive_baseline.sql', dir), 'utf8');
const FUNCTIONS = ['submit_run', 'leaderboard', 'admin_replay', 'is_admin', 'require_admin', 'admin_stats', 'admin_runs',
  'admin_day_paths', 'admin_set_hidden', 'admin_reset_name', 'admin_history'].map((f) => `drive_${f}`);

describe('database baseline', () => {
  it('comes first, and needs nothing from another app', () => {
    expect(fs.readdirSync(dir).sort()).toEqual(['20261129000000_drive_baseline.sql', '20261129120000_drive_best_lap.sql', '20261130000000_drive_profiles.sql', '20261207000000_drive_launch_hardening.sql', '20261208000000_drive_livery_customization.sql', '20261209000000_drive_daily_restart_dec9.sql', '20261209000100_drive_site_settings.sql']);
    expect(sql).not.toMatch(/pokejam_/i);
    expect(sql).toContain('create table if not exists public.drive_admins');
    expect(sql).toContain('select 1 from public.drive_admins where user_id = auth.uid()');
  });
  it('defines all the functions, each security definer with an empty search_path', () => {
    const defined = [...sql.matchAll(/^create or replace function public\.(\w+)\(/gm)].map((m) => m[1]);
    expect(defined.sort()).toEqual([...FUNCTIONS].sort());
    expect(sql.match(/security definer set search_path = '' as \$\$/g)).toHaveLength(FUNCTIONS.length);
  });
  it('lets signed-out players call only the three game functions', () => {
    const [, open] = sql.match(/grant execute on function\s([^;]*?)\sto anon, authenticated;/);
    expect([...open.matchAll(/public\.(\w+)/g)].map((m) => m[1]).sort()).toEqual(['drive_admin_replay', 'drive_leaderboard', 'drive_submit_run']);
    expect(sql.match(/\bto anon\b/g)).toHaveLength(1);
  });
});

// the behaviour lives in the database; these pin the migration's text
describe('best-lap migration', () => {
  const next = fs.readFileSync(new URL('20261129120000_drive_best_lap.sql', dir), 'utf8');
  it('keeps one record per player and day, replacing time and path together and only when faster', () => {
    expect(next).toContain('create unique index if not exists daily_runs_one_per_day on drive.daily_runs (day_id, player_id);');
    expect(next).toContain('elsif not v_old.hidden and p_time_ms < v_old.time_ms then');
    expect(next).toMatch(/update drive\.daily_runs set [^;]*time_ms = p_time_ms, path = p_path/);
    expect(next.match(/insert into drive\.daily_runs/g)).toHaveLength(1);
  });
  it('gives a lap to the Pacific day it started on, and replaces the old function', () => {
    expect(next).toContain("v_cutoff := (v_day + 1)::timestamp at time zone 'America/Los_Angeles';");
    expect(next).toContain('if p_started_at >= v_cutoff or v_start >= v_cutoff then raise exception');
    expect(next).toContain('drop function if exists public.drive_submit_run(text, text, text, uuid, text, integer, text);');
    expect(next).toContain("security definer set search_path = '' as $$");
  });
});

describe('profiles migration', () => {
  const next = fs.readFileSync(new URL('20261130000000_drive_profiles.sql', dir), 'utf8');
  const body = (name) => next.split(`function public.${name}(`)[1].split('end $$')[0];
  it('claims a device id once: never replaced, never taken from another account', () => {
    const claim = body('drive_claim_player');
    expect(claim).toContain('me uuid := drive.require_player();');
    expect(next).toContain('player_id uuid not null unique');
    expect(claim).toContain('if exists (select 1 from drive.profiles where player_id = v_id) then v_id := gen_random_uuid(); end if;');
    expect(claim.match(/insert into drive\.profiles/g)).toHaveLength(1);
    expect(next).not.toMatch(/set[^;]*\bplayer_id =/);
  });
  it('keeps profiles private, and history to the caller', () => {
    expect(next).toContain('revoke all on table drive.profiles from public, anon, authenticated;');
    expect(next).not.toMatch(/grant (select|insert|update|all)\b/i);
    expect(next.match(/create policy profiles_\w+ on drive\.profiles [^;]*user_id = auth\.uid\(\)/g)).toHaveLength(3);
    expect(next).toContain('create or replace function public.drive_my_history(p_limit integer default 400)');
    expect(body('drive_my_history')).toContain('where p.user_id = me');
    const [, open] = next.match(/grant execute on function public\.(\w+)\([^;]*\sto anon,/);
    expect(open).toBe('drive_submit_run');
    expect(next.match(/\bto anon\b/g)).toHaveLength(1);
  });
  it('replaces the livery only with a faster lap, and keeps one row per player and day', () => {
    const submit = body('drive_submit_run');
    expect(submit).toContain('elsif not v_old.hidden and p_time_ms < v_old.time_ms then');
    expect(submit).toMatch(/update drive\.daily_runs set [^;]*time_ms = p_time_ms, path = p_path, livery = v_livery/);
    expect(submit.match(/insert into drive\.daily_runs/g)).toHaveLength(1);
    expect(next).toContain('drop function if exists public.drive_submit_run(text, text, text, uuid, text, integer, text, timestamptz);');
    for (const fn of ['drive_admin_replay', 'drive_admin_day_paths']) expect(body(fn)).toContain("'path', path, 'livery', livery)");
  });
});
