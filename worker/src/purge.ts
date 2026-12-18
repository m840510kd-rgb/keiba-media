import type { Env } from './env';

/** プライバシーポリシーの保存期間(13か月)。これより古いクリック・表示の記録は削除する */
export const RETENTION_DAYS = 396;

export async function purgeOld(env: Env, now = Date.now()): Promise<{ clicks: number; impressions: number }> {
  const cutoff = now - RETENTION_DAYS * 864e5;
  const c = await env.DB.prepare('delete from clicks where ts < ?').bind(cutoff).run();
  const i = await env.DB.prepare('delete from impressions where ts < ?').bind(cutoff).run();
  return { clicks: c.meta.changes ?? 0, impressions: i.meta.changes ?? 0 };
}
