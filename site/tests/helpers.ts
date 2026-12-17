import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
export const DIST = join(__dirname, '..', 'dist');
export function html(path: string): string {
  const p = join(DIST, path);
  if (!existsSync(p)) throw new Error(`missing ${p} — run npm run build first`);
  return readFileSync(p, 'utf-8');
}
export function allHtml(dir = DIST): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? allHtml(p) : p.endsWith('.html') ? [p] : [];
  });
}
