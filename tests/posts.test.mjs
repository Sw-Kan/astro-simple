import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getReadingTime,
  InvalidPostError,
  newestFirst,
  pageNumbers,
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

test('时间线同日先显示文章再显示近况，同类按 ID 排序', () => {
  const note = { ...post('a'), collection: 'notes' };
  const events = [note, post('c'), post('b')].sort(newestFirst);
  assert.deepEqual(
    events.map((e) => e.id),
    ['b', 'c', 'a'],
  );
});

test('读取阅读统计，缺失时报告对应文章', () => {
  const entry = post('hello');
  const readingTime = { words: 88, minutes: 0.44 };
  assert.throws(() => getReadingTime(entry), /hello 缺少阅读统计/);
  entry.rendered = { metadata: { frontmatter: { readingTime } } };
  assert.deepEqual(getReadingTime(entry), readingTime);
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
