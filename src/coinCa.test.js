import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import { fetchCoinCa, renderCoinCa, copyText, shortCa, mountCoinCa } from './coinCa.js';
import { siteHtml } from './admin/view.js';

const CA = '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU';
const api = (r) => ({ siteSettings: async () => (r instanceof Error ? Promise.reject(r) : r) });
const parts = () => {
  const classes = new Set();
  return {
    el: { hidden: false, classList: { toggle: (c, on) => (on ? classes.add(c) : classes.delete(c)) }, classes, dataset: {} },
    addr: { textContent: 'coming soon', setAttribute() {}, removeAttribute() {} },
    short: { textContent: '', removeAttribute(k) { if (k === 'title') delete this.title; } },
    copy: { hidden: true, textContent: 'Copy', addEventListener(ev, fn) { this._listeners[ev] = fn; }, _listeners: {} },
  };
};
const sql = fs.readFileSync(new URL('../supabase/migrations/20261209000100_drive_site_settings.sql', import.meta.url), 'utf8');

describe('community coin line', () => {
  it('shows "coming soon" with no copy button for null, empty, bad and failed replies', async () => {
    for (const r of [
      { ok: true, data: { coin_ca: null } }, { ok: true, data: { coin_ca: '  ' } }, { ok: true, data: {} },
      { ok: true, data: { coin_ca: '<img src=x onerror=alert(1)>' } },
      { ok: false, offline: true, error: 'offline' }, new Error('boom'),
    ]) {
      const ca = await fetchCoinCa(api(r));
      expect(ca).toBeNull();
      const p = parts();
      renderCoinCa(p, ca);
      expect(p.el.hidden).toBe(false);
      expect(p.addr.textContent).toBe('coming soon');
      expect(p.copy.hidden).toBe(true);
    }
  });
  it('shows the address, as text, when one is set', async () => {
    const ca = await fetchCoinCa(api({ ok: true, data: { coin_ca: ` ${CA} ` } }));
    expect(ca).toBe(CA);
    const p = parts();
    renderCoinCa(p, ca);
    expect(p.el.hidden).toBe(false);
    expect(p.addr.textContent).toBe(CA);
    expect(p.copy.hidden).toBe(false);
  });
  it('shortens the address to first 4 and last 4 for phones and keeps the full one for copying', () => {
    expect(shortCa(CA)).toBe('7xKX…gAsU');
    const p = parts();
    renderCoinCa(p, CA);
    expect(p.short.textContent).toBe('7xKX…gAsU');
    expect(p.short.title).toBe(CA);
    expect(p.el.dataset.ca).toBe(CA);
    renderCoinCa(p, null);
    expect(p.short.title).toBeUndefined();
  });
  it('copies with the clipboard, else reports failure', async () => {
    const writeText = vi.fn(async () => {});
    expect(await copyText(CA, { clipboard: { writeText } }, {})).toBe(true);
    expect(writeText).toHaveBeenCalledWith(CA);
    expect(await copyText(CA, {}, {})).toBe(false);
  });
  it('mountCoinCa copies full dataset.ca and toggles Copy -> Copied / Copy failed', async () => {
    vi.useFakeTimers();
    const origNav = globalThis.navigator;
    try {
      const writeText = vi.fn(async () => {});
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      const p = parts();
      await mountCoinCa(p, api({ ok: true, data: { coin_ca: CA } }));
      expect(p.el.dataset.ca).toBe(CA);
      await p.copy._listeners.click();
      expect(writeText).toHaveBeenCalledWith(CA);
      expect(p.copy.textContent).toBe('Copied');
      vi.advanceTimersByTime(1500);
      expect(p.copy.textContent).toBe('Copy');

      vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn(async () => { throw new Error('denied'); }) } });
      await p.copy._listeners.click();
      expect(p.copy.textContent).toBe('Copy failed');
      vi.advanceTimersByTime(1500);
      expect(p.copy.textContent).toBe('Copy');
    } finally {
      vi.stubGlobal('navigator', origNav);
      vi.useRealTimers();
    }
  });
  it('home markup places #coinCa once inside .home-foot with "coming soon" and setup view hides it', () => {
    const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    expect((html.match(/id="coinCa"/g) || []).length).toBe(1);
    const homeFootMatch = html.match(/<footer class="home-foot"[\s\S]*?<\/footer>/);
    expect(homeFootMatch).not.toBeNull();
    const homeFoot = homeFootMatch[0];
    expect(homeFoot).toMatch(/id="coinCa"/);
    expect(homeFoot).toMatch(/id="coinCaAddr">coming soon</);
    expect(homeFoot).toMatch(/id="coinCaShort"/);
    expect(homeFoot).toMatch(/id="coinCaCopy"/);
    const setupFootMatch = html.match(/<footer class="foot"[\s\S]*?<\/footer>/);
    expect(setupFootMatch).not.toBeNull();
    expect(setupFootMatch[0]).not.toContain('id="coinCa"');
    expect(fs.readFileSync(new URL('./front.css', import.meta.url), 'utf8')).toMatch(/#menu\[data-view="setup"\] \.home-foot/);
  });
  it('admin view escapes the address', () => {
    expect(siteHtml('"><script>x</script>')).not.toContain('<script>');
    expect(siteHtml(null)).toContain('not set');
  });
});

describe('site settings migration', () => {
  it('creates a locked-down table', () => {
    expect(sql).toMatch(/create table if not exists drive\.site_settings/);
    expect(sql).toMatch(/alter table drive\.site_settings enable row level security/);
    expect(sql).toMatch(/revoke all on table drive\.site_settings from public, anon, authenticated/);
    expect(sql).not.toMatch(/create policy/);
  });
  it('admin function requires admin, validates and logs', () => {
    const fn = sql.slice(sql.indexOf('function public.drive_admin_set_site_setting'));
    expect(fn).toMatch(/perform public\.drive_require_admin\(\);/);
    expect(fn).toMatch(/\{32,44\}/);
    expect(fn).toMatch(/drive\.admin_log/);
    expect(sql).toMatch(/grant execute on function public\.drive_admin_set_site_setting\(text, text\) to authenticated, service_role;/);
    expect(sql).toMatch(/grant execute on function public\.drive_site_settings\(\) to anon, authenticated, service_role;/);
    expect(sql).not.toMatch(/drive_admin_set_site_setting\(text, text\) to[^;]*anon/);
    expect(sql).not.toMatch(/pokejam/);
  });
});
