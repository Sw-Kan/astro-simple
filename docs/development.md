# 开发指南

## 环境要求

- Node.js `22.23.4` 或更高版本（见 `package.json` 的 `engines`）
- pnpm

首次运行使用 `pnpm install --frozen-lockfile`。

## 常用命令

| 命令                                      | 作用                               |
| ----------------------------------------- | ---------------------------------- |
| `pnpm dev --background`                   | 后台启动开发服务器                 |
| `pnpm astro dev status` / `logs` / `stop` | 查看开发服务器状态、日志、停止服务 |
| `pnpm build`                              | 构建静态站点到 `dist/`             |
| `pnpm preview`                            | 预览构建产物                       |
| `pnpm test`                               | 运行 `tests/*.mjs` 单元测试        |
| `pnpm check`                              | Astro 类型检查                     |
| `pnpm format`                             | 用 Prettier 格式化                 |
| `pnpm format:check`                       | 检查格式（不修改文件）             |

提交前依次执行 `pnpm test`、`pnpm check`、`pnpm format:check`、`pnpm build`。

## 目录结构

```
src/
├── components/   # 通用组件（Header、PostList、Profile、TableOfContents 等）
├── pages/        # 路由页面：首页、文章、分类、标签、归档、时间线、搜索、关于、404、RSS
├── layouts/      # 全站布局与分享信息、页脚
├── lib/          # 数据与纯函数：文章列表、分页、校验、搜索、RSS、Markdown 扩展
├── content/      # Markdown 内容：blog/ 与 about/
├── styles/       # global.css 与 markdown.css
└── assets/       # 共用图片
tests/            # node:test 测试（Markdown、文章、RSS、校验、搜索）
docs/             # 文档与效果截图
public/           # 静态资源（favicon 等）
```

## Markdown 处理流程

在 `astro.config.mjs` 中定义，插件顺序为：

1. `remark-math-extended` — 数学公式
2. `remark-directive` — `:::tip` 等自定义容器
3. `remarkBlogExtensions`（`src/lib/markdown.ts`）— 自定义容器与 GitHub 提示框渲染
4. `remark-reading-time` — 计算阅读时间并写入 frontmatter
5. `rehype-katex` — 构建时渲染公式

修改这里会影响所有文章和关于页，改动后运行 `pnpm test`。

## 测试

测试用 Node 内置 `node:test` 运行 TypeScript 源码（Node 22 原生类型剥离），覆盖：

- 公式渲染、自定义容器与提示框（`markdown.test.mjs`）
- 草稿过滤、排序、分页与运行天数（`posts.test.mjs`）
- RSS 转义（`rss.test.mjs`）
- 站点配置和文章 frontmatter 校验（`schema.test.mjs`）
- 搜索匹配与排序（`search.test.mjs`）

## 代码规范

- 组件使用 PascalCase 命名，props 用 `interface` 定义。
- 不使用 `any` 类型。
- 格式化配置见 `.prettierrc.json`（单引号、打印宽度 110、Astro 插件）。
- 类型检查为 Astro strict 配置（`tsconfig.json`）。
- 不要修改 `dist/` 下的文件，不要切换分支。

## Docker

`Dockerfile` 多阶段构建：Node 24 alpine 中 `pnpm build`，产物复制到 nginx 静态镜像（`docs/`、`AGENTS.md` 等在 `.dockerignore` 中排除）。

```sh
docker build -t extraterrestrial-escape .
docker run --rm -p 8080:80 extraterrestrial-escape
```

## 相关文档

Astro 官方文档：<https://docs.astro.build>（路由、组件、内容集合、样式、国际化等指南）。配置字段见 [configuration.md](configuration.md)。
