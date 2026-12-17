import { describe, it, expect } from 'vitest';
import { handle } from '../src/index';
import { makeDb } from './sqlite-d1';

const env = () => ({ DB: makeDb(), SITES_JSON: '{}', IP_SALT: 's' });
const post = (body: string) => new Request('https://example.com/api/imp', { method: 'POST', body, headers: { 'content-type': 'text/plain' } });
const count = (e: any) => e.DB.raw.prepare('select count(*) n from impressions').get().n;

describe('/api/imp', () => {
  it('stores a valid impression', async () => {
    const e = env();
    const res = await handle(post(JSON.stringify({ page: 'top', slot: 'rank-1', slug: 'uma-mill', pv_id: 'a1b2c3d4' })), e as any);
    expect(res.status).toBe(204);
    expect(count(e)).toBe(1);
  });
  it('dedupes same pv/page/slot', async () => {
    const e = env();
    const b = JSON.stringify({ page: 'top', slot: 'rank-1', slug: 'uma-mill', pv_id: 'a1b2c3d4' });
    await handle(post(b), e as any);
    await handle(post(b), e as any);
    expect(count(e)).toBe(1);
  });
  it('rejects bad JSON and missing fields', async () => {
    const e = env();
    expect((await handle(post('{'), e as any)).status).toBe(400);
    expect((await handle(post(JSON.stringify({ page: 'top' })), e as any)).status).toBe(400);
    expect(count(e)).toBe(0);
  });
});
