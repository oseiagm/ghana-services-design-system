import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const components = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/components' }),
  schema: z.object({
    title: z.string(),
    group: z.enum(['Page', 'Navigation', 'Forms', 'Content']),
    status: z.enum(['Draft', 'Ready to try', 'Stable']),
    summary: z.string(),
    use: z.array(z.string()),
    avoid: z.array(z.object({ when: z.string(), instead: z.string() })),
    demos: z.array(z.object({ id: z.string(), title: z.string(), note: z.string().optional() })).min(1),
    keyboard: z.array(z.object({ key: z.string(), action: z.string() })).default([]),
    tokens: z.array(z.string()).default([]),
    changes: z.array(z.object({ date: z.coerce.date(), text: z.string() })),
  }),
});

export const collections = { components };
