import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from './helpers';
import { upcomingOrder } from '../src/lib/races';
import { findBannedPhrases } from '../src/lib/lint-copy';

const dir = join(__dirname, '..', 'src', 'content', 'races');

describe('race guides content', () => {
  it('has the flat G1 (24) and G2/G3 races', () => {
    expect(readdirSync(dir).filter((f) => f.endsWith('.yaml')).length).toBeGreaterThanOrEqual(130);
  });
  it('contains no banned phrases', () => {
    for (const f of readdirSync(dir)) expect(findBannedPhrases(readFileSync(join(dir, f), 'utf-8')), f).toEqual([]);
  });
});

describe('upcomingOrder', () => {
  const r = (slug: string, month: number, typicalDay: number, next: string | null = null) => ({ slug, month, typicalDay, next: next ? { date: next } : null });
  it('skips races already run this year and wraps to next year', () => {
    const got = upcomingOrder([r('feb', 2, 20), r('hjf', 12, 12), r('arima', 12, 27), r('asahi', 12, 19), r('jc', 11, 28)], '2026-12-18').map((x) => x.slug);
    expect(got).toEqual(['asahi', 'arima', 'feb', 'jc', 'hjf']);
  });
  it('uses a known upcoming date before the typical day', () => {
    const got = upcomingOrder([r('arima', 12, 27, '2026-12-20'), r('asahi', 12, 19)], '2026-12-18').map((x) => x.slug);
    expect(got).toEqual(['asahi', 'arima']);
  });
});

describe('/races/arima-kinen/', () => {
  const h = html('races/arima-kinen/index.html');
  it('has h1, breadcrumb and FAQ JSON-LD', () => {
    expect(h).toMatch(/<h1[^>]*>有馬記念を初心者向けに解説<\/h1>/);
    expect(h).toContain('"@type":"BreadcrumbList"');
    expect(h).toContain('"@type":"FAQPage"');
  });
  it('explains bet types and shows the ranking disclosure', () => {
    expect(h).toContain('複勝');
    expect(h).toContain('掲載順は、広告主との提携条件などを考慮して当サイトが決定しています');
  });
  it('never shows our own picks', () => {
    expect(h).not.toMatch(/本命|◎|注目馬/);
  });
});

describe('/races/ and top', () => {
  it('lists every race', () => {
    expect((html('races/index.html').match(/data-race=/g) ?? []).length).toBeGreaterThanOrEqual(130);
  });
  it('top shows upcoming races and nav has the guide tab', () => {
    const h = html('index.html');
    expect(h).toContain('data-top-races');
    expect(h).toContain('href="/races/"');
  });
});

describe('past winners', () => {
  it('shows JRA-sourced past winners on the race page', () => {
    const h = html('races/japan-cup/index.html');
    expect(h).toContain('data-results');
    expect(h).toContain('https://www.jra.go.jp/datafile/seiseki/g1/jc/index.html');
  });
});

describe('G2/G3 page', () => {
  it('renders a trial race with its target G1', () => {
    const h = html('races/tulip-sho/index.html');
    expect(h).toContain('桜花賞のトライアルレース');
    expect(h).toContain('G2');
  });
});
