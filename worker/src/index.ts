import type { Env } from './env';
import { go } from './go';
import { SITES } from './sites.generated';

export async function handle(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  const sites: Record<string, string> = env.SITES_JSON ? JSON.parse(env.SITES_JSON) : SITES;
  const m = url.pathname.match(/^\/go\/([a-z0-9-]+)\/?$/);
  if (m && req.method === 'GET') return go(req, env, m[1], sites);
  return new Response('Not Found', { status: 404 });
}

export default { fetch: handle } satisfies ExportedHandler<Env>;
