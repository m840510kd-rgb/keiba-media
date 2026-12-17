import { describe, it, expect } from 'vitest';
import { html } from './helpers';

describe('/sites/uma-mill/', () => {
  const h = html('sites/uma-mill/index.html');
  it('has h1', () => {
    expect(h).toMatch(/<h1[^>]*>ウマミルの口コミ・評判と無料予想の検証<\/h1>/);
  });
  it('has breadcrumb and FAQ JSON-LD, no Review', () => {
    expect(h).toContain('"@type":"BreadcrumbList"');
    expect(h).toContain('"@type":"FAQPage"');
    expect(h).not.toContain('"@type":"Review"');
  });
  it('hides CTA while affiliateUrl is not set', () => {
    expect(h).not.toContain('data-cta');
  });
  it('never links to the client directly', () => {
    expect(h).not.toContain('href="https://uma-mill.jp');
  });
});

describe('CtaButton usage', () => {
  it('never passes a "slot" prop (Astro treats it as a named slot and drops the button)', async () => {
    const { readFileSync, readdirSync, statSync } = await import('node:fs');
    const { join } = await import('node:path');
    const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
    for (const f of walk(join(__dirname, '..', 'src')).filter((f) => f.endsWith('.astro'))) {
      expect(readFileSync(f, 'utf-8'), f).not.toMatch(/<CtaButton[^>]*\sslot=/);
    }
  });
});
