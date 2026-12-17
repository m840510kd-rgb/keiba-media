// ビルド前に Worker の /api/popular を読み、src/data/popular.json を更新する。
// 取れなければ前回のデータでビルドを続ける。POPULAR_API_URL 未設定なら本番の URL を使う
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export async function fetchPopular(url, prev, fetchFn = fetch, today = new Date().toISOString().slice(0, 10)) {
  try {
    const res = await fetchFn(url);
    if (!res.ok) return prev;
    const d = await res.json();
    if (!Array.isArray(d.items)) return prev;
    return { periodDays: d.periodDays, updatedAt: today, items: d.items };
  } catch {
    return prev;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = new URL('../src/data/popular.json', import.meta.url);
  const url = process.env.POPULAR_API_URL || 'https://keiba-hakusho.com/api/popular';
  {
    const prev = JSON.parse(readFileSync(file, 'utf-8'));
    writeFileSync(file, JSON.stringify(await fetchPopular(url, prev), null, 2) + '\n');
  }
}
