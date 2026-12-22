import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aboutSchema, postSchema, siteSchema } from '../src/lib/schema.ts';
import config from '../site.config.json' with { type: 'json' };

test('配置允许隐藏社交链接，拒绝脚本地址', () => {
  const withQQ = (qq) => ({ ...config, links: { ...config.links, qq } });
  siteSchema.parse(config);
  siteSchema.parse(withQQ(''));
  assert.equal(siteSchema.safeParse(withQQ('javascript:void(0)')).success, false);
});

test('站点 Logo 和标签页图标可独立配置，旧配置保留默认值', () => {
  const defaults = siteSchema.parse({ ...config, logo: undefined, favicon: undefined });
  assert.equal(defaults.logo, '/favicon.svg');
  assert.equal(defaults.favicon, '/favicon.svg');

  const logo = '/images/logo.svg';
  const favicon = 'https://example.com/favicon.ico';
  const custom = siteSchema.parse({ ...config, logo, favicon });
  assert.equal(custom.logo, logo);
  assert.equal(custom.favicon, favicon);
  for (const url of ['javascript:void(0)', '//example.com/logo.svg', '/\\example.com/logo.svg', '']) {
    assert.equal(siteSchema.safeParse({ ...config, logo: url }).success, false);
    assert.equal(siteSchema.safeParse({ ...config, favicon: url }).success, false);
  }
});

test('拒绝无效的日期、路径与重复标签', () => {
  const post = { title: '标题', date: '2026-12-21', category: '前端开发', summary: '摘要', tags: ['Astro'] };
  assert.equal(postSchema.parse(post).draft, false);
  for (const data of [
    { updated: '2025-11-01' },
    { date: '2026-02-30' },
    { category: '..' },
    { category: 'a..b' },
    { tags: ['a', 'a'] },
    { tags: ['a/b'] },
    { title: ' ' },
  ]) {
    assert.equal(postSchema.safeParse({ ...post, ...data }).success, false);
  }
});

test('关于页横幅说明不能留空', () => {
  assert.equal(aboutSchema.safeParse({ bannerAlt: '  ' }).success, false);
  assert.equal(aboutSchema.parse({ bannerAlt: ' 东湖 ' }).bannerAlt, '东湖');
});

test('摄影标记独立于分类和时间线文案', () => {
  const data = {
    title: '照片',
    date: '2026-12-01',
    category: '旅行',
    summary: '日落',
    tags: ['湖泊'],
    timeline: '路过东湖',
  };
  assert.equal(postSchema.parse(data).timelinePhoto, false);
  const photo = postSchema.parse({ ...data, timelinePhoto: true });
  assert.equal(photo.timelinePhoto, true);
  assert.equal(photo.timeline, data.timeline);
});
