import type { SiteData } from '../schema';

type Checks = NonNullable<SiteData['checks']>;

/** 評価点の採点項目。合計 5 点。評価基準ページと個別ページの内訳はこれを表示する */
export const CRITERIA: { key: keyof Checks; label: string; points: number }[] = [
  { key: 'freeTips', label: '無料予想を提供している', points: 1 },
  { key: 'records', label: '的中実績を公開している', points: 1 },
  { key: 'buyDetail', label: '実績に買い目の点数や金額まで載せている', points: 1 },
  { key: 'priceShown', label: '有料プランの料金を公式サイトに明示している', points: 1 },
  { key: 'tokushoho', label: '特定商取引法に基づく表記がある', points: 0.5 },
  { key: 'easySignup', label: 'LINEで登録できる', points: 0.5 },
];

/** 確認できた項目の合計点(最低 1.0、0.5 刻み) */
export function scoreFromChecks(checks: Checks | null): number | null {
  if (!checks) return null;
  const sum = CRITERIA.reduce((n, c) => n + (checks[c.key] ? c.points : 0), 0);
  return Math.max(1, Math.round(sum * 2) / 2);
}

export function scoreOf(site: Pick<SiteData, 'score' | 'checks'>): number | null {
  return site.score ?? scoreFromChecks(site.checks);
}
