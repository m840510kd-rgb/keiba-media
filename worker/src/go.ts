import type { Env } from './env';
import { isBot, hashIp, clip } from './util';

export async function go(req: Request, env: Env, slug: string, sites: Record<string, string>): Promise<Response> {
  const url = new URL(req.url);
  const target = Object.hasOwn(sites, slug) ? sites[slug] : undefined;
  const headers = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };
  if (!target) return new Response(null, { status: 302, headers: { ...headers, location: new URL('/sites/', url).href } });

  const clickId = crypto.randomUUID();
  const ua = req.headers.get('user-agent') ?? '';
  const ip = req.headers.get('cf-connecting-ip') ?? '';
  const now = new Date();
  await env.DB.prepare(
    'INSERT INTO clicks (click_id, ts, slug, page, slot, src, reward_uid, is_bot, ua, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
  ).bind(
    clickId, now.getTime(), slug,
    clip(url.searchParams.get('p')), clip(url.searchParams.get('s'), 50),
    clip(url.searchParams.get('src'), 20) ?? 'seo', clip(url.searchParams.get('rid'), 100),
    isBot(ua) ? 1 : 0, clip(ua, 300), ip ? await hashIp(ip, env.IP_SALT, now) : null,
  ).run();

  return new Response(null, { status: 302, headers: { ...headers, location: target.replaceAll('{click_id}', clickId) } });
}
