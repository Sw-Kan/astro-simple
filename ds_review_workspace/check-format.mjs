// 审查辅助脚本：扫描文本文件的格式一致性指标（只读，不修改任何文件）。
// 使用：node ds_review_workspace/check-format.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const textExt = new Set(['.astro', '.ts', '.mjs', '.js', '.css', '.json', '.md', '.jsonc']);
const skipDirs = new Set(['node_modules', 'dist', '.astro', '.git', 'ds_review_workspace']);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else {
      const ext = name.slice(name.lastIndexOf('.'));
      if (textExt.has(ext)) out.push(full);
    }
  }
  return out;
}

const issues = [];
for (const file of walk(root)) {
  const rel = relative(root, file);
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  if (text.includes('\r\n')) issues.push({ rel, line: 1, rule: 'CRLF', detail: '使用 CRLF 换行' });
  if (text.length && !text.endsWith('\n')) issues.push({ rel, line: lines.length, rule: 'FINAL_NEWLINE', detail: '文件末尾缺少换行' });
  lines.forEach((line, i) => {
    const n = i + 1;
    if (line.endsWith(' ') || line.endsWith('\t')) issues.push({ rel, line: n, rule: 'TRAILING_WS', detail: JSON.stringify(line.slice(-12)) });
    if (line.includes('\t')) issues.push({ rel, line: n, rule: 'TAB', detail: '使用 Tab 缩进' });
    if (line.length > 140) issues.push({ rel, line: n, rule: 'LONG_LINE', detail: `${line.length} chars` });
  });
  // 仅在 TS/JS/Astro 的脚本与 frontmatter 中粗略检测逗号后缺空格（CSS 单行规则本身较紧凑，不计入）
  const scriptParts = [...text.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  if (text.startsWith('---')) scriptParts.push(text.split(/^---$/m)[1] ?? '');
  if (/\.(ts|mjs|js)$/.test(file)) scriptParts.push(text);
  for (const part of scriptParts) {
    for (const m of part.matchAll(/[A-Za-z0-9_$)\]}"'],(?=[A-Za-z0-9_$'"[{(])/g)) {
      // 排除合法的单行对象/数组紧排? 这里只统计出现次数，供人工判断风格是否统一
      issues.push({ rel, line: 0, rule: 'COMMA_NO_SPACE', detail: m[0] });
    }
  }
}

const counts = issues.reduce((acc, x) => ((acc[x.rule] = (acc[x.rule] ?? 0) + 1), acc), {});
console.log('格式检查汇总：', counts);
for (const rule of ['CRLF', 'FINAL_NEWLINE', 'TRAILING_WS', 'TAB', 'LONG_LINE']) {
  const list = issues.filter(x => x.rule === rule);
  if (list.length) console.log(`\n[${rule}]`, list.slice(0, 20));
}
const comma = issues.filter(x => x.rule === 'COMMA_NO_SPACE');
const byFile = Object.entries(comma.reduce((acc, x) => ((acc[x.rel] = (acc[x.rel] ?? 0) + 1), acc), {}))
  .sort((a, b) => b[1] - a[1]);
console.log('\n[COMMA_NO_SPACE] 按文件计数（供格式风格参考）：', byFile);
