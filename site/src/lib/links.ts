export type CtaSlot = 'top' | 'mid' | 'bottom';

/** 予想サイトへのリンクは必ずこれを通す。page=掲載ページ、slot=枠の位置 */
export function goUrl(slug: string, page: string, slot: string): string {
  const q = new URLSearchParams({ p: page, s: slot });
  return `/go/${slug}/?${q.toString()}`;
}

/** 入稿前(affiliateUrl未設定)はボタンを出さない */
export function ctaSlots(site: { affiliateUrl: string | null }): CtaSlot[] {
  return site.affiliateUrl ? ['top', 'mid', 'bottom'] : [];
}
