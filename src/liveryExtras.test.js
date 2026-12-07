import { describe, it, expect } from 'vitest';
import { createEditor, editEditor, editorTeam, sanitizeLivery, sanitizeTeam, packLivery, mergeLivery, EXTRA_KEYS } from './livery.js';

const OLD = { pattern: 'hoops', c1: 0x112233, c2: 0xaabbcc, c3: 0x010203, number: 23 };
const NEW = { ...OLD, pattern: 'sash', fin: 'chrome', rim: 0x00ff00, tw: 0xff0000, helmet: 'star', h1: 0, h2: 0xffffff, plate: 'round', dc: 'flame..bolt.tri', kit: 'big.dart.shark.vane' };

describe('cosmetic livery fields', () => {
  it('leaves old liveries exactly as they were', () => {
    expect(sanitizeLivery(OLD)).toEqual(OLD);
    expect(packLivery(OLD)).toEqual(OLD);
    expect(editorTeam(createEditor({ name: 'Northline', ...OLD })).livery).toEqual({ pattern: 'hoops', c3: 0x010203, number: 23 });
  });

  it('round-trips through storage, the wire and the editor', () => {
    const wire = packLivery(NEW);
    expect(wire).toEqual({ ...NEW, pattern: 'flash', p2: 'sash', v: 2 }); // a stand-in an older database accepts
    expect(packLivery(wire)).toEqual(wire);
    expect(sanitizeLivery(JSON.parse(JSON.stringify(wire)))).toEqual(NEW);
    expect(sanitizeTeam({ name: 'Northline', livery: NEW }).livery).toEqual(NEW);
    const { driver, name, tag, ...state } = createEditor(createEditor({ name: 'Northline', livery: wire }));
    expect(state).toEqual(NEW);
  });

  it('drops unknown values and keys, and clears on default', () => {
    const junk = { ...OLD, fin: 'gold', rim: 'red', tw: -1, helmet: 'classic', plate: 5, dc: 'ferrari.x', kit: 'jet', extra: 'x' };
    expect(sanitizeLivery(junk)).toEqual(OLD);
    expect(packLivery(junk)).toEqual(OLD);
    const e = createEditor({ name: 'Northline', ...NEW });
    expect(editEditor(e, { fin: 'gold', rim: 'nope' })).toEqual(e);
    const cleared = editEditor(e, { fin: 'gloss', rim: null, tw: null, helmet: 'classic', h1: null, h2: null, plate: 'square', dc: '...', kit: 'std.std.std.std' });
    for (const k of EXTRA_KEYS) expect(cleared).not.toHaveProperty(k);
  });

  it('a version 2 profile replaces local extras, an old one keeps them', () => {
    expect(sanitizeLivery(mergeLivery(NEW, { ...OLD, v: 2 }))).toEqual(OLD);
    expect(sanitizeLivery(mergeLivery(NEW, OLD))).toEqual({ ...NEW, ...OLD });
    expect(sanitizeLivery(mergeLivery(OLD, packLivery(NEW)))).toEqual(NEW);
  });
});
