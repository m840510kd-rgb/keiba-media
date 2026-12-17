// 台帳(affiliateUrl が入っているサイトだけ)から、Worker の転送先一覧を生成する
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
const dir = new URL('../src/content/sites/', import.meta.url);
const out = {};
for (const f of readdirSync(dir).filter((f) => f.endsWith('.yaml')).sort()) {
  const d = parse(readFileSync(new URL(f, dir), 'utf-8'));
  if (d.affiliateUrl) out[d.slug] = d.affiliateUrl;
}
const ts = `// site/ の台帳から scripts/gen-worker-sites.mjs が生成する。手で編集しない\nexport const SITES: Record<string, string> = ${JSON.stringify(out, null, 2)};\n`;
writeFileSync(new URL('../../worker/src/sites.generated.ts', import.meta.url), ts);
console.log(`${Object.keys(out).length} sites with affiliateUrl`);
