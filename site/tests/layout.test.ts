import { describe, it, expect } from 'vitest';
import { html } from './helpers';

describe('Base layout', () => {
  const h = html('index.html');
  it('shows PR disclosure', () => {
    expect(h).toContain('【PR】当サイトはアフィリエイト広告を利用しています');
  });
  it('shows age notice', () => {
    expect(h).toContain('20歳未満の方は馬券を購入できません');
  });
  it('has canonical', () => {
    expect(h).toMatch(/<link rel="canonical" href="https:\/\/keiba-hakusho\.com\/"/);
  });
});
