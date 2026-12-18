import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The collection ID is <locale>/<topic>[/<article>]. Public URLs use the
// same locale prefix policy as the other pages, including the default locale.
const docs = defineCollection({
  loader: glob({ base: './src/content/docs', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    sidebar: z
      .object({
        order: z.number().optional(),
        label: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { docs };
