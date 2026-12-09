import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { TICKER_ITEMS, buildTickerHtml, mountHomeTicker } from './homeTicker.js';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('./front.css', import.meta.url), 'utf8');

describe('homeTicker', () => {
  it('builds two identical .tk-run blocks with aria-hidden on the second', () => {
    const out = buildTickerHtml();
    const runs = [...out.matchAll(/<div class="tk-run"( aria-hidden="true")?>([\s\S]*?)<\/div>/g)];
    expect(runs).toHaveLength(2);
    expect(runs[0][1]).toBeUndefined();
    expect(runs[1][1]).toBe(' aria-hidden="true"');
    expect(runs[0][2]).toBe(runs[1][2]);
  });

  it('uses a red pixel LIVE tag for Race of the Day and includes AD slots', () => {
    const out = buildTickerHtml();
    expect(out).toContain('<b class="tk-tag tk-tag-red">LIVE</b>Race of the Day:');
    expect(out).not.toContain('>DAILY<');
    const ads = out.match(/<a class="tk-item tk-ad" href="\/contact\.html"><b class="tk-tag tk-tag-ad">AD<\/b>Your ad here<\/a>/g) || [];
    // Two ad slots per run x two runs = 4 total
    expect(ads.length).toBeGreaterThanOrEqual(2);
  });

  it('contains no external links and no em or en dashes', () => {
    const out = buildTickerHtml();
    expect(out).not.toMatch(/https?:\/\//i);
    const anchors = [...out.matchAll(/<a\b[^>]*>/gi)];
    expect(anchors.length).toBeGreaterThan(0);
    for (const [tag] of anchors) {
      expect(tag).toContain('href="/contact.html"');
    }
    const hrefs = [...out.matchAll(/href="([^"]*)"/gi)].map((m) => m[1]);
    expect(hrefs.length).toBe(anchors.length);
    for (const href of hrefs) {
      expect(href).toBe('/contact.html');
    }
    expect(out).not.toMatch(/[—–]/);
    for (const item of TICKER_ITEMS) {
      expect(item.tag).not.toMatch(/[—–]/);
      expect(item.text).not.toMatch(/[—–]/);
    }
  });

  it('mountHomeTicker writes HTML into the target element and ignores null', () => {
    expect(() => mountHomeTicker(null)).not.toThrow();
    const el = { innerHTML: '' };
    mountHomeTicker(el);
    expect(el.innerHTML).toBe(buildTickerHtml());
  });
});

describe('home footer and ticker markup', () => {
  const menuMatch = html.match(/<div id="menu"[\s\S]*?<div id="broadcastIntro"/);
  const menuHtml = menuMatch ? menuMatch[0] : '';

  it('renders site links in .home-foot without Pokemon disclaimer and keeps setup .foot and #homeGfxBtn', () => {
    const homeFootMatch = menuHtml.match(/<footer class="home-foot"[\s\S]*?<\/footer>/);
    expect(homeFootMatch).not.toBeNull();
    const homeFoot = homeFootMatch[0];
    expect(homeFoot).toContain('href="/privacy.html"');
    expect(homeFoot).toContain('href="/terms.html"');
    expect(homeFoot).toContain('href="/contact.html"');
    expect(homeFoot).toMatch(/href="https:\/\/github\.com\/kungFuDOOM\/drive"[^>]*target="_blank"[^>]*rel="noopener"/);
    expect(homeFoot).not.toMatch(/pok[eé]mon/i);
    expect(homeFoot).not.toMatch(/[—–]/);

    expect(menuHtml).toMatch(/<footer class="foot">[\s\S]*?id="start-btn"/);
    expect(menuHtml).toContain('id="homeGfxBtn"');
    expect(menuHtml.indexOf('id="homeGfxBtn"')).toBeLessThan(menuHtml.indexOf('<footer class="home-foot"'));
  });

  it('places #homeTicker inside #menu after .shell', () => {
    expect(menuHtml).toMatch(/<div class="home-ticker" id="homeTicker" role="marquee"/);
    const voiceCreditIdx = menuHtml.indexOf('id="voiceCredit"');
    const tickerIdx = menuHtml.indexOf('id="homeTicker"');
    expect(voiceCreditIdx).toBeGreaterThan(-1);
    expect(tickerIdx).toBeGreaterThan(voiceCreditIdx);
  });
});

describe('home footer and ticker CSS', () => {
  it('hides .home-ticker outside home view and reserves safe bottom space on home view', () => {
    expect(css).toMatch(/#menu:not\(\[data-view="home"\]\) \.home-ticker\s*\{\s*display:\s*none;\s*\}/);
    expect(css).toMatch(/#menu\[data-view="home"\]\.front\.screen\s*\{[\s\S]*?--ticker-h:\s*36px;[\s\S]*?padding-bottom:\s*calc\(var\(--ticker-h\) \+ env\(safe-area-inset-bottom, 0px\) \+ 8px\);/);
  });

  it('animates with transform and degrades cleanly under prefers-reduced-motion', () => {
    expect(css).toMatch(/@keyframes tk-scroll\s*\{[\s\S]*?transform:\s*translate3d\(0,\s*0,\s*0\)[\s\S]*?transform:\s*translate3d\(-50%,\s*0,\s*0\)/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?\.home-ticker \.tk-track\s*\{\s*animation:\s*none;\s*\}[\s\S]*?\.home-ticker \.tk-run\[aria-hidden="true"\]\s*\{\s*display:\s*none;\s*\}[\s\S]*?overflow-x:\s*auto;/);
  });

  it('keeps graphics menu styles intact', () => {
    expect(css).toContain('#menu #homeGfxBtn');
    expect(css).toContain('#gfxModal.pop');
  });
});
