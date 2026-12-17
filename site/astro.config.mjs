import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { DOMAIN } from './src/config.ts';

export default defineConfig({
  site: `https://${DOMAIN}`,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/lp/') })],
});
