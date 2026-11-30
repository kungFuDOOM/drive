import { describe, it, expect } from 'vitest';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

describe('legal pages', () => {
  it('are linked from the Profile screen, visible to guests', () => {
    const profile = read('index.html').split('<div id="profile" ')[1].split('<!-- owner-only replay')[0];
    const [line] = profile.match(/<p [^>]*profile-legal[^>]*>.*<\/p>/);
    expect(line).not.toContain('hidden');
    for (const href of ['/terms.html', '/privacy.html']) expect(line).toContain(`href="${href}"`);
  });
  it('are public files that link to each other, the game and the issues page', () => {
    for (const [file, other] of [['terms', 'privacy'], ['privacy', 'terms']]) {
      const html = read(`public/${file}.html`);
      for (const href of ['/', `/${other}.html`, 'https://github.com/kungFuDOOM/drive/issues']) expect(html).toContain(`href="${href}"`);
      expect(html.match(/https:\/\/github\.com\/[^"]*/g)).toEqual(['https://github.com/kungFuDOOM/drive/issues']);
    }
  });
});
