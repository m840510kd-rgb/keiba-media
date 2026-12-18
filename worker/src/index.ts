import type { Env } from './env';
import { go } from './go';
import { imp } from './imp';
import { popular } from './popular';
import { SITES } from './sites.generated';
import { purgeOld } from './purge';

export async function handle(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  const sites: Record<string, string> = env.SITES_JSON ? JSON.parse(env.SITES_JSON) : SITES;
  const m = url.pathname.match(/^\/go\/([a-z0-9-]+)\/?$/);
  if (m && req.method === 'GET') return go(req, env, m[1], sites);
  if (url.pathname === '/api/imp' && req.method === 'POST') return imp(req, env);
  if (url.pathname === '/api/popular' && req.method === 'GET') return popular(env);
  return new Response('Not Found', { status: 404 });
}

export default {
  fetch: handle,
  // 毎日 4:00 JST に保存期間(13か月)を過ぎた記録を削除する
  scheduled: (_event, env, ctx) => { ctx.waitUntil(purgeOld(env)); },
} satisfies ExportedHandler<Env>;
