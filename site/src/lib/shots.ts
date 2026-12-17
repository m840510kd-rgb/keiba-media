import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** public/shots/<slug>.jpg があればその URL、なければ null */
export function shotFor(slug: string, publicDir = join(process.cwd(), 'public')): string | null {
  return existsSync(join(publicDir, 'shots', `${slug}.jpg`)) ? `/shots/${slug}.jpg` : null;
}
