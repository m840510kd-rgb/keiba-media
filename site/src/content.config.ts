import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { siteSchema, raceSchema } from './schema';

const sites = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/sites' }),
  schema: siteSchema,
});
const races = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/races' }),
  schema: raceSchema,
});
export const collections = { sites, races };
