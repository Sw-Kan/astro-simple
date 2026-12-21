import assert from 'node:assert/strict';
import { test } from 'node:test';
import { postSchema, siteSchema } from '../src/lib/schema.ts';
import config from '../site.config.json' with { type: 'json' };

test('配置允许隐藏社交链接，拒绝脚本地址', () => {
  const withQQ = qq => ({ ...config, links: { ...config.links, qq } });
  siteSchema.parse(config);
  siteSchema.parse(withQQ(''));
  assert.equal(siteSchema.safeParse(withQQ('javascript:void(0)')).success, false);
});

test('拒绝无效的日期、路径与重复标签', () => {
  const post = { title: '标题', date: '2026-12-21', category: '前端开发', summary: '摘要', tags: ['Astro'] };
  assert.equal(postSchema.parse(post).draft, false);
  for (const data of [{ updated: '2025-11-01' }, { date: '2026-02-30' }, { category: '..' },
    { tags: ['a', 'a'] }, { tags: ['a/b'] }, { title: ' ' }]) {
    assert.equal(postSchema.safeParse({ ...post, ...data }).success, false);
  }
});
