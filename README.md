# Kan’s Blog

Astro 静态博客模板。页面使用 Astro 组件、Tailwind CSS 和 Lucide，设计稿在 `docs/blog-template.penpot`。

## 本地开发

使用 Node.js 22.23.4 以上版本和 pnpm。首次运行先执行 `pnpm install --frozen-lockfile`。

```sh
pnpm dev --background
pnpm astro dev status
pnpm astro dev stop
pnpm test
pnpm check
pnpm format:check
pnpm build
```

运行 `pnpm format` 可用 Prettier 统一格式。

## 发布前配置

编辑根目录的 `site.config.json` 后重新构建。

- `url` 填实际站点根地址，RSS、规范链接、分享预览和站点地图（`/sitemap-index.xml`）都会使用它。模板默认部署在域名根目录。
- `title`、`author`、`bio`、`location` 和 `since` 控制站点标题、资料和建站日期。运行时间按访客本地日期计算，建站当天为第 1 天。
- 头像在 `src/assets/avatar.jpg`，也用作默认分享图片。关于页正文和必填的横幅图片说明 `bannerAlt` 在 `src/content/about/index.md`。
- `links` 中的 QQ、Bilibili 和 GitHub 使用 HTTPS 链接，邮箱使用 `mailto:`。默认值指向服务首页和示例邮箱，设为 `""` 隐藏对应入口。
- `busuanzi` 默认为 `true`，浏览器会请求不蒜子脚本以显示全站独立访客数和文章浏览量。服务不可用时显示横线。设为 `false` 会移除脚本和这两项统计。

## 写作

用自己的文章替换 `src/content/blog/` 下的 31 篇演示内容。每篇可使用独立目录，例如 `src/content/blog/first-post/index.md` 对应 `/posts/first-post/`。复制下面的示例即可开始。

```md
---
title: "一篇笔记"
date: "2026-12-21"
category: "前端开发"
tags: ["Astro", "CSS"]
summary: "这段文字显示在文章列表和 RSS 中。"
---

## 正文标题

从这里开始写。
```

- `updated` 可填更新日期。日期使用带引号的 YYYY-MM-DD。分类和标签会生成独立页面，名称不能包含连续的点，标签不能重复。
- `cover` 和 `banner` 可填相对 Markdown 文件的图片路径，例如 `./cover.jpg`。前者用于列表，后者用于文章题图。缺少题图时使用封面。
- `draft: true` 从公开页面、搜索和 RSS 排除该文章。发布内容需要有正文。二、三级标题会进入文章目录。
- `timeline` 可单独填写时间线文案。摄影文章加上 `timelinePhoto: true`，时间线就会显示“摄影”和可选的 `cover`，分类名称不限。
- 独立近况放在 `src/content/notes.json`，使用唯一键和 `title`、`date`、`summary` 三个字段。
- 搜索页在浏览器内匹配已发布文章的标题和正文，按 `/` 聚焦搜索框。站点生成后可将 `dist/` 发布到静态托管服务。
