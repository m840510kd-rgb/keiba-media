import type { Env } from './env';
export const POPULAR_DAYS = 30;

/** 直近30日の人間によるクリック数(サイトのビルド時に読む) */
export async function popular(env: Env): Promise<Response> {
  const since = Date.now() - POPULAR_DAYS * 864e5;
  const { results } = await env.DB.prepare(
    'SELECT slug, COUNT(*) AS clicks FROM clicks WHERE is_bot = 0 AND ts >= ? GROUP BY slug ORDER BY clicks DESC, slug ASC',
  ).bind(since).all<{ slug: string; clicks: number }>();
  return Response.json({ periodDays: POPULAR_DAYS, items: results.map((r) => ({ slug: r.slug, clicks: Number(r.clicks) })) }, { headers: { 'cache-control': 'max-age=300' } });
}
