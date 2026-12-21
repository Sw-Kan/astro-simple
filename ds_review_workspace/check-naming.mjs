// 审查辅助脚本：检查文件名规范（只读）。
// 约定来源：AGENTS.md（组件 PascalCase、TS 命名、项目结构）+ 常见 Astro 约定。
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    if (['node_modules', 'dist', '.astro', '.git', 'ds_review_workspace'].includes(name)) continue;
    const full = join(dir, name);
    statSync(full).isDirectory() ? walk(full, out) : out.push(relative(root, full));
  }
  return out;
};
const files = walk(root).sort();
const findings = [];
const ok = [];

for (const f of files) {
  const base = f.split('/').at(-1);
  if (f.startsWith('src/components/')) {
    /^[A-Z][A-Za-z0-9]*\.astro$/.test(base) ? ok.push(f) : findings.push([f, '组件应为 PascalCase.astro']);
  }
  if (f.startsWith('src/lib/')) {
    /^[a-z][a-z0-9]*\.ts$/.test(base) ? ok.push(f) : findings.push([f, 'lib 模块应为 camelCase.ts']);
  }
  if (f.startsWith('src/content/blog/')) {
    const seg = f.split('/')[3];
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(seg) ? ok.push(f) : findings.push([f, '内容目录应为 kebab-case']);
  }
  if (f.startsWith('tests/')) {
    /^[a-z][a-z0-9]*\.test\.mjs$/.test(base) ? ok.push(f) : findings.push([f, '测试应为 camelCase.test.mjs']);
  }
}
if (!files.includes('CHANGELOG.md')) findings.push(['CHANGELOGS.md', '变更日志惯例文件名为 CHANGELOG.md（单数）']);
if (!files.includes('CODE_REVIEW.md')) { /* 本报告由审查流程生成 */ }

console.log('命名检查发现：');
for (const [f, why] of findings) console.log(`- ${f}: ${why}`);
console.log(`\n通过项数量：${ok.length}（组件、lib、blog 内容目录、测试）`);
console.log('\n源码文件清单：');
for (const f of files.filter(x => x.startsWith('src/') || x.startsWith('tests/') || x.startsWith('docs/'))) console.log(' ', f);
