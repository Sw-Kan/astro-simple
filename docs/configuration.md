# 配置说明

## 站点配置 `site.config.json`

所有字段在 `src/lib/schema.ts` 的 `siteSchema` 中校验，不符合要求时构建会失败。修改后需重启开发服务器或重新构建。

| 字段             | 类型                 | 必填 | 说明                                                                                                              |
| ---------------- | -------------------- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| `url`            | HTTP(S) URL          | 是   | 站点根地址。RSS、规范链接、分享预览、站点地图（`/sitemap-index.xml`）都使用它。模板默认部署在域名根目录。         |
| `title`          | 非空字符串           | 是   | 导航栏站名，浏览器标签页标题格式为 `页面标题 · 站名`。                                                            |
| `logo`           | 根路径或 HTTP(S) URL | 否   | 导航栏 Logo，默认 `/favicon.svg`。                                                                                |
| `favicon`        | 根路径或 HTTP(S) URL | 否   | 浏览器标签页图标，默认 `/favicon.svg`，可与 `logo` 独立配置。                                                     |
| `author`         | 非空字符串           | 是   | 侧栏个人资料中的作者名。                                                                                          |
| `bio`            | 非空字符串           | 是   | 侧栏个人简介。                                                                                                    |
| `location`       | 非空字符串           | 是   | 侧栏显示的地点。                                                                                                  |
| `since`          | `YYYY-MM-DD`         | 是   | 建站日期，按访客本地日历计算运行天数，建站当天为第 1 天。                                                         |
| `busuanzi`       | 布尔值               | 是   | 为 `true` 时加载不蒜子脚本，显示全站访客数和文章浏览量；服务不可用时显示横线。设为 `false` 移除脚本和这两项统计。 |
| `links.qq`       | HTTP(S) URL 或 `""`  | 是   | QQ 链接，`""` 隐藏入口。                                                                                          |
| `links.mail`     | `mailto:` 或 `""`    | 是   | 邮箱链接，必须是 `mailto:` 协议。                                                                                 |
| `links.bilibili` | HTTP(S) URL 或 `""`  | 是   | Bilibili 链接，`""` 隐藏入口。                                                                                    |
| `links.github`   | HTTP(S) URL 或 `""`  | 是   | GitHub 链接，`""` 隐藏入口。                                                                                      |

图标字段填 `/xxx` 表示 `public/` 下的文件（如 `public/logo.svg` 填 `/logo.svg`），也可以填完整 HTTP(S) 地址。

## 关于页 `src/content/about/index.md`

| 字段        | 说明                                       |
| ----------- | ------------------------------------------ |
| `banner`    | 必填，横幅图片路径，相对于 Markdown 文件。 |
| `bannerAlt` | 必填，横幅图片的替代文字。                 |

正文中的二、三级标题会生成右侧目录。页尾联系方式来自 `site.config.json`。

## 文章 frontmatter

每篇文章位于 `src/content/blog/<id>/index.md`，访问路径为 `/posts/<id>/`。校验规则在 `src/lib/schema.ts` 的 `postSchema`。

| 字段            | 必填 | 说明                                                                   |
| --------------- | ---- | ---------------------------------------------------------------------- |
| `title`         | 是   | 文章标题，用于列表、正文和分享标题。                                   |
| `date`          | 是   | 发布日期，带引号的 `YYYY-MM-DD`，决定排序。                            |
| `category`      | 是   | 单个分类名，生成 `/categories/<name>/`。                               |
| `tags`          | 是   | 至少一个标签，不能重复，生成 `/tags/<tag>/`。                          |
| `summary`       | 是   | 列表、RSS、分享描述和默认时间线文案。                                  |
| `updated`       | 否   | 最后更新日期，不能早于 `date`。                                        |
| `cover`         | 否   | 列表和 RSS 封面，相对 Markdown 文件的图片路径（如 `./cover.jpg`）。    |
| `banner`        | 否   | 文章页顶部题图，省略时使用 `cover`。                                   |
| `timeline`      | 否   | 覆盖时间线文案，省略时使用 `summary`。                                 |
| `timelinePhoto` | 否   | 布尔值，默认 `false`。为 `true` 时时间线显示“摄影”标记及可选 `cover`。 |
| `draft`         | 否   | 布尔值，默认 `false`。为 `true` 时从公开页面、搜索和 RSS 排除。        |

分类和标签必须以文字或数字开头，只能包含文字、数字、空格、点、下划线、加号和短横线，且不能包含连续的点。所有必填项不能为空，发布内容需要有正文。

## 其他

- 每页文章数量和时间线展示数量由 `src/lib/posts.ts` 的 `PAGE_SIZE` 控制（当前为 5）。
- 头像固定为 `src/assets/avatar.jpg`，同时用作默认分享图片。
- 样式变量（配色、字体、栏宽）在 `src/styles/global.css` 中修改。
- 可选的完整使用流程见根目录 [README.md](../README.md)。
