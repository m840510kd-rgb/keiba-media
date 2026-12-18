import { describe, it, expect } from 'vitest';
import { purgeOld, RETENTION_DAYS } from '../src/purge';
import { makeDb } from './sqlite-d1';

describe('purgeOld', () => {
  it('deletes clicks and impressions older than 13 months and keeps newer ones', async () => {
    const env = { DB: makeDb() } as any;
    const now = Date.now(), day = 864e5;
    const c = env.DB.raw.prepare('insert into clicks (click_id, ts, slug, src) values (?, ?, ?, ?)');
    c.run('old', now - (RETENTION_DAYS + 1) * day, 'a', 'seo');
    c.run('new', now - (RETENTION_DAYS - 1) * day, 'a', 'seo');
    const i = env.DB.raw.prepare('insert into impressions (ts, page, slot, pv_id) values (?, ?, ?, ?)');
    i.run(now - (RETENTION_DAYS + 1) * day, 'top', 'rank-1', 'p1');
    i.run(now - day, 'top', 'rank-1', 'p2');
    expect(await purgeOld(env, now)).toEqual({ clicks: 1, impressions: 1 });
    expect(env.DB.raw.prepare('select click_id from clicks').all()).toEqual([{ click_id: 'new' }]);
  });
  it('keeps 13 months (about 396 days)', () => {
    expect(RETENTION_DAYS).toBeGreaterThanOrEqual(395);
  });
});
