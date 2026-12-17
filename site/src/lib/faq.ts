import type { SiteData } from '../schema';

/** 個別のFAQがなくても出せる、当サイトの運用についての共通FAQ */
export function faqFor(site: Pick<SiteData, 'name' | 'faq'>) {
  return [
    ...site.faq,
    { q: `${site.name}の口コミは誰でも投稿できますか？`, a: '会員登録なしで投稿できます。メールアドレスの入力が必要で、運営が内容を確認したうえで掲載します。メールアドレスは公開しません。' },
    { q: '評価点やランキングの順位はどう決めていますか？', a: '評価基準のページで公開しています。掲載順には広告主との提携条件などを考慮しています。' },
  ];
}
