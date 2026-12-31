# AO3 读取中转（Pages 版）

Cloudflare Pages 项目，用 Pages Functions 转发 archiveofourown.org 的页面。

- 函数入口：`functions/[[path]].js`
- 静态首页：`public/index.html`

部署后在 Cloudflare Pages 中连接本仓库：框架预设选「无」，构建命令留空，构建输出目录填 `public`。
