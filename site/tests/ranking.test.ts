import { describe, it, expect } from 'vitest';
import { rankSites } from '../src/lib/ranking';
import { html } from './helpers';

const s = (name: string, rankPriority: number | null) => ({ name, rankPriority });

describe('rankSites', () => {
  it('orders by rankPriority, nulls last by name', () => {
    const r = rankSites([s('ウマミル', null), s('サラコレ', 2), s('うまあど', null), s('ミリオン', 1)]);
    expect(r.map((x) => x.name)).toEqual(['ミリオン', 'サラコレ', 'うまあど', 'ウマミル']);
  });
  it('all null → name order', () => {
    const r = rankSites([s('トルネード', null), s('OMAKASE', null), s('カチウマドットコム', null)]);
    expect(r.map((x) => x.name)).toEqual(['OMAKASE', 'カチウマドットコム', 'トルネード']);
  });
});

describe('pages', () => {
  it('/ranking/ shows disclosure and all sites', () => {
    const h = html('ranking/index.html');
    expect(h).toContain('掲載順は、広告主との提携条件などを考慮して当サイトが決定しています');
    expect(h).toContain('おすすめ競馬予想サイト');
    expect(h).not.toMatch(/当たる順|的中率順/);
    expect((h.match(/data-rank-item/g) ?? []).length).toBeGreaterThanOrEqual(36);
  });
  it('top shows 5 recommended', () => {
    const h = html('index.html');
    expect((h.match(/data-top-reco/g) ?? []).length).toBe(5);
  });
  it('/sites/ lists all', () => {
    const h = html('sites/index.html');
    expect(h).toContain('/sites/uma-mill/');
    expect(h).toContain('/sites/allwin7/');
  });
});
