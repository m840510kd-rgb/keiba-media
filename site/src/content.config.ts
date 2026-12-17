import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { siteSchema } from './schema';

const sites = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/sites' }),
  schema: siteSchema,
});
export const collections = { sites };
