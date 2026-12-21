import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { noteSchema, postSchema } from './lib/schema';

export const collections = {
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: ({ image }) => postSchema.safeExtend({
      cover: image().optional(),
      banner: image().optional(),
    }),
  }),
  notes: defineCollection({
    loader: file('src/content/notes.json'),
    schema: noteSchema,
  }),
  about: defineCollection({
    loader: glob({ base: './src/content/about', pattern: '*.md' }),
    schema: ({ image }) => z.object({
      banner: image(),
      bannerAlt: z.string(),
    }),
  }),
};
