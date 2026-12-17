const collator = new Intl.Collator('ja');

/** おすすめ順: rankPriority 昇順、未設定は後ろに名前順 */
export function rankSites<T extends { name: string; rankPriority: number | null }>(sites: T[]): T[] {
  return [...sites].sort((a, b) => {
    if (a.rankPriority !== null && b.rankPriority !== null) return a.rankPriority - b.rankPriority;
    if (a.rankPriority !== null) return -1;
    if (b.rankPriority !== null) return 1;
    return collator.compare(a.name, b.name);
  });
}
