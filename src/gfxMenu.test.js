import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createGfxStore, GFX_FIELDS, presetSettings } from './gfxSettings.js';
import { GFX_MENU_ROWS, formatRowValue, parseRowValue, renderGfxRowsHtml, createGfxMenu } from './gfxMenu.js';

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...cs) => cs.forEach((c) => set.add(c)),
    remove: (...cs) => cs.forEach((c) => set.delete(c)),
    contains: (c) => set.has(c),
    toggle: (c, force) => {
      const next = force === undefined ? !set.has(c) : !!force;
      if (next) set.add(c); else set.delete(c);
      return next;
    },
  };
}

function makeEl(tag, { id = '', classes = [], dataset = {}, attrs = {}, parent = null } = {}) {
  const listeners = new Map();
  const attributes = new Map(Object.entries(attrs));
  const el = {
    tagName: tag.toUpperCase(),
    id,
    classList: makeClassList(classes),
    dataset: { ...dataset },
    children: [],
    parentElement: parent,
    focused: false,
    focus() { this.focused = true; },
    setAttribute(k, v) { attributes.set(k, String(v)); },
    getAttribute(k) { return attributes.get(k) ?? null; },
    hasAttribute(k) { return attributes.has(k); },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) { listeners.get(type)?.delete(fn); },
    dispatchClick(target = el) {
      for (const fn of [...(listeners.get('click') || [])]) fn({ target });
    },
    append(child) {
      child.parentElement = el;
      el.children.push(child);
      return child;
    },
    contains(node) {
      let cur = node;
      while (cur) {
        if (cur === el) return true;
        cur = cur.parentElement;
      }
      return false;
    },
    matches(sel) {
      if (sel === 'button') return el.tagName === 'BUTTON';
      if (sel === '.nav') return el.classList.contains('nav');
      if (sel === '[data-field]') return el.dataset.field !== undefined;
      if (sel === '[data-gfx-custom]') return el.hasAttribute('data-gfx-custom');
      if (sel === '#gfxCustomTag') return el.id === 'gfxCustomTag';
      if (sel === '#gfxReset') return el.id === 'gfxReset';
      if (sel === '#gfxDone') return el.id === 'gfxDone';
      if (sel === '#gfxRows') return el.id === 'gfxRows';
      if (sel === '.gfx-rows') return el.classList.contains('gfx-rows');
      if (sel === '.seg button[data-v]') return el.tagName === 'BUTTON' && el.dataset.v !== undefined && el.parentElement?.classList.contains('seg');
      if (sel === '[data-field="preset"] .seg button.sel') {
        return el.tagName === 'BUTTON' && el.classList.contains('sel') && el.closest('[data-field]')?.dataset.field === 'preset';
      }
      if (sel === '[data-field="preset"] .seg button.nav') {
        return el.tagName === 'BUTTON' && el.classList.contains('nav') && el.closest('[data-field]')?.dataset.field === 'preset';
      }
      return false;
    },
    closest(sel) {
      let cur = el;
      while (cur) {
        if (cur.matches(sel)) return cur;
        cur = cur.parentElement;
      }
      return null;
    },
    querySelectorAll(sel) {
      const parts = sel.split(',').map((s) => s.trim());
      const out = [];
      const walk = (node) => {
        for (const ch of node.children) {
          if (parts.some((p) => ch.matches(p))) out.push(ch);
          walk(ch);
        }
      };
      walk(el);
      return out;
    },
    querySelector(sel) { return el.querySelectorAll(sel)[0] || null; },
  };
  if (parent) parent.append(el);
  return el;
}

function buildMockModal() {
  const modal = makeEl('div', { id: 'gfxModal', classes: ['pop', 'hidden'] });
  const card = makeEl('div', { classes: ['pop-card'], parent: modal });
  const rowsRoot = makeEl('div', { id: 'gfxRows', classes: ['gfx-rows'], parent: card });
  const buttons = {};
  for (const row of GFX_MENU_ROWS) {
    const rowEl = makeEl('div', { classes: ['gfx-row'], dataset: { field: row.field }, parent: rowsRoot });
    if (row.isPreset) {
      makeEl('span', { id: 'gfxCustomTag', classes: ['gfx-tag', 'hidden'], attrs: { 'data-gfx-custom': '' }, parent: rowEl });
    }
    const seg = makeEl('div', { classes: ['seg'], parent: rowEl });
    buttons[row.field] = {};
    for (const opt of row.options) {
      const v = formatRowValue(opt.value);
      buttons[row.field][v] = makeEl('button', { classes: ['nav'], dataset: { v }, parent: seg });
    }
  }
  const actions = makeEl('div', { classes: ['gfx-actions'], parent: card });
  const resetBtn = makeEl('button', { id: 'gfxReset', classes: ['btn', 'nav'], parent: actions });
  const doneBtn = makeEl('button', { id: 'gfxDone', classes: ['btn', 'nav'], parent: actions });
  return { modal, buttons, resetBtn, doneBtn, customTag: modal.querySelector('#gfxCustomTag') };
}

describe('gfxMenu row schema & value parsing', () => {
  it('covers all 11 graphics settings fields and only valid GFX_FIELDS values', () => {
    expect(GFX_MENU_ROWS.map((r) => r.field)).toEqual([
      'preset', 'dprCap', 'shadows', 'aa', 'ao', 'bloom', 'detail', 'weatherFx', 'drawDist', 'autoQuality', 'showFps',
    ]);
    for (const row of GFX_MENU_ROWS) {
      const spec = GFX_FIELDS[row.field];
      expect(spec).toBeDefined();
      for (const opt of row.options) {
        expect(spec.values).toContain(opt.value);
        expect(parseRowValue(row.field, formatRowValue(opt.value))).toBe(opt.value);
      }
    }
  });

  it('renders nav-classed buttons and custom tag in generated HTML', () => {
    const html = renderGfxRowsHtml();
    expect(html).toContain('id="gfxCustomTag"');
    expect(html).toContain('data-field="dprCap"');
    expect(html).toContain('data-v="1.5">1.5x</button>');
    expect(html).toContain('RAIN & PARTICLES');
    expect(html).toContain('FPS COUNTER');
    for (const row of GFX_MENU_ROWS) {
      expect(html).toContain(`data-field="${row.field}"`);
    }
  });
});

describe('createGfxMenu controller', () => {
  it('syncs selected states, handles presets/custom/reset/done/backdrop, and returns opener focus', () => {
    const store = createGfxStore(null, { phone: false });
    const { modal, buttons, resetBtn, doneBtn, customTag } = buildMockModal();
    const opener = makeEl('button', { id: 'pGfx', classes: ['btn', 'nav'] });
    const onClose = vi.fn();
    const onFocus = vi.fn();
    const menu = createGfxMenu({ modal, store, onClose, onFocus });

    expect(menu.isOpen()).toBe(false);
    expect(buttons.preset.high.classList.contains('sel')).toBe(true);
    expect(customTag.classList.contains('hidden')).toBe(true);

    // Open focuses active preset button
    menu.open(opener);
    expect(menu.isOpen()).toBe(true);
    expect(onFocus).toHaveBeenCalledWith(buttons.preset.high);

    // Changing a single graphics option switches preset to custom and shows CUSTOM tag
    modal.dispatchClick(buttons.shadows.off);
    expect(store.get().shadows).toBe('off');
    expect(store.get().preset).toBe('custom');
    expect(buttons.shadows.off.classList.contains('sel')).toBe(true);
    expect(buttons.preset.high.classList.contains('sel')).toBe(false);
    expect(customTag.classList.contains('hidden')).toBe(false);

    // Numeric & boolean rows parse cleanly
    modal.dispatchClick(buttons.dprCap['1.5']);
    expect(store.get().dprCap).toBe(1.5);
    modal.dispatchClick(buttons.showFps.true);
    expect(store.get().showFps).toBe(true);
    expect(buttons.showFps.true.classList.contains('sel')).toBe(true);

    // Picking a preset applies preset (preserving showFps) and hides CUSTOM tag
    modal.dispatchClick(buttons.preset.low);
    expect(store.get()).toEqual({ ...presetSettings('low'), showFps: true });
    expect(buttons.preset.low.classList.contains('sel')).toBe(true);
    expect(buttons.dprCap['1'].classList.contains('sel')).toBe(true);
    expect(customTag.classList.contains('hidden')).toBe(true);

    // External store changes re-render via subscribe
    store.set({ drawDist: 'far' });
    expect(buttons.drawDist.far.classList.contains('sel')).toBe(true);
    expect(customTag.classList.contains('hidden')).toBe(false);

    // Reset restores device defaults
    modal.dispatchClick(resetBtn);
    expect(store.get()).toEqual(presetSettings('high'));
    expect(buttons.preset.high.classList.contains('sel')).toBe(true);
    expect(buttons.showFps.false.classList.contains('sel')).toBe(true);
    expect(customTag.classList.contains('hidden')).toBe(true);

    // DONE closes and returns opener to onClose
    modal.dispatchClick(doneBtn);
    expect(menu.isOpen()).toBe(false);
    expect(onClose).toHaveBeenLastCalledWith(opener);

    // Re-open and close via backdrop click
    menu.open(opener);
    expect(menu.isOpen()).toBe(true);
    modal.dispatchClick(modal);
    expect(menu.isOpen()).toBe(false);
    expect(onClose).toHaveBeenLastCalledWith(opener);

    // Close without focus restore (e.g. hideScreens)
    menu.open(opener);
    menu.close(false);
    expect(menu.isOpen()).toBe(false);
    expect(onClose).toHaveBeenLastCalledWith(null);

    menu.destroy();
  });
});

describe('HTML, main.js, and CSS integration invariants', () => {
  const root = process.cwd();
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  const main = readFileSync(join(root, 'src/main.js'), 'utf8');
  const css = readFileSync(join(root, 'src/front.css'), 'utf8');

  it('declares #gfxModal dialog and all entry points in index.html without removing #optGfx', () => {
    expect(html).toContain('<div id="gfxModal" class="pop hidden" role="dialog" aria-modal="true" aria-labelledby="gfxTitle">');
    expect(html).toContain('<h2 id="gfxTitle">GRAPHICS</h2>');
    expect(html).toContain('id="optGfx"');
    expect(html).toContain('id="setupGfxBtn"');
    expect(html).toContain('id="homeGfxBtn"');
    expect(html).toContain('<button id="pGfx" class="btn nav">GRAPHICS</button>');
  });

  it('gives #gfxModal top navList priority and closes it before unpausing in menuBack/handleActions/keydown', () => {
    expect(main).toMatch(/function navList\(\)\s*\{\s*const root = gfxMenuOpen\(\) \? \$\('gfxModal'\)/);
    const backIdx = main.indexOf('function menuBack()');
    const backBody = main.slice(backIdx, backIdx + 420);
    expect(backBody.indexOf('gfxMenuOpen()')).toBeGreaterThan(-1);
    expect(backBody.indexOf('gfxMenuOpen()')).toBeLessThan(backBody.indexOf("state === 'paused'"));
    expect(main).toMatch(/function hideScreens\(\)[\s\S]*?closeGfxMenu\(false\)/);
    expect(main).toMatch(/if \(a === 'pause'\)\s*\{\s*if \(gfxMenuOpen\(\)\)/);
  });

  it('allows vertical touch scrolling inside #gfxModal rows', () => {
    expect(css).toMatch(/#gfxModal \.gfx-rows,\s*#gfxModal \.gfx-rows \* \{\s*touch-action: pan-y;\s*\}/);
  });
});
