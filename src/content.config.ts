import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const resourceSchema = z.object({
  label: z.string(),
  url: z.string(),
  type: z.enum(['PDF', 'GitHub', 'Deck', 'Dataset', 'Link']).default('Link'),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    track: z.enum(['security', 'cloud', 'ai', 'economics']),
    date: z.string(),
    role: z.string(),
    tags: z.array(z.string()),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    draft: z.boolean().default(false),
    resources: z.array(resourceSchema).optional(),
  }),
});

const ctf = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ctf' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    event: z.string().optional(),
    category: z.string().optional(),
    date: z.string(),
    role: z.string().default('Solo / Team Solve'),
    tags: z.array(z.string()),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    draft: z.boolean().default(false),
    resources: z.array(resourceSchema).optional(),
  }),
});

export const collections = { projects, ctf };
