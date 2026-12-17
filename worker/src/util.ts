const BOT_RE = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|headless|lighthouse/i;
export const isBot = (ua: string) => BOT_RE.test(ua);

/** 生のIPは保存しない。日替わりのソルト付きSHA-256 */
export async function hashIp(ip: string, salt: string, now: Date): Promise<string> {
  const day = now.toISOString().slice(0, 10);
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${day}:${ip}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const clip = (s: string | null, n = 200) => (s === null ? null : s.slice(0, n));
