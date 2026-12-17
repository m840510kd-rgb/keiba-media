import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, allHtml } from './helpers';
import { findBannedPhrases } from '../src/lib/lint-copy';

const pages = allHtml();
const sitemap = readdirSync(DIST).filter((f) => f.startsWith('sitemap-') && f !== 'sitemap-index.xml').map((f) => readFileSync(join(DIST, f), 'utf-8')).join('');

describe('SEO', () => {
  it('sitemap has every site page', () => {
    for (const f of readdirSync(join(__dirname, '..', 'src/content/sites'))) {
      expect(sitemap).toContain(`/sites/${f.replace('.yaml', '')}/`);
    }
  });
  it('robots.txt blocks /go/ and /api/ and points to sitemap', () => {
    const r = readFileSync(join(DIST, 'robots.txt'), 'utf-8');
    expect(r).toContain('Disallow: /go/');
    expect(r).toContain('Disallow: /api/');
    expect(r).toMatch(/Sitemap: https:\/\/.+\/sitemap-index\.xml/);
  });
  it('titles are unique and og:title present', () => {
    const titles = pages.map((p) => readFileSync(p, 'utf-8').match(/<title>(.*?)<\/title>/)?.[1]);
    expect(titles.every(Boolean)).toBe(true);
    expect(new Set(titles).size).toBe(titles.length);
    for (const p of pages) expect(readFileSync(p, 'utf-8')).toContain('property="og:title"');
  });
  it('no banned phrases anywhere', () => {
    for (const p of pages) {
      const text = readFileSync(p, 'utf-8').replace(/<[^>]+>/g, ' ');
      expect(findBannedPhrases(text), p).toEqual([]);
    }
  });
  it('fixed pages exist', () => {
    for (const p of ['company', 'ad-policy', 'criteria', 'privacy', 'contact']) {
      expect(pages.some((x) => x.endsWith(`about/${p}/index.html`)), p).toBe(true);
    }
  });
});
