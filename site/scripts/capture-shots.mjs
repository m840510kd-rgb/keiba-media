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

const TEXT_MODE = process.env.TEXT_MODE === '1';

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
      // 重いサイトは load が終わらないことがあるので、HTML が届いた時点から待つ
      const res = await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      if (!res || res.status() >= 400) throw new Error(`HTTP ${res?.status()}`);
      await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(5000); // アニメーションや確認画面が落ち着くのを待つ
      const title = await page.title();
      if (/forbidden|access denied|just a moment|attention required/i.test(title)) throw new Error(`blocked: ${title}`);
      if (TEXT_MODE) {
        // 紹介文の下書き用に、公式サイトの見えている文章を書き出す(画像は保存しない)
        const text = await page.evaluate(() => document.body.innerText.replace(/\s*\n\s*/g, '\n').slice(0, 6000));
        const alts = await page.evaluate(() => [...document.querySelectorAll('img[alt]')].map((i) => i.alt.trim()).filter(Boolean).slice(0, 60).join(' / '));
        console.log(`===== ${t.slug} ${t.url}\n${text}\n[img alt] ${alts}`);
      } else {
        const buf = await page.screenshot({ type: 'jpeg', quality: 72 });
        writeFileSync(join(OUT, `${t.slug}.jpg`), buf);
      }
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
