import { getCollection, type CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';
import config from '../../site.config.json';
import { siteSchema } from './schema';

export const site = siteSchema.parse(config);
export type Post = CollectionEntry<'blog'>;

export class InvalidPostError extends Error {
  override name = 'InvalidPostError';
}

export async function getPosts() {
  const posts = await getCollection('blog', post => !post.data.draft);
  for (const post of posts) {
    if (!post.body?.trim()) throw new InvalidPostError(`${post.id} 缺少正文`);
  }
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

const stats = z.object({ readingTime: z.object({ words: z.number(), minutes: z.number() }) });

export function reading(post: Post) {
  const result = stats.safeParse(post.rendered?.metadata?.frontmatter);
  if (!result.success) throw new InvalidPostError(`${post.id} 缺少阅读统计，请检查 remark-reading-time 配置`);
  return result.data.readingTime;
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const categoryUrl = (name: string) => `/categories/${encodeURIComponent(name)}/`;
export const tagUrl = (name: string) => `/tags/${encodeURIComponent(name)}/`;
export const pageSize = 5;
