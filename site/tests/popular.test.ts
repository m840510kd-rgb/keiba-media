import { describe, it, expect } from 'vitest';
import { popularSites } from '../src/lib/popular';
import { fetchPopular } from '../scripts/fetch-popular.mjs';
import { html } from './helpers';

const s = (slug: string, name: string) => ({ slug, name });

describe('popularSites', () => {
  it('orders by clicks, zero-click sites last by name', () => {
    const r = popularSites([s('a', 'ウマミル'), s('b', 'サラコレ'), s('c', 'うまあど'), s('d', 'ミリオン')], [{ slug: 'd', clicks: 5 }, { slug: 'b', clicks: 9 }]);
    expect(r.map((x) => x.slug)).toEqual(['b', 'd', 'c', 'a']);
  });
});

describe('fetchPopular', () => {
  const prev = { periodDays: 30, updatedAt: '2026-12-01', items: [{ slug: 'a', clicks: 1 }] };
  it('keeps previous data when API fails', async () => {
    const r = await fetchPopular('https://x/api/popular', prev, async () => { throw new Error('down'); }, '2026-12-17');
    expect(r).toEqual(prev);
  });
  it('uses API data and stamps date', async () => {
    const r = await fetchPopular('https://x/api/popular', prev, async () => ({ ok: true, json: async () => ({ periodDays: 30, items: [{ slug: 'b', clicks: 3 }] }) }), '2026-12-17');
    expect(r).toEqual({ periodDays: 30, updatedAt: '2026-12-17', items: [{ slug: 'b', clicks: 3 }] });
  });
});

describe('/ranking/popular/', () => {
  it('states basis and period', () => {
    const h = html('ranking/popular/index.html');
    expect(h).toContain('人気ランキング');
    expect(h).toContain('当サイト内のクリック数(直近30日)');
  });
  it('top shows popular TOP5', () => {
    expect((html('index.html').match(/data-top-popular/g) ?? []).length).toBe(5);
  });
});
