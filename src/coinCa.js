// The home screen's community coin line. Shows "coming soon" until the owner sets a contract address in admin.html.
// Never throws and never blocks the menu: any failure shows "coming soon". The address is untrusted text.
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

/** First 4 and last 4 characters, e.g. D9QY…pump. */
export const shortCa = (ca) => (ca && ca.length > 9 ? `${ca.slice(0, 4)}…${ca.slice(-4)}` : ca || '');

/** Always shown: the address with a COPY button, or "coming soon" with no button. The full address is kept on the strip (data-ca) so COPY is exact. */
export function renderCoinCa({ el, addr, short, copy }, ca) {
  if (!el) return;
  el.hidden = false;
  el.classList.toggle('is-set', !!ca);
  if (addr) {
    addr.textContent = ca || 'coming soon';
    if (ca) { addr.title = ca; addr.setAttribute('aria-label', `Contract address ${ca}`); } else { addr.removeAttribute('title'); addr.removeAttribute('aria-label'); }
  }
  if (short) {
    short.textContent = ca ? shortCa(ca) : '';
    if (ca) short.title = ca; else short.removeAttribute?.('title');
  }
  if (ca) el.dataset.ca = ca; else delete el.dataset.ca;
  if (copy) copy.hidden = !ca;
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
  const { el, copy } = parts;
  if (!el) return Promise.resolve();
  let timer;
  copy?.addEventListener('click', async () => {
    const ok = await copyText(el.dataset.ca || '');
    copy.textContent = ok ? 'Copied' : 'Copy failed';
    clearTimeout(timer);
    timer = setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
  });
  return fetchCoinCa(api).then((ca) => renderCoinCa(parts, ca));
}
