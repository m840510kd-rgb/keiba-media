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
  /** 1.0–5.0、0.5刻み。未評価は null(ページに表示しない) */
  score: z.number().min(1).max(5).multipleOf(0.5).nullable(),
  /** おすすめ順。小さいほど上位。運営がCVR×単価をもとに設定 */
  rankPriority: z.number().int().positive().nullable(),
  priceNote: z.string(),
  features: z.array(z.string()),
  /** クライアント提供データ */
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
