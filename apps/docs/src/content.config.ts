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
    /** What other design systems call it, so people can find it. */
    also: z.string().optional(),
    use: z.array(z.string()),
    avoid: z.array(z.object({ when: z.string(), instead: z.string() })),
    demos: z.array(z.object({ id: z.string(), title: z.string(), note: z.string().optional() })).min(1),
    keyboard: z.array(z.object({ key: z.string(), action: z.string() })).default([]),
    /** What the component does for accessibility, and what is left to the person using it. */
    access: z.object({ built: z.array(z.string()).min(1), you: z.array(z.string()).min(1) }),
    words: z.array(z.object({ good: z.string(), bad: z.string(), why: z.string() })).default([]),
    tokens: z.array(z.string()).default([]),
    changes: z.array(z.object({ date: z.coerce.date(), text: z.string() })),
  }),
});

export const collections = { components };
