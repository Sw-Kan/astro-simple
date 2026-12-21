import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { aboutSchema, noteSchema, postSchema } from './lib/schema';

export const collections = {
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: ({ image }) =>
      postSchema.safeExtend({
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
    schema: ({ image }) => aboutSchema.extend({ banner: image() }),
  }),
};
