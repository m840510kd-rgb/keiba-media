const HOST = 'keiba-hakusho.com';

/** www付き・http のURLなら、転送先の正規URL(https・wwwなし)を返す。それ以外(正規URL、ローカル、プレビュー)は null */
export function canonicalUrl(url: URL): string | null {
  const isWww = url.hostname === `www.${HOST}`;
  if (!isWww && !(url.hostname === HOST && url.protocol === 'http:')) return null;
  return `https://${HOST}${url.pathname}${url.search}`;
}
