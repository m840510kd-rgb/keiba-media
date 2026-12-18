import { z } from 'astro/zod';

/** YAMLの日付はDateとして読まれることがあるため、YYYY-MM-DD文字列にそろえる */
const ymd = z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v), z.string().regex(/^\d{4}-\d{2}-\d{2}$/));

export const siteSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  officialUrl: z.string().url(),
  /** 代理店から入稿されたアフィリエイトURL。{click_id} をクリックIDに置換する。未入稿は null */
  affiliateUrl: z.string().url().nullable(),
  category: z.enum(['jra', 'nar', 'line']).nullable(),
  /** 1.0–5.0、0.5刻み。null なら checks から自動計算 */
  score: z.number().min(1).max(5).multipleOf(0.5).nullable(),
  /** おすすめ順。小さいほど上位。運営がCVR×単価をもとに設定 */
  rankPriority: z.number().int().positive().nullable(),
  /** 公式サイトで確認した事実。評価点はここから自動計算する(lib/score.ts) */
  checks: z.object({
    freeTips: z.boolean(),
    records: z.boolean(),
    buyDetail: z.boolean(),
    priceShown: z.boolean(),
    tokushoho: z.boolean(),
    easySignup: z.boolean(),
  }).nullable().default(null),
  priceNote: z.string(),
  features: z.array(z.string()),
  /** 戦績の出どころ。client=クライアント提供、official=公式サイト掲載 */
  recordSource: z.enum(['client', 'official']).default('client'),
  trackRecord: z.array(z.object({
    date: ymd,
    race: z.string(),
    betType: z.string().optional(),
    hit: z.boolean(),
    payoutYen: z.number().int().nonnegative().optional(),
  })),
  faq: z.array(z.object({ q: z.string(), a: z.string() })),
  updatedAt: ymd,
});
export type SiteData = z.infer<typeof siteSchema>;

/** 重賞初心者ガイド。文章は常設、entries/results は scripts/update-races.mjs が JRA 公表の事実から更新する */
export const raceSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  /** 正式名称や別名(検索で使われる呼び方) */
  aliases: z.array(z.string()).default([]),
  grade: z.enum(['G1', 'G2', 'G3']),
  /** 例年の開催月(1-12) */
  month: z.number().int().min(1).max(12),
  /** 並び順用の例年のおおよその開催日(表示はしない) */
  typicalDay: z.number().int().min(1).max(31),
  /** 例年の開催時期の目安(例: 12月下旬の日曜日) */
  season: z.string(),
  racecourse: z.enum(['札幌', '函館', '福島', '新潟', '東京', '中山', '中京', '京都', '阪神', '小倉']),
  surface: z.enum(['芝', 'ダート']),
  distance: z.number().int().positive(),
  /** 回り(右/左)と内外回りなど */
  layout: z.string(),
  conditions: z.string(),
  lead: z.string(),
  courseNotes: z.array(z.string()).min(1),
  beginnerPoints: z.array(z.string()).min(1),
  faq: z.array(z.object({ q: z.string(), a: z.string() })),
  /** 次回の開催(JRA発表後に自動更新) */
  next: z.object({ date: ymd, entries: z.array(z.object({ no: z.number().int().optional(), horse: z.string(), jockey: z.string().optional() })).default([]), sourceUrl: z.string().url().optional() }).nullable().default(null),
  /** 過去の結果(JRA公表の着順) */
  /** JRAのURLで使われるレースのコード(/keiba/g1/<jraCode>/syutsuba.html, /datafile/seiseki/g1/<jraResultCode>/) */
  jraCode: z.string().regex(/^[a-z]+$/).optional(),
  jraResultCode: z.string().regex(/^[a-z]+$/).optional(),
  results: z.array(z.object({ year: z.number().int(), first: z.string(), second: z.string().optional(), third: z.string().optional(), sourceUrl: z.string().url().optional() })).default([]),
  updatedAt: ymd,
});
export type RaceData = z.infer<typeof raceSchema>;
