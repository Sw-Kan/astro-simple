import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { searchText } from '../src/lib/plaintext.ts';
import { search } from '../src/lib/search.ts';

test('搜索区分正文与标题，支持中文、大小写、字面符号和排序', () => {
  const posts = [
    { title: '新文章', body: '用 Astro 部署' },
    { title: 'Astro 笔记', body: '[CSS]' },
  ];
  assert.deepEqual(
    search(posts, ' astro ').map((m) => m.index),
    [1, 0],
  );
  assert.deepEqual(
    search(posts, 'Astro', true).map((m) => m.inTitle),
    [false, true],
  );
  assert.equal(search(posts, '部署')[0].index, 0);
  assert.equal(search(posts, '[')[0].index, 1);
  assert.deepEqual(search(posts, '  '), []);
  assert.deepEqual(search(posts, '未知'), []);
});

test('摘要从关键词所在段落开始', () => {
  const posts = [{ title: '笔记', body: '上文\n\n在 Astro 中写作。\n\n下文' }];
  assert.equal(search(posts, 'Astro')[0].snippet, '在 Astro 中写作。');
});

test('从渲染结果提取可见文本，去掉 Markdown 标记、图片和链接地址', async () => {
  const renderer = await createMarkdownProcessor();
  const { code } = await renderer.render(
    [
      '## 标题',
      '',
      '> **正文**[链接](https://example.com/path)',
      '',
      '![图片](https://example.com/photo.jpg)',
      '<!-- 注释 -->',
      '',
      '```text',
      'A < B',
      '```',
    ].join('\n'),
  );
  const body = searchText(code);
  assert.deepEqual(body.split(/\n+/), ['标题', '正文链接', 'A < B']);
  assert.deepEqual(search([{ title: '笔记', body }], 'text'), []);
});
