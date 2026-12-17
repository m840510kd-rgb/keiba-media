const collator = new Intl.Collator('ja');

/** 実測クリック数の多い順。クリック0のサイトは後ろに名前順 */
export function popularSites<T extends { slug: string; name: string }>(sites: T[], counts: { slug: string; clicks: number }[]): T[] {
  const c = new Map(counts.map((x) => [x.slug, x.clicks]));
  return [...sites].sort((a, b) => (c.get(b.slug) ?? 0) - (c.get(a.slug) ?? 0) || collator.compare(a.name, b.name));
}
