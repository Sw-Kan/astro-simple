import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getReadingTime,
  InvalidPostError,
  pageNumbers,
  pagePath,
  postPages,
  publishedPosts,
} from '../src/lib/posts.ts';
import { uptimeDays } from '../src/lib/uptime.ts';

const post = (id, date = '2026-12-21') => ({ id, collection: 'blog', data: { date }, body: '正文' });

test('发布列表跳过草稿，校验正文，按日期倒序和 ID 升序排列', () => {
  const draft = { ...post('draft'), body: '', data: { draft: true } };
  const posts = publishedPosts([post('old', '2026-11-01'), post('b'), draft, post('a')]);
  assert.deepEqual(
    posts.map((p) => p.id),
    ['a', 'b', 'old'],
  );
  assert.throws(() => publishedPosts([{ ...post('empty'), body: '  ' }]), InvalidPostError);
});

test('时间线与首页显示最新发布的五篇文章，草稿和更新日期不影响顺序', () => {
  const entries = [1, 6, 3, 5, 4, 2].map((n) => post(String(n), `2026-12-0${n}`));
  entries[0].data.updated = '2026-12-20';
  const draft = post('draft');
  draft.data.draft = true;
  const [{ posts, total }] = postPages(publishedPosts([...entries, draft]));
  assert.equal(total, 6);
  assert.deepEqual(
    posts.map((p) => p.id),
    ['6', '5', '4', '3', '2'],
  );
});

test('读取阅读统计，缺失时报告对应文章', () => {
  const entry = post('hello');
  const readingTime = { words: 88, minutes: 0.44 };
  assert.throws(() => getReadingTime(entry), /hello 缺少阅读统计/);
  entry.rendered = { metadata: { frontmatter: { readingTime } } };
  assert.deepEqual(getReadingTime(entry), readingTime);
});

test('空列表保留首页，分页不重复文章，第一页省略路径', () => {
  assert.deepEqual(postPages([]), [{ posts: [], page: 1, last: 1, total: 0 }]);
  const posts = Array.from({ length: 6 }, (_, i) => post(String(i)));
  const pages = postPages(posts);
  assert.deepEqual(
    pages.map(({ page }) => pagePath(page)),
    [undefined, 'page/2'],
  );
  assert.deepEqual(pages[0], { posts: posts.slice(0, 5), page: 1, last: 2, total: 6 });
  assert.deepEqual(pages[1], { posts: posts.slice(5), page: 2, last: 2, total: 6 });
  assert.equal(postPages(posts.slice(0, 5)).length, 1);
});

test('分页显示当前页、首尾页和间隔', () => {
  assert.deepEqual(pageNumbers(1, 1), [1]);
  assert.deepEqual(pageNumbers(3, 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(pageNumbers(1, 7), [1, 2, 3, 4, '…', 7]);
  assert.deepEqual(pageNumbers(4, 7), [1, '…', 3, 4, 5, '…', 7]);
  assert.deepEqual(pageNumbers(7, 7), [1, '…', 4, 5, 6, 7]);
});

test('按本地日历计天，建站日为第一天，跨夏令时也按自然日递增', () => {
  const since = '2026-03-08';
  assert.equal(uptimeDays(since, new Date(2026, 2, 7, 23, 59)), 0);
  assert.equal(uptimeDays(since, new Date(2026, 2, 8)), 1);
  assert.equal(uptimeDays(since, new Date(2026, 2, 9)), 2);
});
