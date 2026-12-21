// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import config from './site.config.json' with { type: 'json' };

export default defineConfig({
  site: config.url,
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [
        'remark-reading-time',
        () => (_, file) => {
          if (file.data.astro?.frontmatter) file.data.astro.frontmatter.readingTime = file.data.readingTime;
        },
      ],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
