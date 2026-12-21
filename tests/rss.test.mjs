import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rssDescription } from '../src/lib/rss.ts';

test('RSS 摘要中的特殊字符只做一次 XML 转义', () => {
  const summary = 'A & B < C > "D"';
  const escaped = 'A &amp; B &lt; C &gt; &quot;D&quot;';
  assert.equal(rssDescription(summary), escaped);
  assert.equal(rssDescription('x<y & z'), 'x&lt;y &amp; z');
  assert.equal(
    rssDescription(summary, 'https://example.com/cover.jpg'),
    '&lt;img src=&quot;https://example.com/cover.jpg&quot; alt=&quot;&quot; /&gt;' + escaped,
  );
});

test('RSS 阅读器解析 HTML 时摘要里的标签仍是文本', () => {
  assert.equal(rssDescription('<img src="test">'), '&amp;lt;img src=&quot;test&quot;&gt;');
});
