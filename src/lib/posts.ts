import type { CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';

export type Post = CollectionEntry<'blog'>;

export class InvalidPostError extends Error {
  override name = 'InvalidPostError';
}

export function publishedPosts(entries: Post[]) {
  const posts = entries.filter((post) => !post.data.draft);
  for (const post of posts) {
    if (!post.body?.trim()) throw new InvalidPostError(`${post.id} 缺少正文`);
  }
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

const stats = z.object({ readingTime: z.object({ words: z.number(), minutes: z.number() }) });

export function getReadingTime(post: Post) {
  const result = stats.safeParse(post.rendered?.metadata?.frontmatter);
  if (!result.success) throw new InvalidPostError(`${post.id} 缺少阅读统计，请检查 remark-reading-time 配置`);
  return result.data.readingTime;
}

const PAGE_SIZE = 5;

export function postPages(posts: Post[]) {
  const last = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  return Array.from({ length: last }, (_, i) => ({
    posts: posts.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE),
    page: i + 1,
    last,
    total: posts.length,
  }));
}

export const pagePath = (page: number) => (page === 1 ? undefined : `page/${page}`);

export function pageNumbers(page: number, last: number) {
  if (last <= 5) return Array.from({ length: last }, (_, i) => i + 1);
  const start = Math.max(2, Math.min(page - 1, last - 3));
  const pages: (number | '…')[] = [1];
  if (start > 2) pages.push('…');
  pages.push(start, start + 1, start + 2);
  if (start + 2 < last - 1) pages.push('…');
  pages.push(last);
  return pages;
}
