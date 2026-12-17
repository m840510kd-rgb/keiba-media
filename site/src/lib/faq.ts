import type { SiteData } from '../schema';

/** 個別のFAQがなくても出せる、当サイトの運用についての共通FAQ */
export function faqFor(site: Pick<SiteData, 'name' | 'faq'>) {
  return [
    ...site.faq,
    { q: '評価点やランキングの順位はどう決めていますか？', a: '評価点は、公式サイトで確認できる6つの項目(無料予想・的中実績・買い目の詳しさ・料金の明示・特定商取引法の表記・LINE登録)で採点しています。掲載順には広告主との提携条件などを考慮しています。' },
  ];
}
