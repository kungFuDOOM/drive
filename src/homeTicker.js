import { esc } from './html.js';

export const TICKER_DURATION_S = 76;

export const TICKER_ITEMS = [
  { tag: 'LIVE', variant: 'red', text: 'Race of the Day: unlimited attempts, best lap counts, resets at midnight Pacific' },
  { tag: 'TIP', text: 'Boost fills while you slipstream behind cars ahead' },
  { tag: 'TIP', text: 'Keyboard: Arrows or WASD steer, Up gas, Down brake, Shift or B boost' },
  { tag: 'AD', variant: 'ad', text: 'Your ad here', href: '/contact.html' },
  { tag: 'TIP', text: 'Pit when rain starts: dry tyres lose grip in the wet, wet tyres wear faster on a dry track' },
  { tag: 'TIP', text: 'Keys: C camera, P pit, T autopilot, M mute, Esc pause' },
  { tag: 'TIP', text: 'Gamepad: stick or D-pad steer, RT gas, LT brake, LB or stick click boost, X pit, Y camera' },
  { tag: 'AD', variant: 'ad', text: 'Your ad here', href: '/contact.html' },
  { tag: 'TIP', text: 'Touch: left joystick steers, BOOST bottom left, GAS and BRK bottom right' },
  { tag: 'TIP', text: 'LINE turns the racing line guide on or off' },
  { tag: 'TIP', text: 'Career races a season across every circuit' },
];

function renderTickerItem({ tag, variant, text, href }) {
  const itemClass = variant === 'ad' ? 'tk-item tk-ad' : 'tk-item';
  const tagClass = variant === 'red' ? 'tk-tag tk-tag-red' : variant === 'ad' ? 'tk-tag tk-tag-ad' : 'tk-tag';
  const inner = `<b class="${tagClass}">${esc(tag)}</b>${esc(text)}`;
  if (href) return `<a class="${itemClass}" href="${esc(href)}">${inner}</a>`;
  return `<span class="${itemClass}">${inner}</span>`;
}

export function buildTickerHtml(items = TICKER_ITEMS) {
  const run = items.map(renderTickerItem).join('');
  return `<div class="tk-clip"><div class="tk-track" style="animation-duration:${TICKER_DURATION_S}s"><div class="tk-run">${run}</div><div class="tk-run" aria-hidden="true">${run}</div></div></div>`;
}

export function mountHomeTicker(el, items = TICKER_ITEMS) {
  if (!el) return;
  el.innerHTML = buildTickerHtml(items);
}
