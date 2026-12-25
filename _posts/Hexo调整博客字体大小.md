---
title: Hexo调整博客字体大小
tags:
  - Hexo
  - CSS
categories:
  - Hexo
  - Hexo 教程
excerpt: Hexo中调整博客字体大小的方法
abbrlink: 4ea50784
date: 2026-06-30 14:33:46
updated: 2026-06-30 14:33:46
---

 Hexo中正文字体太小了？可以使用如下方法**自定义CSS**调整：

1. 在 `/themes/butterfly/source/css/` 目录下创建一个 `custom.css` 的文件
2. 写入以下代码：

```css
/* 调整文章正文字体大小 */
.post-content {
    font-size: 20px; /* 修改为你想要的大小, 20px我认为很合适，但还不知道手机上兼不兼容 */
}
```

3. 在Butterfly的 `_config.yml` 文件中，搜索 `inject` 选型，修改为：

```yaml
inject:
  head:
    - <link rel="stylesheet" href="/css/custom.css">
```

4.  部署，生效！

