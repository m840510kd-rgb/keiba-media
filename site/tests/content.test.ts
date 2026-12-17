import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { siteSchema } from '../src/schema';

const DIR = join(__dirname, '..', 'src', 'content', 'sites');
const files = readdirSync(DIR).filter((f) => f.endsWith('.yaml'));

describe('site ledger', () => {
  it('has all client sites', () => {
    expect(files.length).toBeGreaterThanOrEqual(35);
  });
  it.each(files)('%s passes schema', (f) => {
    const data = parse(readFileSync(join(DIR, f), 'utf-8'));
    const r = siteSchema.safeParse(data);
    if (!r.success) throw new Error(JSON.stringify(r.error.issues));
    expect(f).toBe(`${data.slug}.yaml`);
  });
  it('slugs are unique', () => {
    const slugs = files.map((f) => parse(readFileSync(join(DIR, f), 'utf-8')).slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it('rejects bad slug and bad score', () => {
    const base = { slug: 'ok', name: 'x', officialUrl: 'https://x.jp/', affiliateUrl: null, category: null, score: null, rankPriority: null, priceNote: '', features: [], trackRecord: [], faq: [], updatedAt: '2026-12-17' };
    expect(siteSchema.safeParse({ ...base, slug: 'Uma_Mill' }).success).toBe(false);
    expect(siteSchema.safeParse({ ...base, score: 3.3 }).success).toBe(false);
    expect(siteSchema.safeParse({ ...base, score: 4.5 }).success).toBe(true);
  });
});
