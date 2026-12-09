// Graphics settings modal UI controller. Binds DOM controls inside #gfxModal to gfxStore.
// Pure row metadata + value coercion helpers are exported for unit testing.

export const GFX_MENU_ROWS = Object.freeze([
  Object.freeze({
    field: 'preset',
    label: 'PRESET',
    isPreset: true,
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'low', label: 'LOW' }),
      Object.freeze({ value: 'medium', label: 'MEDIUM' }),
      Object.freeze({ value: 'high', label: 'HIGH' }),
    ]),
  }),
  Object.freeze({
    field: 'dprCap',
    label: 'RESOLUTION',
    type: 'number',
    options: Object.freeze([
      Object.freeze({ value: 1, label: '1x' }),
      Object.freeze({ value: 1.5, label: '1.5x' }),
      Object.freeze({ value: 2, label: '2x' }),
    ]),
  }),
  Object.freeze({
    field: 'shadows',
    label: 'SHADOWS',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'off', label: 'OFF' }),
      Object.freeze({ value: 'low', label: 'LOW' }),
      Object.freeze({ value: 'medium', label: 'MED' }),
      Object.freeze({ value: 'high', label: 'HIGH' }),
    ]),
  }),
  Object.freeze({
    field: 'aa',
    label: 'ANTI-ALIAS',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'off', label: 'OFF' }),
      Object.freeze({ value: 'fxaa', label: 'FXAA' }),
      Object.freeze({ value: 'smaa', label: 'SMAA' }),
    ]),
  }),
  Object.freeze({
    field: 'ao',
    label: 'AMBIENT OCCLUSION',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'off', label: 'OFF' }),
      Object.freeze({ value: 'half', label: 'HALF' }),
      Object.freeze({ value: 'full', label: 'FULL' }),
    ]),
  }),
  Object.freeze({
    field: 'bloom',
    label: 'BLOOM',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'off', label: 'OFF' }),
      Object.freeze({ value: 'low', label: 'LOW' }),
      Object.freeze({ value: 'high', label: 'HIGH' }),
    ]),
  }),
  Object.freeze({
    field: 'detail',
    label: 'DETAIL',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'low', label: 'LOW' }),
      Object.freeze({ value: 'medium', label: 'MED' }),
      Object.freeze({ value: 'high', label: 'HIGH' }),
    ]),
  }),
  Object.freeze({
    field: 'weatherFx',
    label: 'RAIN & PARTICLES',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'off', label: 'OFF' }),
      Object.freeze({ value: 'reduced', label: 'REDUCED' }),
      Object.freeze({ value: 'full', label: 'FULL' }),
    ]),
  }),
  Object.freeze({
    field: 'drawDist',
    label: 'DRAW DISTANCE',
    type: 'enum',
    options: Object.freeze([
      Object.freeze({ value: 'near', label: 'NEAR' }),
      Object.freeze({ value: 'normal', label: 'NORMAL' }),
      Object.freeze({ value: 'far', label: 'FAR' }),
    ]),
  }),
  Object.freeze({
    field: 'autoQuality',
    label: 'AUTO QUALITY',
    type: 'boolean',
    options: Object.freeze([
      Object.freeze({ value: false, label: 'OFF' }),
      Object.freeze({ value: true, label: 'ON' }),
    ]),
  }),
  Object.freeze({
    field: 'showFps',
    label: 'FPS COUNTER',
    type: 'boolean',
    options: Object.freeze([
      Object.freeze({ value: false, label: 'OFF' }),
      Object.freeze({ value: true, label: 'ON' }),
    ]),
  }),
]);

const ROW_BY_FIELD = new Map(GFX_MENU_ROWS.map((r) => [r.field, r]));

export function formatRowValue(value) {
  return String(value);
}

export function parseRowValue(field, raw) {
  const row = ROW_BY_FIELD.get(field);
  if (!row) return raw;
  if (row.type === 'number') return Number(raw);
  if (row.type === 'boolean') return raw === 'true';
  return String(raw);
}

export function renderGfxRowsHtml() {
  return GFX_MENU_ROWS.map((row) => {
    const btns = row.options
      .map((o) => `<button type="button" class="nav" data-v="${formatRowValue(o.value)}">${o.label}</button>`)
      .join('');
    const tag = row.isPreset ? '<span class="gfx-tag hidden" id="gfxCustomTag" data-gfx-custom>CUSTOM</span>' : '';
    return `<div class="gfx-row" data-field="${row.field}"><span class="k"><span>${row.label}</span>${tag}</span><div class="seg" role="group" aria-label="${row.label}">${btns}</div></div>`;
  }).join('');
}

/**
 * Mount the graphics settings modal UI onto `modal` (#gfxModal) backed by `store` (createGfxStore).
 * Options:
 *  - modal: HTMLElement (#gfxModal)
 *  - store: { get, set, applyPreset, reset, subscribe }
 *  - onOpen?: (openerEl) => void
 *  - onClose?: (returnEl) => void
 *  - onFocus?: (el) => void
 */
export function createGfxMenu({ modal, store, onOpen, onClose, onFocus } = {}) {
  if (!modal || !store) {
    return {
      isOpen: () => false,
      open: () => {},
      close: () => false,
      render: () => {},
      destroy: () => {},
    };
  }

  const rowsRoot = modal.querySelector('#gfxRows') || modal.querySelector('.gfx-rows');
  if (rowsRoot && !rowsRoot.querySelector('[data-field]')) {
    rowsRoot.innerHTML = renderGfxRowsHtml();
  }

  const resetBtn = modal.querySelector('#gfxReset') || modal.querySelector('[data-gfx-reset]');
  const doneBtn = modal.querySelector('#gfxDone') || modal.querySelector('[data-gfx-done]');
  let opener = null;

  function render(settings = store.get()) {
    const rows = modal.querySelectorAll('[data-field]');
    for (const row of rows) {
      const field = row.dataset.field;
      const cur = formatRowValue(settings[field]);
      const buttons = row.querySelectorAll('.seg button[data-v]');
      for (const btn of buttons) {
        const selected = btn.dataset.v === cur;
        btn.classList.toggle('sel', selected);
        btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      }
    }
    const customTags = modal.querySelectorAll('[data-gfx-custom], #gfxCustomTag');
    const isCustom = settings.preset === 'custom';
    for (const tag of customTags) tag.classList.toggle('hidden', !isCustom);
  }

  function isOpen() {
    return !modal.classList.contains('hidden');
  }

  function initialFocusTarget() {
    return (
      modal.querySelector('[data-field="preset"] .seg button.sel') ||
      modal.querySelector('[data-field="preset"] .seg button.nav') ||
      doneBtn ||
      modal.querySelector('.nav')
    );
  }

  function open(openerEl = null) {
    opener = openerEl || (typeof document !== 'undefined' && document.activeElement !== document.body ? document.activeElement : null);
    modal.classList.remove('hidden');
    render(store.get());
    onOpen?.(opener);
    const target = initialFocusTarget();
    if (target) {
      if (onFocus) onFocus(target);
      else target.focus?.();
    }
  }

  function close(restoreFocus = false) {
    if (!isOpen()) {
      opener = null;
      return false;
    }
    modal.classList.add('hidden');
    const ret = opener;
    opener = null;
    onClose?.(restoreFocus ? ret : null);
    return true;
  }

  function onModalClick(e) {
    if (e.target === modal) {
      close(true);
      return;
    }
    const btn = e.target.closest?.('button');
    if (!btn || !modal.contains(btn)) return;
    if (btn === doneBtn || btn.hasAttribute?.('data-gfx-done')) {
      close(true);
      return;
    }
    if (btn === resetBtn || btn.hasAttribute?.('data-gfx-reset')) {
      store.reset();
      return;
    }
    const row = btn.closest?.('[data-field]');
    if (!row || btn.dataset.v == null) return;
    const field = row.dataset.field;
    if (field === 'preset') {
      store.applyPreset(btn.dataset.v);
    } else {
      store.set({ [field]: parseRowValue(field, btn.dataset.v) });
    }
  }

  modal.addEventListener('click', onModalClick);
  const unsub = store.subscribe((next) => render(next));
  render(store.get());

  return {
    isOpen,
    open,
    close,
    render,
    destroy() {
      unsub?.();
      modal.removeEventListener('click', onModalClick);
    },
  };
}
