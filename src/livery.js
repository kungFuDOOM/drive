// Custom team + livery: pure data helpers (sanitising, limits, defaults). No DOM / three.js, so tests run in Node.
// Pattern presets are original designs (no real team liveries).
import { isProfane } from './profanity.js';

/**
 * Livery pattern presets shown in the editor. `style` is the body-builder style in cars.js.
 * `legacy` (newer patterns only) is the original pattern sent in its place on the wire, with the real id in `p2`:
 * a database or tab that predates the newer ones keeps the colours and a close design instead of dropping the livery.
 */
export const PATTERNS = [
  { id: 'stripes', name: 'STRIPES', style: 'stripe' },
  { id: 'chevrons', name: 'CHEVRONS', style: 'chevron' },
  { id: 'split', name: 'SPLIT', style: 'twotone' },
  { id: 'fade', name: 'FADE', style: 'fade' },
  { id: 'flash', name: 'FLASH', style: 'flash' },
  { id: 'hoops', name: 'HOOPS', style: 'hoop' },
  { id: 'checker', name: 'CHECKER', style: 'checker' },
  { id: 'pinstripe', name: 'PINSTRIPE', style: 'pin', legacy: 'stripes' },
  { id: 'halves', name: 'HALVES', style: 'halves', legacy: 'split' },
  { id: 'sash', name: 'SASH', style: 'sash', legacy: 'flash' },
  { id: 'dart', name: 'DART', style: 'dart', legacy: 'chevrons' },
  { id: 'blocks', name: 'BLOCKS', style: 'blocks', legacy: 'checker' },
  { id: 'tips', name: 'TIPS', style: 'tips', legacy: 'hoops' },
];
export const PATTERN_IDS = PATTERNS.map((p) => p.id);
export const LEGACY_PATTERN_IDS = PATTERNS.filter((p) => !p.legacy).map((p) => p.id);
/** Size cap of a stored livery (jsonb text), as in drive.clean_livery and the livery column checks. */
export const LIVERY_MAX_BYTES = 480;
export const patternStyle = (id) => (PATTERNS.find((p) => p.id === id) || PATTERNS[0]).style;

// ---- cosmetic options. The first entry of each list is the default and is never stored.
// The same lists are in drive.clean_livery (supabase/migrations); liverySql.test.js fails if they drift.
export const FINISHES = [['gloss', 'GLOSS'], ['matte', 'MATTE'], ['metallic', 'METALLIC'], ['chrome', 'CHROME'], ['carbon', 'CARBON']];
export const HELMETS = [['classic', 'PLAIN'], ['stripe', 'STRIPE'], ['band', 'BAND'], ['split', 'SPLIT'], ['star', 'STAR'], ['flame', 'FLAME']];
export const PLATES = [['square', 'SQUARE'], ['round', 'ROUND'], ['slant', 'SLANT'], ['bare', 'BARE']];
/** Preset stickers (original, made-up designs). '' = none. Ids are short: they are stored with every lap. */
export const DECALS = [['', 'NONE'], ['flame', 'FLAMES'], ['star', 'STAR'], ['stars', 'STARS'], ['bolt', 'BOLT'], ['chek', 'CHEQUER'], ['tri', 'FLAG'], ['isle', 'ISLE FLAG'], ['n7', 'LUCKY 7'], ['n13', '13'], ['zoop', 'ZOOP'], ['blip', 'BLIP'], ['moxo', 'MOXO']];
export const DECAL_SLOTS = [['side', 'SIDEPOD'], ['nose', 'NOSE'], ['wing', 'REAR WING'], ['cover', 'ENGINE COVER']];
/** Body add-ons. Looks only: nothing here reaches physics, collision or timing. */
export const KIT_PARTS = [
  ['wing', 'REAR WING', [['std', 'STANDARD'], ['big', 'BIG'], ['swan', 'SWAN NECK'], ['twin', 'TWIN PLANE']]],
  ['nose', 'NOSE', [['std', 'STANDARD'], ['wide', 'WIDE'], ['dart', 'NEEDLE']]],
  ['fin', 'FIN', [['std', 'STANDARD'], ['shark', 'SHARK'], ['none', 'NONE']]],
  ['pod', 'SIDEPODS', [['std', 'STANDARD'], ['wing', 'WINGLETS'], ['vane', 'VANES']]],
];
const ids = (list) => list.map((e) => e[0]);
export const FINISH_IDS = ids(FINISHES), HELMET_IDS = ids(HELMETS), PLATE_IDS = ids(PLATES), DECAL_IDS = ids(DECALS);
const ENUMS = { fin: FINISH_IDS, helmet: HELMET_IDS, plate: PLATE_IDS };
const COLOR_KEYS = ['rim', 'tw', 'h1', 'h2']; // rim / tyre-stripe / helmet colours; absent = automatic
/** Every optional cosmetic key of a livery. */
export const EXTRA_KEYS = ['fin', 'rim', 'tw', 'helmet', 'h1', 'h2', 'plate', 'dc', 'kit'];

/** "side.nose.wing.cover" -> { side, nose, wing, cover }; unknown ids become ''. */
export function parseDecals(dc) {
  const p = typeof dc === 'string' ? dc.split('.') : [];
  return Object.fromEntries(DECAL_SLOTS.map(([slot], i) => [slot, DECAL_IDS.includes(p[i]) ? p[i] : '']));
}
export const formatDecals = (o) => DECAL_SLOTS.map(([slot]) => (DECAL_IDS.includes(o?.[slot]) ? o[slot] : '')).join('.');
/** "wing.nose.fin.pod" -> { wing, nose, fin, pod }; unknown ids become 'std'. */
export function parseKit(kit) {
  const p = typeof kit === 'string' ? kit.split('.') : [];
  return Object.fromEntries(KIT_PARTS.map(([key, , list], i) => [key, ids(list).includes(p[i]) ? p[i] : 'std']));
}
export const formatKit = (o) => KIT_PARTS.map(([key, , list]) => (ids(list).includes(o?.[key]) ? o[key] : 'std')).join('.');

/** The valid, non-default cosmetic fields of l (colours as integers). Anything else is left out. */
export function extrasOf(l) {
  const o = l && typeof l === 'object' ? l : {}, out = {};
  for (const k of EXTRA_KEYS) {
    const v = o[k];
    if (COLOR_KEYS.includes(k)) { const c = sanitizeColor(v, null); if (c !== null) out[k] = c; }
    else if (k === 'dc') { const d = formatDecals(parseDecals(v)); if (d !== '...') out.dc = d; }
    else if (k === 'kit') { const s = formatKit(parseKit(v)); if (s !== 'std.std.std.std') out.kit = s; }
    else if (ENUMS[k].includes(v) && v !== ENUMS[k][0]) out[k] = v;
  }
  return out;
}
/** The pattern a stored livery means: `p2` (a newer pattern) wins over its stand-in. */
const patternOf = (o) => (PATTERN_IDS.includes(o?.p2) ? o.p2 : o?.pattern);

export const NAME_MIN = 3, NAME_MAX = 18, TAG_MIN = 2, TAG_MAX = 3, NUMBER_MIN = 1, NUMBER_MAX = 99;
/** Colour swatches offered in the editor (any #rrggbb from the colour input is also accepted). */
export const SWATCHES = [0xe8472a, 0xff8a1f, 0xf2c230, 0xbfe84a, 0x38c48a, 0x1fb6d6, 0x1d8fd1, 0x3355cc, 0xa868f0, 0xf06aa0, 0xf2f2f4, 0x2a2a36];

/**
 * Clean user text: printable characters only (no control chars, no HTML-significant <>&"'`), collapse whitespace,
 * trim, cap length. Letters (any script), digits, space and - . _ ! # + are kept.
 */
export function sanitizeText(s, max) {
  if (typeof s !== 'string') s = s == null ? '' : String(s);
  s = s.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, '');
  s = s.replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N} \-._!#+]/gu, '');
  s = s.replace(/\s+/g, ' ').trim();
  return [...s].slice(0, max).join('').trim();
}
/** Why a raw name is rejected: 'short' | 'blocked' | null if it would sanitise cleanly. */
export function nameIssue(s, min = NAME_MIN, max = NAME_MAX) {
  const t = sanitizeText(s, max);
  if ([...t].length < min) return 'short';
  if (isProfane(t)) return 'blocked';
  return null;
}
/** Team / driver name: 3-18 chars after sanitising, or null if too short / blocked. */
export function sanitizeName(s, min = NAME_MIN, max = NAME_MAX) {
  return nameIssue(s, min, max) ? null : sanitizeText(s, max);
}
/** 2-3 letter/digit upper-case tag; derived from the name when the input is empty/invalid/blocked. */
export function sanitizeTag(tag, name = '') {
  const t = sanitizeText(tag, 8).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, TAG_MAX);
  if (t.length >= TAG_MIN && !isProfane(t)) return t;
  const d = deriveTag(name);
  return isProfane(d) ? 'TM' : d;
}
/** Tag from a team name: initials of up to 3 words, else the first 3 consonant-ish letters. */
export function deriveTag(name) {
  const clean = sanitizeText(name, NAME_MAX).toUpperCase().normalize('NFD').replace(/[^A-Z0-9 ]/g, '');
  const words = clean.split(' ').filter(Boolean);
  let t = words.length >= 2 ? words.slice(0, 3).map((w) => w[0]).join('') : '';
  if (t.length < 3) {
    const w = (words[0] || '').replace(/ /g, ''), cons = w.slice(1).replace(/[AEIOU]/g, ''), rest = w.slice(1).replace(/[^AEIOU]/g, '');
    t = words.length >= 2 ? (t + cons + rest + 'XXX') : (w.slice(0, 1) + cons + rest + 'XXX');
  }
  return t.slice(0, TAG_MAX);
}
/** #rrggbb / number -> 24-bit int, or the fallback. */
export function sanitizeColor(c, fallback = 0xe8472a) {
  if (typeof c === 'number' && Number.isInteger(c) && c >= 0 && c <= 0xffffff) return c;
  if (typeof c === 'string' && /^#?[0-9a-f]{6}$/i.test(c.trim())) return parseInt(c.trim().replace('#', ''), 16);
  return fallback;
}
export function sanitizeNumber(n, fallback = 1) {
  const v = typeof n === 'string' ? parseInt(n, 10) : n;
  return Number.isInteger(v) && v >= NUMBER_MIN && v <= NUMBER_MAX ? v : fallback;
}
export const hexStr = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);

export function defaultLivery() {
  return { pattern: 'chevrons', c1: 0xe8472a, c2: 0xffd24a, c3: 0x15151a, number: 1 };
}
/** Validate a stored/edited livery; every field falls back independently. */
export function sanitizeLivery(l) {
  const d = defaultLivery(), o = l && typeof l === 'object' ? l : {}, pattern = patternOf(o);
  return {
    pattern: PATTERN_IDS.includes(pattern) ? pattern : d.pattern,
    c1: sanitizeColor(o.c1, d.c1), c2: sanitizeColor(o.c2, d.c2), c3: sanitizeColor(o.c3, d.c3),
    number: sanitizeNumber(o.number, d.number),
    ...extrasOf(o),
  };
}
/**
 * A livery as it is sent and stored: { pattern, c1, c2, c3?, number? } with integer colours, plus (version 2) the
 * cosmetic keys that differ from the default, or null for junk. Unlike sanitizeLivery it invents nothing.
 * Same rules as drive.clean_livery in the database. Safe to call on its own output.
 */
export function packLivery(l) {
  const int = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  if (!l || typeof l !== 'object') return null;
  const preset = PATTERNS.find((p) => p.id === patternOf(l));
  if (!preset || !int(l.c1, 0, 0xffffff) || !int(l.c2, 0, 0xffffff)) return null;
  const out = { pattern: preset.legacy || preset.id, c1: l.c1, c2: l.c2 };
  if (int(l.c3, 0, 0xffffff)) out.c3 = l.c3;
  if (int(l.number, NUMBER_MIN, NUMBER_MAX)) out.number = l.number;
  if (preset.legacy) out.p2 = preset.id;
  // stored colours are integers only, like c1..c3
  Object.assign(out, extrasOf(Object.fromEntries(Object.entries(l).filter(([k, v]) => !COLOR_KEYS.includes(k) || int(v, 0, 0xffffff)))));
  if (l.v === 2 || preset.legacy || EXTRA_KEYS.some((k) => k in out)) out.v = 2;
  return out;
}
/** The livery a car built from `team` wears, in its stored form (null for a team without one). */
export const teamLivery = (team) => packLivery({ ...team?.livery, c1: team?.c1, c2: team?.c2, v: 2 });
/**
 * A stored livery laid over the one on this device. A version 2 livery says everything about the car, so local
 * extras it does not name go back to default; an older one only knows pattern, colours and number.
 */
export function mergeLivery(local, stored) {
  const base = { ...(local || {}) };
  if (stored?.v === 2) for (const k of EXTRA_KEYS) delete base[k];
  const { v, p2, ...rest } = stored || {};
  return { ...base, ...rest, ...(stored ? { pattern: patternOf(stored) } : {}) };
}
/** Custom team: { name, tag, livery }. Invalid names fall back to the given default name. */
export function sanitizeTeam(t, fallbackName = 'Privateer Racing') {
  const o = t && typeof t === 'object' ? t : {};
  const name = sanitizeName(o.name) || fallbackName;
  return { name, tag: sanitizeTag(o.tag, name), livery: sanitizeLivery(o.livery) };
}
/** Team object as used by the race / car builder ({ name, tag, c1, c2, livery:{pattern, c3, number} }). */
export function teamFromCustom(t) {
  const s = sanitizeTeam(t), l = s.livery;
  return { name: s.name, tag: s.tag, c1: l.c1, c2: l.c2, custom: true, livery: { pattern: l.pattern, c3: l.c3, number: l.number, ...extrasOf(l) } };
}

const DEFAULT_DRIVER = 'Casey Morrow';

/**
 * Editor snapshot: { driver, name, tag, pattern, c1, c2, c3, number, ...cosmetic extras }.
 * Accepts a previous snapshot, a garage ({ driver, team }) or a partial team.
 */
export function createEditor(src) {
  const o = src && typeof src === 'object' ? src : {};
  const fromTeam = o.team && typeof o.team === 'object' ? o.team : null;
  const liv = { ...(fromTeam?.livery || {}), ...(o.livery || {}) };
  const number = sanitizeNumber(o.number ?? liv.number ?? (o.driver && typeof o.driver === 'object' ? o.driver.number : undefined), defaultLivery().number);
  const team = sanitizeTeam({
    name: o.name ?? fromTeam?.name,
    tag: o.tag ?? fromTeam?.tag,
    livery: {
      ...extrasOf({ ...liv, ...o }),
      pattern: o.pattern ?? patternOf(liv),
      c1: o.c1 ?? liv.c1, c2: o.c2 ?? liv.c2, c3: o.c3 ?? liv.c3,
      number,
    },
  });
  const driverRaw = typeof o.driver === 'string' ? o.driver : (o.driver?.name ?? o.driverName ?? '');
  const driver = sanitizeName(driverRaw) || DEFAULT_DRIVER;
  return { driver, name: team.name, tag: team.tag, ...team.livery };
}

/**
 * Apply one editor change. Invalid fields stay as they were (a half-typed name does not wipe the team).
 * `patch.driver` / `patch.name` are the raw text fields; colours, pattern and number are the livery.
 */
export function editEditor(state, patch = {}) {
  const s = createEditor(state);
  const p = patch && typeof patch === 'object' ? patch : {};
  // cosmetic extras: null or the default clears the field, an invalid value leaves it as it was
  const extras = extrasOf(s);
  for (const k of EXTRA_KEYS) {
    if (p[k] === undefined) continue;
    const next = extrasOf({ [k]: p[k] })[k];
    if (next !== undefined) extras[k] = next;
    else if (p[k] === null || p[k] === '' || p[k] === ENUMS[k]?.[0] || p[k] === '...' || p[k] === 'std.std.std.std') delete extras[k];
  }
  return createEditor({
    ...extras,
    driver: p.driver === undefined ? s.driver : (sanitizeName(p.driver) || s.driver),
    name: p.name === undefined ? s.name : (sanitizeName(p.name) || s.name),
    // a new valid name re-derives the tag; an explicit tag (or an invalid name) keeps the previous one
    tag: p.tag !== undefined ? p.tag : (p.name !== undefined && sanitizeName(p.name) ? '' : s.tag),
    pattern: p.pattern === undefined ? s.pattern : (PATTERN_IDS.includes(p.pattern) ? p.pattern : s.pattern),
    c1: p.c1 === undefined ? s.c1 : sanitizeColor(p.c1, s.c1),
    c2: p.c2 === undefined ? s.c2 : sanitizeColor(p.c2, s.c2),
    c3: p.c3 === undefined ? s.c3 : sanitizeColor(p.c3, s.c3),
    number: p.number === undefined ? s.number : sanitizeNumber(p.number, s.number),
  });
}

/** Team builder input for the current editor snapshot (what the 3D preview and the race use). */
export function editorTeam(state) {
  const e = createEditor(state);
  const { driver, name, tag, ...livery } = e;
  return teamFromCustom({ name, tag, livery });
}
