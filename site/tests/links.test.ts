import { describe, it, expect } from 'vitest';
import { goUrl, ctaSlots } from '../src/lib/links';

describe('goUrl', () => {
  it('builds tracked link', () => {
    expect(goUrl('uma-mill', 'sites/uma-mill', 'top')).toBe('/go/uma-mill/?p=sites%2Fuma-mill&s=top');
  });
});
describe('ctaSlots', () => {
  it('no CTA without affiliateUrl', () => {
    expect(ctaSlots({ affiliateUrl: null })).toEqual([]);
  });
  it('three CTAs with affiliateUrl', () => {
    expect(ctaSlots({ affiliateUrl: 'https://a.example/?sid={click_id}' })).toEqual(['top', 'mid', 'bottom']);
  });
});
