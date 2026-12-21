# ds_review_workspace

本次代码审查使用的只读辅助脚本，不会修改项目源码。

- `check-format.mjs`：扫描换行、文件末尾换行、Tab、尾随空白、超长行和逗号后空格等格式指标。
- `check-naming.mjs`：按 AGENTS.md 与 Astro 惯例检查组件、lib、内容目录与测试文件名。
- `verify-findings.mjs`：复现 RSS 双重转义、搜索索引残留 Markdown、时间线硬编码分类、分页窗口、Schema 边界与运行时间时区问题。

运行方式（项目根目录）：

```sh
node ds_review_workspace/check-format.mjs
node ds_review_workspace/check-naming.mjs
node ds_review_workspace/verify-findings.mjs
```

最终报告：项目根目录 `CODE_REVIEW.md`。
