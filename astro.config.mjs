// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { remarkBlogExtensions } from './src/lib/markdown.ts';
import config from './site.config.json' with { type: 'json' };

export default defineConfig({
  site: config.url,
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkRehype: { footnoteLabel: '脚注', footnoteBackLabel: '返回正文' },
      remarkPlugins: [
        'remark-math-extended',
        'remark-directive',
        remarkBlogExtensions,
        'remark-reading-time',
        () => (_, file) => {
          if (file.data.astro?.frontmatter) file.data.astro.frontmatter.readingTime = file.data.readingTime;
        },
      ],
      rehypePlugins: ['rehype-katex'],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
