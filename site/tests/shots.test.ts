import { describe, it, expect } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { shotFor } from '../src/lib/shots';
// @ts-expect-error mjs script
import { listTargets } from '../scripts/capture-shots.mjs';

describe('shotFor', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pub-'));
  mkdirSync(join(dir, 'shots'));
  writeFileSync(join(dir, 'shots', 'uma-mill.jpg'), '');
  it('returns url when image exists', () => expect(shotFor('uma-mill', dir)).toBe('/shots/uma-mill.jpg'));
  it('returns null when missing', () => expect(shotFor('nope', dir)).toBeNull());
});
describe('listTargets', () => {
  it('reads official urls for every site', () => {
    const t = listTargets();
    expect(t.length).toBeGreaterThan(30);
    expect(t.find((x: { slug: string }) => x.slug === 'uma-mill')?.url).toBe('https://uma-mill.jp/');
  });
  it('filters by slug', () => expect(listTargets(['uma-mill'])).toHaveLength(1));
});
