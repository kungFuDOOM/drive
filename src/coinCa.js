// The home screen's community coin line. Hidden until the owner sets a contract address in admin.html.
// Never throws and never blocks the menu: any failure leaves the line hidden. The address is untrusted text.
import { createDailyApi } from './daily/api.js';

const BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

/** -> the address, or null when none is set, the reply is odd, or the request failed. Never throws. */
export async function fetchCoinCa(api = createDailyApi()) {
  try {
    const r = await api.siteSettings();
    const v = r.ok && typeof r.data?.coin_ca === 'string' ? r.data.coin_ca.trim() : '';
    return BASE58.test(v) ? v : null;
  } catch { return null; }
}

/** Show or hide the line (hidden attribute, so no empty space is left). */
export function renderCoinCa({ el, addr }, ca) {
  if (!el) return;
  if (!ca) { el.hidden = true; if (addr) addr.textContent = ''; return; }
  addr.textContent = ca;
  el.hidden = false;
}

export async function copyText(text, nav = globalThis.navigator, doc = globalThis.document) {
  try { if (nav?.clipboard?.writeText) { await nav.clipboard.writeText(text); return true; } } catch { /* fall through */ }
  try {
    const t = doc.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    doc.body.appendChild(t); t.select();
    const ok = doc.execCommand('copy');
    t.remove();
    return !!ok;
  } catch { return false; }
}

export function mountCoinCa(parts, api) {
  const { el, addr, copy } = parts;
  if (!el) return Promise.resolve();
  let timer;
  copy?.addEventListener('click', async () => {
    const ok = await copyText(addr.textContent);
    copy.textContent = ok ? 'COPIED' : 'COPY FAILED';
    clearTimeout(timer);
    timer = setTimeout(() => { copy.textContent = 'COPY'; }, 1500);
  });
  return fetchCoinCa(api).then((ca) => renderCoinCa(parts, ca));
}
