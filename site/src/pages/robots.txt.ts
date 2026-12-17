import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nDisallow: /go/\nDisallow: /api/\nDisallow: /lp/\n\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`, { headers: { 'content-type': 'text/plain' } });
