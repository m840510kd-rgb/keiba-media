import type { Env } from './env';
import { isBot as isBotUa } from './util';

const ok = (v: unknown, max: number): v is string => typeof v === 'string' && v.length > 0 && v.length <= max;

/** 広告枠の表示記録。sendBeacon から text/plain の JSON で届く */
export async function imp(req: Request, env: Env): Promise<Response> {
  let b: Record<string, unknown>;
  try { b = JSON.parse(await req.text()); } catch { return new Response(null, { status: 400 }); }
  if (!b || !ok(b.page, 200) || !ok(b.slot, 50) || !ok(b.pv_id, 64) || (b.slug !== undefined && !ok(b.slug, 64))) {
    return new Response(null, { status: 400 });
  }
  if (!isBotUa(req.headers.get('user-agent') ?? '')) {
    await env.DB.prepare('INSERT OR IGNORE INTO impressions (ts, page, slot, slug, pv_id) VALUES (?, ?, ?, ?, ?)')
      .bind(Date.now(), b.page, b.slot, (b.slug as string | undefined) ?? null, b.pv_id).run();
  }
  return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
}
