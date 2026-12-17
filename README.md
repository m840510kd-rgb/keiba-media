# keiba-media

競馬予想サイトの口コミ・評判・無料予想の検証メディア。設計書: https://claude.ai/artifact/AScBF1fjHMmNRx6bPQed64

## 構成
- `site/` Astro による静的サイト(Cloudflare Pages で配信予定)
  - `src/content/sites/*.yaml` 予想サイト台帳(1社1ファイル)。`affiliateUrl` を入れると送客ボタンが出る。`rankPriority` でおすすめ順を指定
  - `npm run build` / `npm test`(テストはビルド後の dist を検査する)
- `worker/` Cloudflare Worker + D1(ルートの wrangler.toml で、site/dist の配信と /go/・/api/ を1つの Worker にまとめている)
  - `/go/<slug>/` 送客リンク(クリックIDを発行して記録し、affiliateUrl の `{click_id}` に入れて転送)
  - `/api/imp` 広告枠の表示記録、`/api/popular` 直近30日のクリック数
  - `npm test`(node:sqlite で D1 を代用)

## 台帳を更新したら
`node site/scripts/gen-worker-sites.mjs` で Worker の転送先一覧を作り直す。

## 公開前に必要なこと
- ドメイン keiba-hakusho.com をお名前.comで取得し、ネームサーバーをCloudflareへ変更(サイト名・ドメインは `site/src/config.ts` で一括変更できる)
- 個人情報の保存期間(`site/src/pages/about/privacy.astro` の TODO)、info@ドメインのメール受信設定
- Cloudflare アカウント、D1 の作成、`IP_SALT` の登録
