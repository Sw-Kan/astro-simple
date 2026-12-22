# Kan's Blog

一个基于 Astro 的中文静态博客模板，使用 Astro 组件、Tailwind CSS、Lucide 图标、KaTeX 公式渲染和 remark/rehype 插件。全站配置集中在根目录的 `site.config.json`，文章和关于页直接写 Markdown，构建产物是纯静态文件，可以部署到任意静态托管服务。

## Features

| 功能           | 说明                                                                           |
| -------------- | ------------------------------------------------------------------------------ |
| 文章与分页     | 首页按发布日期倒序展示，每页 5 篇，分页入口支持首尾页和省略号                  |
| 分类与标签     | 按 `category` 和 `tags` 自动生成聚合页，同样分页                               |
| 归档           | 按年月整理全部已发布文章                                                       |
| 时间线         | 自动展示最新 5 篇文章，支持 `timeline` 文案和 `timelinePhoto` 摄影标记         |
| 搜索           | 浏览器内匹配已发布文章的标题和正文，`/` 聚焦搜索框，可按标题或正文筛选         |
| RSS 与站点地图 | 构建生成 `/rss.xml` 和 `/sitemap-index.xml`                                    |
| Markdown 扩展  | KaTeX 公式、`:::tip` 自定义容器、GitHub 提示框、代码高亮、脚注、任务清单、表格 |
| 阅读信息       | 自动计算字数与阅读时间，文章目录由二、三级标题生成，支持嵌套                   |
| 深浅主题       | 首次跟随系统主题，手动切换后保存在浏览器本地                                   |
| 站点资料       | 导航、侧栏个人资料、分类标签、网站信息、社交链接均可配置                       |
| 统计           | 可选不蒜子访客数，运行时间按访客本地日期计算                                   |
| 关于页         | 正文和横幅由 `src/content/about/index.md` 提供                                 |
| 响应式布局     | 宽屏三列（个人资料 / 正文 / 目录与站点信息），窄屏自动堆叠                     |

### 效果预览

| 浅色首页                                        | 深色首页                                       |
| ----------------------------------------------- | ---------------------------------------------- |
| ![浅色首页](docs/overviews/light-main_page.png) | ![深色首页](docs/overviews/dark-main_page.png) |

| 浅色文章页                                           | 深色文章页                                          |
| ---------------------------------------------------- | --------------------------------------------------- |
| ![浅色文章页](docs/overviews/light-article_page.png) | ![深色文章页](docs/overviews/dark-article_page.png) |

## Install

需要 Node.js `22.23.4` 以上版本和 pnpm。

```sh
pnpm install --frozen-lockfile
pnpm dev --background
```

用 `pnpm astro dev status` 查看本地地址（默认 `http://localhost:4321`），`pnpm astro dev logs` 查看日志，`pnpm astro dev stop` 停止服务。

也可以使用 Docker 构建并运行静态站点：

```sh
docker build -t extraterrestrial-escape .
docker run --rm -p 8080:80 extraterrestrial-escape
```

然后打开 `http://localhost:8080`。

## Usage

### 配置站点

编辑根目录的 `site.config.json`，修改 `url`、`title`、`author` 等字段，然后重新构建。完整字段说明见 [docs/configuration.md](docs/configuration.md)。

### 写博客

每篇文章放在独立目录中，例如 `src/content/blog/lake-walk/index.md` 对应 `/posts/lake-walk/`。复制下面的示例即可开始：

```md
---
title: "湖边散步"
date: "2026-12-22"
category: "生活随笔"
tags: ["散步", "摄影"]
summary: "这段文字显示在文章列表和 RSS 中。"
---

## 正文标题

从这里开始写。
```

必填字段为 `title`、`date`、`category`、`tags`、`summary`；可选 `updated`、`cover`、`banner`、`timeline`、`timelinePhoto`、`draft`。图片可放在文章目录内用相对路径引用，共用图片放在 `src/assets/`。`draft: true` 会从公开页面、搜索和 RSS 中排除该文章。

模板自带两篇示例，可以直接对照源码和渲染结果：

- [GitHub Markdown 语法测试](src/content/blog/markdown-test/index.md) — 表格、任务列表、代码、公式、提示框和脚注，预览路径 `/posts/markdown-test/`。
- [Astro 博客模板使用指南](src/content/blog/template-guide/index.md) — 从配置到部署的完整流程，预览路径 `/posts/template-guide/`。

准备发布自己的内容时，删除示例目录或给两篇文章都加上 `draft: true`。

### 发布

```sh
pnpm build
pnpm preview
```

将 `dist/` 发布到静态托管服务，并确认 `site.config.json` 中的 `url` 与最终站点地址一致。使用托管平台时，安装命令 `pnpm install --frozen-lockfile`，构建命令 `pnpm build`，发布目录 `dist`。

## Development

开发环境、命令、目录结构、测试和代码规范见 [docs/development.md](docs/development.md)。

## License

MIT
