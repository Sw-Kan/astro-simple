import assert from 'node:assert/strict';
import { test } from 'node:test';
import { search } from '../src/lib/search.ts';

test('搜索区分正文与标题，支持中文、大小写、字面符号和排序', () => {
  const posts = [{ title:'新文章', body:'用 Astro 部署' }, { title:'Astro 笔记', body:'[CSS]' }];
  assert.deepEqual(search(posts,' astro ').map(m => m.index), [1,0]);
  assert.deepEqual(search(posts,'Astro',true).map(m => m.inTitle), [false,true]);
  assert.equal(search(posts,'部署')[0].index, 0);
  assert.equal(search(posts,'[')[0].index, 1);
  assert.deepEqual(search(posts,'  '), []);
  assert.deepEqual(search(posts,'未知'), []);
});

test('摘要从关键词所在段落开始', () => {
  const posts = [{ title: '笔记', body:'上文\n\n在 Astro 中写作。\n\n下文' }];
  assert.equal(search(posts, 'Astro')[0].snippet, '在 Astro 中写作。');
});
