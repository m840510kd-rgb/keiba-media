import { describe, it, expect } from 'vitest';
import { handle } from '../src/index';
import { makeDb } from './sqlite-d1';

const env = () => ({
  DB: makeDb(), IP_SALT: 'salt',
  SITES_JSON: JSON.stringify({ 'uma-mill': 'https://aff.example/c?sid={click_id}' }),
  ASSETS: { fetch: async () => new Response('page', { status: 200 }) },
});
const get = (url: string, init?: RequestInit) => handle(new Request(url, init), env() as any);
const APEX = 'https://keiba-hakusho.com';

describe('正規URLへの転送', () => {
  it.each([
    ['https://www.keiba-hakusho.com/races/hanshin-cup/', `${APEX}/races/hanshin-cup/`],
    ['http://keiba-hakusho.com/sites/tatsuming/', `${APEX}/sites/tatsuming/`],
    ['http://www.keiba-hakusho.com/', `${APEX}/`],
    ['https://www.keiba-hakusho.com/lp/?src=reward&rid=a%2Fb+1', `${APEX}/lp/?src=reward&rid=a%2Fb+1`],
    ['https://www.keiba-hakusho.com//evil.example/', `${APEX}//evil.example/`],
  ])('%s → 301', async (from, to) => {
    const res = await get(from);
    expect(res.status).toBe(301);
    expect(res.headers.get('location')).toBe(to);
  });
  it('正規URLとローカル・プレビューは転送せずページを返す', async () => {
    for (const u of [`${APEX}/lp/?src=reward&rid=1`, 'http://localhost:8787/', 'https://keiba-media.example.workers.dev/']) {
      const res = await get(u);
      expect(res.status).toBe(200);
      expect(await res.text()).toBe('page');
    }
  });
  it('/go/ は www・http でも転送を挟まずクリックを1件だけ記録し、src と rid を残す', async () => {
    for (const origin of ['https://www.keiba-hakusho.com', 'http://keiba-hakusho.com']) {
      const e = env();
      const res = await handle(new Request(`${origin}/go/uma-mill/?p=lp&s=top&src=reward&rid=u1`), e as any);
      expect(res.status).toBe(302);
      expect(res.headers.get('location')).toMatch(/^https:\/\/aff\.example\//);
      const rows = (e.DB as any).raw.prepare('select * from clicks').all();
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({ page: 'lp', slot: 'top', src: 'reward', reward_uid: 'u1' });
    }
  });
  it('/api/ は www でも転送しない', async () => {
    expect((await get('https://www.keiba-hakusho.com/api/popular')).status).toBe(200);
    const body = JSON.stringify({ page: '/', slot: 'top', pv_id: 'x' });
    expect((await get('https://www.keiba-hakusho.com/api/imp', { method: 'POST', body })).status).toBe(204);
    expect((await get('https://www.keiba-hakusho.com/api/none')).status).toBe(404);
  });
});
