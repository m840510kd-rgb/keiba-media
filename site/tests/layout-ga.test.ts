import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
describe('GA4', () => {
  it('top page includes the GA4 tag', () => {
    const h = readFileSync('dist/index.html', 'utf8');
    expect(h).toContain('googletagmanager.com/gtag/js?id=G-R7XM1JYNR2');
    expect(h).toContain("gtag('config', 'G-R7XM1JYNR2')");
  });
});
