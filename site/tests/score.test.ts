import { describe, it, expect } from 'vitest';
import { scoreFromChecks, scoreOf, CRITERIA } from '../src/lib/score';

const all = { freeTips: true, records: true, priceShown: true, tokushoho: true, easySignup: true, buyDetail: true };
describe('score', () => {
  it('criteria add up to 5', () => expect(CRITERIA.reduce((n, c) => n + c.points, 0)).toBe(5));
  it('all checks = 5.0', () => expect(scoreFromChecks(all)).toBe(5));
  it('partial', () => expect(scoreFromChecks({ ...all, priceShown: false, easySignup: false })).toBe(3.5));
  it('never below 1.0', () => expect(scoreFromChecks({ freeTips: false, records: false, priceShown: false, tokushoho: false, easySignup: false, buyDetail: false })).toBe(1));
  it('null without checks', () => expect(scoreFromChecks(null)).toBeNull());
  it('manual score wins', () => expect(scoreOf({ score: 2, checks: all })).toBe(2));
});
