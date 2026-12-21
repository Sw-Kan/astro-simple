// 审查辅助脚本：复现/验证报告中的功能问题（只读）。
// 使用：node ds_review_workspace/verify-findings.mjs
import { readFileSync } from 'node:fs';
import { postSchema } from '../src/lib/schema.ts';

const section = t => console.log('\n=== ' + t + ' ===');

section('1. RSS description 双重转义（src/pages/rss.xml.ts:13）');
const escapeXml = t => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const summary = 'A & B < C';
const image = '<img src="https://x/a.jpg" alt="" />';
const current = escapeXml(image + escapeXml(summary));
const intended = escapeXml(image + summary);
console.log('当前实现：', current);
console.log('预期实现：', intended);
console.log('是否双重转义：', current.includes('&amp;amp;'));

section('2. 搜索索引残留 Markdown 语法（src/pages/search.astro:27）');
try {
  const html = readFileSync('dist/search/index.html', 'utf8');
  const bodies = [...html.matchAll(/data-body="([^"]*)"/g)].map(m => m[1]);
  const decode = s => s.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&#39;', "'").replaceAll('&amp;', '&');
  const samples = bodies.map(decode);
  const patterns = { codeFence: /```/, blockquote: /^> /m, mdLink: /\]\(/, heading: /^#+ /m };
  for (const [name, re] of Object.entries(patterns)) {
    const hits = samples.filter(b => re.test(b)).length;
    console.log(`${name}: ${hits} 篇文章索引中包含`);
  }
  const withFence = samples.find(b => b.includes('```'));
  if (withFence) console.log('示例片段：', JSON.stringify(withFence.slice(withFence.indexOf('```'), withFence.indexOf('```') + 90)));
} catch {
  console.log('未找到 dist/search/index.html，请先执行 pnpm build 再运行本脚本。');
}

section('3. 时间线照片分类硬编码（src/pages/timeline.astro:35）');
const timeline = readFileSync('src/pages/timeline.astro', 'utf8');
console.log('是否硬编码 摄影手记：', timeline.includes("category === '摄影手记'"));
console.log('站点语言 zh-CN，但 Header 导航为：', readFileSync('src/components/Header.astro', 'utf8').match(/const nav = (\{[^}]+\})/)?.[1]);

section('4. 分页窗口计算（src/pages/[...listing].astro:36）');
for (const last of [2, 5, 7]) {
  const rows = [];
  for (let page = 1; page <= last; page++) {
    const start = Math.max(1, Math.min(last - 3, page - 1));
    rows.push(`p${page}: [${Array.from({ length: Math.min(4, last) }, (_, i) => start + i).join(',')}]`);
  }
  console.log(`last=${last} ->`, rows.join(' '));
}

section('5. Schema 边界');
const base = { title: '标题', date: '2026-12-21', category: '前端开发', summary: '摘要', tags: ['Astro'] };
console.log('category "a..b" 通过：', postSchema.safeParse({ ...base, category: 'a..b' }).success);
console.log('category "前端 " 被 trim 后通过：', postSchema.safeParse({ ...base, category: '前端 ' }).success);
const aboutSchema = readFileSync('src/content.config.ts', 'utf8');
console.log('about.bannerAlt 仅使用 z.string()（允许空字符串）：', aboutSchema.includes('bannerAlt: z.string()'));

section('6. 运行时间 UTC 解析（src/components/SiteInfo.astro:21）');
const since = Date.parse('2024-09-01');
const localLaunchDay = Date.parse('2024-09-01T00:00:00+08:00');
console.log('建站当天 00:00 (UTC+8) 显示天数：', Math.max(0, Math.floor((localLaunchDay - since) / 86400000) + 1));
console.log('建站当天 09:00 (UTC+8) 显示天数：', Math.max(0, Math.floor((localLaunchDay + 9 * 3600000 - since) / 86400000) + 1));

section('7. 测试覆盖文件');
console.log('tests/ 下测试：schema.test.mjs（Schema）、search.test.mjs（搜索）；RSS、分页、归档/时间线、阅读统计无自动化测试。');
