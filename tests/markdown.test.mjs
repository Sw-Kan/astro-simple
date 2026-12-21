import assert from 'node:assert/strict';
import { test } from 'node:test';
import config from '../astro.config.mjs';
import { searchText } from '../src/lib/plaintext.ts';

const renderer = await config.markdown.processor.createRenderer({});

test('行内和独立公式由 KaTeX 渲染，搜索只收录一次公式源码', async () => {
  for (const input of ['$x^2$', '\\(x^2\\)', '$$x^2$$', '$$\nx^2\n$$', '\\[x^2\\]', '```math\nx^2\n```']) {
    const { code } = await renderer.render(input);
    assert.match(code, /class="katex"/);
    assert.equal(code.includes('katex-display'), input !== '$x^2$' && input !== '\\(x^2\\)', input);
    assert.equal(searchText(code), 'x^2');
  }
});

test('自定义容器支持默认标题、带格式的标题和 Markdown 正文', async () => {
  const { code } = await renderer.render(':::tip\n**提示内容**\n:::\n\n:::danger[当心 *落石*]\n- 绕行\n:::');
  assert.match(code, /markdown-alert-tip" role="note"/);
  assert.match(code, /class="markdown-alert-title">提示<\/p>/);
  assert.match(code, /<strong>提示内容<\/strong>/);
  assert.match(code, /markdown-alert-danger/);
  assert.match(code, /class="markdown-alert-title">当心 <em>落石<\/em><\/p>/);
  assert.match(code, /<li>绕行<\/li>/);
});

test('GitHub 五种提示框保留引用内的正文，支持标记后空一行', async () => {
  for (const kind of ['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION']) {
    const { code } = await renderer.render(`> [!${kind}]\n> **正文**\n>\n> 第二段`);
    assert.ok(code.includes('markdown-alert-' + kind.toLowerCase()));
    assert.doesNotMatch(code, /\[!/);
    assert.match(code, /<strong>正文<\/strong>/);
    assert.match(code, /<p>第二段<\/p>/);
  }
  const { code } = await renderer.render('> [!NOTE]\n>\n> 正文');
  assert.match(code, /<p>正文<\/p>/);
  assert.doesNotMatch(code, /<p><\/p>/);
});

test('普通引用、冒号、未定义容器和代码示例保持原样', async () => {
  const { code } = await renderer.render(
    '> 12:30 出发\n\n:::other\n内容\n:::\n\n`$x$`\n\n```md\n:::tip\n> [!TIP]\n$x$\n:::\n```',
  );
  assert.match(code, /<blockquote>/);
  assert.match(code, /12:30 出发/);
  assert.match(code, /:::other/);
  assert.match(code, /<code>\$x\$<\/code>/);
  assert.doesNotMatch(code, /markdown-alert|katex/);
});
