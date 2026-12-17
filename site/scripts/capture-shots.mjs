// 各予想サイトの公式トップ(ファーストビュー)を撮影し public/shots/<slug>.jpg に保存する。
// GitHub Actions で週1回実行。撮れなかったサイトは前回の画像を残す。
// 使い方: node scripts/capture-shots.mjs [slug ...]
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITES = join(ROOT, 'src/content/sites');
const OUT = join(ROOT, 'public/shots');

export function listTargets(only = []) {
  return readdirSync(SITES)
    .filter((f) => f.endsWith('.yaml'))
    .map((f) => {
      const y = readFileSync(join(SITES, f), 'utf-8');
      return { slug: f.replace(/\.yaml$/, ''), url: y.match(/^officialUrl:\s*(\S+)/m)?.[1] };
    })
    .filter((t) => t.url && (only.length === 0 || only.includes(t.slug)));
}

async function main() {
  const { chromium } = await import('playwright');
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 0.5, // 640x360 で保存
    locale: 'ja-JP',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  });
  const ok = [], ng = [];
  for (const t of listTargets(process.argv.slice(2))) {
    const page = await ctx.newPage();
    try {
      await page.goto(t.url, { waitUntil: 'load', timeout: 45000 });
      await page.waitForTimeout(4000); // アニメーションや確認画面が落ち着くのを待つ
      const buf = await page.screenshot({ type: 'jpeg', quality: 72 });
      writeFileSync(join(OUT, `${t.slug}.jpg`), buf);
      ok.push(t.slug);
    } catch (e) {
      ng.push(`${t.slug}: ${String(e.message).split('\n')[0]}`);
    } finally {
      await page.close();
    }
  }
  await browser.close();
  console.log(`captured ${ok.length}: ${ok.join(', ')}`);
  if (ng.length) console.log(`failed ${ng.length}:\n${ng.join('\n')}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
