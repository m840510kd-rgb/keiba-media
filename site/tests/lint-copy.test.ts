import { describe, it, expect } from 'vitest';
import { findBannedPhrases } from '../src/lib/lint-copy';

describe('findBannedPhrases', () => {
  it('detects banned phrase', () => {
    expect(findBannedPhrases('必ず当たる予想')).toEqual(['必ず当たる']);
  });
  it('returns empty for clean text', () => {
    expect(findBannedPhrases('的中率の検証')).toEqual([]);
  });
  it('detects multiple', () => {
    expect(findBannedPhrases('絶対に確実に儲かる')).toEqual(['絶対', '確実に儲かる']);
  });
});
