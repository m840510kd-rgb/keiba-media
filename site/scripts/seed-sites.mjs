// 初期台帳の生成(1回だけ使う)。名前と公式URLはユーザー提供リスト(2026-12-17)
import { writeFileSync, existsSync } from 'node:fs';
import { stringify } from 'yaml';
const list = [
  ['uma-mill','ウマミル','https://uma-mill.jp/'],
  ['premium-h','プレミアム','https://premium-h.jp/'],
  ['hit-t-mark','ヒットザマーク','https://hit-t-mark.jp/'],
  ['k-million','ミリオン','https://k-million.jp/'],
  ['tornado-horse','トルネード','https://tornado-horse.com/'],
  ['umaado','うまあど','https://www.umaado.com/'],
  ['race-omakase','OMAKASE','https://www.race-omakase.com/'],
  ['salacole','サラコレ','https://www.salacole.com/'],
  ['miraito','うまとみらいと','https://miraito.collabo-n.com/'],
  ['tatsuming','阿部辰巳<至極の競馬予想>','https://www.tatsuming.com/'],
  ['gk-fan','逆境のファンファーレ','https://gk-fan.com/'],
  ['manbakenmasters','万馬券マスターズ','https://manbakenmasters.jp/'],
  ['green-bet-surprise','みどりの的中らんど','https://green-bet-surprise.jp/'],
  ['ultra-surprise','勝馬サプライズ‐ULTRA‐','https://www.ultra-surprise.com/'],
  ['re-keiba','Re:KEIBA','https://www.re-keiba.com/'],
  ['kachiuma-teiri','カチウマの定理','https://www.kachiuma-teiri.com/'],
  ['horse-generation','うまジェネ','https://horse-generation.com/'],
  ['new-umakuru','ウマくる','https://new-umakuru.com/'],
  ['kachi-uma','カチウマドットコム','https://kachi-uma.com/'],
  ['sugoikeiba-dx','超すごい競馬','https://sugoikeiba-dx.com/'],
  ['keibajima','競馬島','https://www.keibajima.jp/'],
  ['saki-gake','サキガケ','https://www.saki-gake.jp/'],
  ['umanama','馬生','https://umanama.com/'],
  ['ichigeki-manbaou','一撃万馬王','https://ichigeki-manbaou.jp/'],
  ['uma-de-joyful','ウマフル','https://www.uma-de-joyful.com/'],
  ['harem-keiba','Bestハーレム競馬','https://harem-keiba008.com/'],
  ['keiba-no1','競馬ナンバー１','https://keiba-no1-003.com/'],
  ['keiba-revengers','競馬リベンジャーズ','https://keiba-revengers004.com/'],
  ['keibasiki','暁-あかつき-','https://keibasiki.jp/'],
  ['d-ivine','ディバイン','https://d-ivine.com/'],
  ['keibaroman','R32(アールサンニー)','https://keibaroman.jp/'],
  ['keiba-owner','シンクロ','https://keiba-owner.jp/'],
  ['keibaprogram-v','レープロ','https://keibaprogram-v.jp/'],
  ['tr-vision','ターフビジョン','https://a.tr-vision.net/'],
  ['hri-centurion','センチュリオン','https://hri-centurion.com/'],
  ['allwin7','オールウィン','https://allwin7.com/'],
];
for (const [slug, name, officialUrl] of list) {
  const p = `src/content/sites/${slug}.yaml`;
  if (existsSync(p)) continue;
  writeFileSync(p, stringify({ slug, name, officialUrl, affiliateUrl: null, category: null, score: null, rankPriority: null, priceNote: '', features: [], trackRecord: [], faq: [], updatedAt: '2026-12-17' }));
}
console.log(list.length);
