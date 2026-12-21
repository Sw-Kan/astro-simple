import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { aboutSchema, postSchema } from './lib/schema';

export const collections = {
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: ({ image }) =>
      postSchema.safeExtend({
        cover: image().optional(),
        banner: image().optional(),
      }),
  }),
  about: defineCollection({
    loader: glob({ base: './src/content/about', pattern: '*.md' }),
    schema: ({ image }) => aboutSchema.extend({ banner: image() }),
  }),
};
