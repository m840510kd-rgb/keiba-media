import { describe, it, expect } from 'vitest';
import { html } from './helpers';

describe('/lp/', () => {
  const h = html('lp/index.html');
  it('is noindex and not in the sitemap', async () => {
    expect(h).toContain('<meta name="robots" content="noindex"');
    const { readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    expect(readFileSync(join(__dirname, '..', 'dist', 'sitemap-0.xml'), 'utf-8')).not.toContain('/lp/');
  });
  it('shows PR notice, ranking disclosure and the age notice', () => {
    expect(h).toContain('アフィリエイト広告を利用しています');
    expect(h).toContain('掲載順は、広告主との提携条件などを考慮して当サイトが決定しています');
    expect(h).toContain('20歳');
  });
  it('has the comparison table (5) and details (3)', () => {
    expect((h.match(/data-lp-cmp/g) ?? []).length).toBe(5);
    expect((h.match(/data-lp-detail/g) ?? []).length).toBe(3);
  });
  it('makes no claims we cannot back up', () => {
    expect(h).not.toMatch(/自腹|実際に購入して検証しました|回収率\d|口コミ抜粋/);
  });
  it('forwards src/rid to /go/ links', () => {
    expect(h).toContain("u.searchParams.set('src'");
  });
});
