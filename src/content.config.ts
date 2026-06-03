import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const baseFields = {
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default('VoltNest Editorial Team'),
  image: z.string().optional(),
  draft: z.boolean().default(false),
  // i18n: 'en' (default) or 'es'. ES articles live under each collection's es/ folder.
  lang: z.enum(['en', 'es']).default('en'),
  // SEO
  keyword: z.string().optional(),
  secondaryKeywords: z.array(z.string()).default([]),
  intent: z.enum(['informational', 'commercial', 'transactional', 'navigational']).default('informational'),
  cluster: z.string().optional(),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({ ...baseFields, tags: z.array(z.string()).default([]) }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    ...baseFields,
    productName: z.string(),
    brand: z.string(),
    rating: z.number().min(0).max(5),
    price: z.number().optional(),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    affiliateUrl: z.string().optional(),
    verdict: z.string().optional(),
  }),
});

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/comparisons' }),
  schema: z.object({ ...baseFields, products: z.array(z.string()).default([]) }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({ ...baseFields }),
});

export const collections = { blog, reviews, comparisons, guides };
