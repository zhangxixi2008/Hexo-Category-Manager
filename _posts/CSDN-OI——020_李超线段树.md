---
title: 李超线段树
tags:
  - 算法
  - 数据结构
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: '66362641'
date: 2023-08-10 20:15:36
updated: 2023-08-10 20:15:36
---

# 李超线段树

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132217504>**


![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/dbe46ad0c549d2663a0b1c614b565885.png)

插入过程中，先询问中点，让 $u$ 在上，它必然覆盖其中一个区间。

然后看看左右端点哪里 $v$ 比 $u$ 大，就在对应区间递归下去

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/482249c386bf3461d5c5033524dda03d.png)

