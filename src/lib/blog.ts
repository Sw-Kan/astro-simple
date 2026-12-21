import { getCollection } from 'astro:content';
import { publishedPosts, type Post } from './posts';
import config from '../../site.config.json';
import { siteSchema } from './schema';

export const site = siteSchema.parse(config);
export type { Post };

export async function getPosts() {
  return publishedPosts(await getCollection('blog'));
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const categoryUrl = (name: string) => `/categories/${encodeURIComponent(name)}/`;
export const tagUrl = (name: string) => `/tags/${encodeURIComponent(name)}/`;
export const PAGE_SIZE = 5;
