export interface Env {
  DB: D1Database;
  /** site/dist の静的ファイル */
  ASSETS: Fetcher;
  /** IPハッシュ用のソルト(wrangler secret) */
  IP_SALT: string;
  /** テスト用: 指定があれば台帳から生成した対応表より優先する */
  SITES_JSON?: string;
}
