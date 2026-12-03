---
layout: post
title: "从第一篇 Markdown 到一个可持续更新的博客"
slug: building-a-blog-with-github-pages
description: "用 Jekyll 和 GitHub Pages 搭一个能长期写下去的技术博客：从选型、文章结构，到发布后排查 404。"
date: 2026-12-02 00:00:00 +0800
categories:
  - 建站
---

搭博客时，最容易花时间的是选主题，最值得先验证的却是另一件事：写完一篇 Markdown，能不能顺手把它变成一条可分享的链接？这篇开站笔记就从这条最短路径开始。

> 本文记录博客最初的 Jekyll 版本。站点的新版本改用 Astro，首篇文章保留了原来的路径，升级过程见[给静态博客装上自动发布流水线](/posts/from-source-to-pages/)。

## 为什么先选 Jekyll

一个 `index.html` 足够做主页，但文章多起来以后，手工维护首页列表、分类和链接容易漏。Jekyll 用 Markdown 存文章，用模板生成列表和页面。GitHub Pages 可以从分支直接构建 Jekyll 站点，因此不用一开始就配置本地构建或自定义部署流水线。

如果已经在用 Node.js、也看中了特定主题，可以考虑 Hexo；如果更在意大量文章的构建速度，可以试 Hugo；如果主要写带侧边栏和版本结构的文档，可以选 VitePress 或 Docusaurus；如果要把博客和自定义交互结合起来，Astro 更灵活。这些选择都可以等到遇到实际需求再做，不必挡住第一篇文章。

## 给文章一个长期可用的地址

这个站点把职责分成三层：`_posts/` 存放 Markdown 正文，`_layouts/` 负责共用的排版，`index.html` 从文章元数据自动生成列表和分类。写第二篇时，通常只需要新增一篇 Markdown。

Jekyll 的文章文件名形如 `YYYY-MM-DD-article-slug.md`，文件开头用 YAML 前置信息描述文章。比如：

```yaml
---
layout: post
title: "一份可复查的 SQL 排错笔记"
slug: sql-debugging-notes
categories: [数据笔记]
---
```

站点把文章路径设成 `/posts/:slug/`。这样显示标题改了、文章换了分类，只要 `slug` 保持不变，旧链接仍能访问。写第二篇时记得取一个不重复的 `slug`，避免覆盖同一路径。

## 发布后，先验收这三件事

1. **站点源正确。** 个人站仓库命名为 `<用户名>.github.io`。在 `Settings → Pages` 里选择 `Deploy from a branch`，选实际保存站点文件的分支和目录，例如 `main` 与 `/(root)`。
2. **构建真的成功了。** 到仓库的 `Actions` 看 Pages 的最新构建和部署结果。首页返回 `404` 时先看部署有没有成功，再检查分支和目录，不要先改主题。
3. **直达链接也能打开。** 用未登录的窗口分别访问首页和文章页。若首页正常、单篇文章却返回 `404`，检查文件是否位于 `_posts/`、文件名是否包含正确日期、前置信息是否有效，以及地址是否与 `slug` 一致。误用了未来日期，也可能让文章暂时不进入构建结果。

## 下一篇比下一套主题更重要

技术笔记不必每篇都写成教程。把一个问题的复现条件、验证过程和最后的结论写清楚，就值得发。等文章多到读者开始需要搜索、导航或版本管理时，再升级框架。排序、主题和域名可以日后再换，先把正文和链接维护好。

延伸阅读：[GitHub Pages 发布源配置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [用 Jekyll 添加内容](https://docs.github.com/zh/pages/setting-up-a-github-pages-site-with-jekyll/adding-content-to-your-github-pages-site-using-jekyll)
