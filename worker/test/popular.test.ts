import { describe, it, expect } from 'vitest';
import { handle } from '../src/index';
import { makeDb } from './sqlite-d1';

describe('/api/popular', () => {
  it('counts non-bot clicks within 30 days, most first', async () => {
    const e = { DB: makeDb(), SITES_JSON: '{}', IP_SALT: 's' } as any;
    const now = Date.now(), day = 864e5;
    const ins = e.DB.raw.prepare('insert into clicks (click_id, ts, slug, src, is_bot) values (?, ?, ?, ?, ?)');
    let i = 0;
    const add = (slug: string, ago: number, bot = 0) => ins.run(String(i++), now - ago, slug, 'seo', bot);
    add('a', day); add('a', 2 * day); add('b', day); add('b', 2 * day); add('b', 3 * day);
    add('a', day, 1); add('a', day, 1); add('a', day, 1); // bots
    add('c', 31 * day); // too old
    const res = await handle(new Request('https://example.com/api/popular'), e);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ periodDays: 30, items: [{ slug: 'b', clicks: 3 }, { slug: 'a', clicks: 2 }] });
  });
});
