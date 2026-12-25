---
title: Hexo 生成永久文章链接
tags:
  - hexo
  - URL
categories:
  - Hexo
  - Hexo 教程
excerpt: hexo常规形式下生成的文章链接会非常长而且容易404。本文介绍一个插件可以实现永久文章链接
abbrlink: 404694381
date: 2026-07-01 20:59:16
updated: 2026-07-01 20:59:16
---
# Hexo 生成永久文章链接

参考文献：<https://blog.csdn.net/xinruodingshui/article/details/105682550>

Hexo默认生成的文章链接规则是按日期标题，非常臃肿，URL层级很深，而且一旦修改就会404。

我们可以使用插件生成唯一的链接

## 安装

```bash
npm install hexo-abbrlink --save
```

### 配置

在 `_config.yml` 文件中：

```yaml
# permalink: :year/:month/:day/:title/
permalink: p/:abbrlink.html  # p 是自定义的前缀
abbrlink:
    alg: crc32   #算法： crc16(default) and crc32
    rep: dec     #进制： dec(default) and hex
```

推荐使用32位的10进制，哈希概率低，又很好看
