import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const label = text
  .regex(/^[\p{L}\p{N}][\p{L}\p{N} ._+-]*$/u, '分类和标签必须能用作路径名')
  .refine((name) => !name.includes('..'), '分类和标签不能包含连续的点');
const link = z.httpUrl().or(z.literal(''));
const imageUrl = text.regex(/^\/(?!\/)[^\s\\]+$/, '图标必须使用站点根路径或 HTTP(S) URL').or(z.httpUrl());

export const siteSchema = z.object({
  url: z.httpUrl(),
  title: text,
  logo: imageUrl.default('/favicon.svg'),
  favicon: imageUrl.default('/favicon.svg'),
  author: text,
  bio: text,
  location: text,
  since: z.iso.date(),
  busuanzi: z.boolean(),
  links: z.object({
    qq: link,
    mail: z.url({ protocol: /^mailto$/ }).or(z.literal('')),
    bilibili: link,
    github: link,
  }),
});

export const aboutSchema = z.object({ bannerAlt: text });

export const postSchema = z
  .object({
    title: text,
    date: z.iso.date(),
    summary: text,
    updated: z.iso.date().optional(),
    category: label,
    tags: z
      .array(label)
      .min(1)
      .refine((tags) => new Set(tags).size === tags.length, '文章标签重复'),
    timeline: text.optional(),
    timelinePhoto: z.boolean().default(false),
    draft: z.boolean().default(false),
  })
  .refine((data) => !data.updated || data.updated >= data.date, {
    path: ['updated'],
    message: '更新日期不能早于发布日期',
  });
