import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { Language } from '@/features/i18n/i18n.translations';

/**
 * Portfolio collection schema.
 * Each portfolio item is an MDX file with frontmatter.
 * Bilingual entries share the same `urlSlug` and differ by `lang`.
 * Note: `slug` is reserved by Astro's content layer — we use `urlSlug` instead.
 */
const portfolio = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/portfolio',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      industry: z.string(),
      summary: z.string(),
      tags: z.array(z.string()),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageIsPhoto: z.boolean().default(false),
      publishedAt: z.date().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(true),
      lang: z.enum([Language.EN, Language.ES]),
      urlSlug: z.string(),
      eighths: z.number().int().min(1).max(8),
      involvement: z.string(),
      siteUrl: z.url().optional(),
      codeUrl: z.url().optional(),
      ogTitle: z.string().optional(),
      ogDescription: z.string().optional(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum([Language.EN, Language.ES]),
    updatedAt: z.date(),
  }),
});

export const collections = {
  legal,
  portfolio,
};
