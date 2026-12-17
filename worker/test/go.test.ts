import { describe, it, expect } from 'vitest';
import { handle } from '../src/index';
import { makeDb } from './sqlite-d1';

const SITES = { 'uma-mill': 'https://aff.example/c?sid={click_id}' };
const env = () => ({ DB: makeDb(), SITES_JSON: JSON.stringify(SITES), IP_SALT: 'salt' });
const req = (path: string, init: { ua?: string; ip?: string } = {}) =>
  new Request(`https://example.com${path}`, { headers: { 'user-agent': init.ua ?? 'Mozilla/5.0', 'cf-connecting-ip': init.ip ?? '203.0.113.9' } });
const rows = (e: ReturnType<typeof env>) => (e.DB as any).raw.prepare('select * from clicks').all();

describe('/go/<slug>/', () => {
  it('redirects to affiliate URL with click id and logs one row', async () => {
    const e = env();
    const res = await handle(req('/go/uma-mill/?p=sites%2Fuma-mill&s=top'), e as any);
    expect(res.status).toBe(302);
    const loc = res.headers.get('location')!;
    const m = loc.match(/^https:\/\/aff\.example\/c\?sid=([0-9a-f-]{36})$/);
    expect(m).not.toBeNull();
    const r = rows(e);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ click_id: m![1], slug: 'uma-mill', page: 'sites/uma-mill', slot: 'top', src: 'seo', is_bot: 0 });
  });
  it('unknown slug → /sites/, no row', async () => {
    const e = env();
    const res = await handle(req('/go/nope/'), e as any);
    expect(res.status).toBe(302);
    expect(res.headers.get('location')).toBe('https://example.com/sites/');
    expect(rows(e)).toHaveLength(0);
  });
  it('ignores ?url= (no open redirect)', async () => {
    const res = await handle(req('/go/uma-mill/?url=https://evil.example'), env() as any);
    expect(res.headers.get('location')).toMatch(/^https:\/\/aff\.example\//);
  });
  it('marks bots', async () => {
    const e = env();
    await handle(req('/go/uma-mill/', { ua: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), e as any);
    expect(rows(e)[0].is_bot).toBe(1);
  });
  it('stores hashed IP, never raw', async () => {
    const e = env();
    await handle(req('/go/uma-mill/', { ip: '198.51.100.7' }), e as any);
    const r = rows(e)[0];
    expect(r.ip_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(r)).not.toContain('198.51.100.7');
  });
  it('src and reward uid are recorded', async () => {
    const e = env();
    await handle(req('/go/uma-mill/?src=reward&rid=abc123'), e as any);
    expect(rows(e)[0]).toMatchObject({ src: 'reward', reward_uid: 'abc123' });
  });
  it('no-store and noindex headers', async () => {
    const res = await handle(req('/go/uma-mill/'), env() as any);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(res.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });
});
