import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { LEGACY_PATTERN_IDS, PATTERN_IDS, FINISH_IDS, HELMET_IDS, PLATE_IDS, DECAL_IDS, KIT_PARTS, EXTRA_KEYS, PATTERNS, packLivery, formatKit } from './livery.js';

const sql = readFileSync(new URL('../supabase/migrations/20261208000000_drive_livery_customization.sql', import.meta.url), 'utf8');
const list = (name) => [...sql.match(new RegExp(`${name} constant text\\[\\] := array\\[([^\\]]*)\\]`))[1].matchAll(/'([^']*)'/g)].map((m) => m[1]);
const longest = (ids) => ids.reduce((a, b) => (b.length > a.length ? b : a), '');

describe('drive.clean_livery matches the client', () => {
  it('allows exactly the client ids (defaults are never sent)', () => {
    expect(list('c_patterns')).toEqual(LEGACY_PATTERN_IDS);
    expect(list('c_new_patterns')).toEqual(PATTERN_IDS.filter((id) => !LEGACY_PATTERN_IDS.includes(id)));
    expect(list('c_fin')).toEqual(FINISH_IDS.slice(1));
    expect(list('c_helmet')).toEqual(HELMET_IDS.slice(1));
    expect(list('c_plate')).toEqual(PLATE_IDS.slice(1));
    expect(list('c_decals')).toEqual(DECAL_IDS.slice(1));
    expect(['c_wing', 'c_nose', 'c_finpart', 'c_pod'].map(list)).toEqual(KIT_PARTS.map(([, , parts]) => parts.map((p) => p[0])));
    for (const key of [...EXTRA_KEYS, 'p2', 'v']) expect(sql).toMatch(new RegExp(`'${key}'|"${key}"`));
  });

  it('the largest livery the client can send fits the 300 byte cap', () => {
    const decal = longest(DECAL_IDS);
    const big = packLivery({
      pattern: longest(PATTERNS.filter((p) => p.legacy).map((p) => p.id)), c1: 0xffffff, c2: 0xffffff, c3: 0xffffff, number: 99,
      fin: longest(FINISH_IDS), helmet: longest(HELMET_IDS), plate: longest(PLATE_IDS), rim: 0xffffff, tw: 0xffffff, h1: 0xffffff, h2: 0xffffff,
      dc: [decal, decal, decal, decal].join('.'),
      kit: formatKit(Object.fromEntries(KIT_PARTS.map(([key, , parts]) => [key, longest(parts.map((p) => p[0]))]))),
    });
    // jsonb text puts a space after every ':' and ','; 'chevrons' is the longest stand-in
    const text = JSON.stringify({ ...big, pattern: 'chevrons' }).replace(/([:,])/g, '$1 ');
    expect(sql).toContain('octet_length(p::text) > 300');
    expect(text.length).toBeLessThanOrEqual(300);
  });
});
