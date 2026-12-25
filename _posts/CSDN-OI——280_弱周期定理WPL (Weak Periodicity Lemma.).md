---
title: 弱周期定理WPL (Weak Periodicity Lemma.)
tags:
  - 字符串
  - 弱周期定理
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 1eb67a7b
date: 2023-12-21 08:18:43
updated: 2023-12-21 08:18:43
---

# 弱周期定理WPL (Weak Periodicity Lemma.)

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135121712>**


![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/8e46b47c1df36bc598a0b27f8ec17a61.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/729c40562167b75f775e8f53b615e087.png)

因为 $s_i$ 可以去到 $s_{i-p},s_{i+q}\dots$ ，因此可以表示成 $ap-bq$ 的形式。

本质：划分等价类，等价类有一个迭代的过程，怎么都可以走到 $\gcd(p,q)$ ，但走不到更小的