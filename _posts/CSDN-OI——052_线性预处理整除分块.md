---
title: 线性预处理整除分块
tags:
  - 整除分块
  - 数学
  - 线性筛
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 508f1fea
date: 2023-09-02 23:24:05
updated: 2023-09-02 23:24:05
---

# 线性预处理整除分块

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132596085>**


有时候要求前 $n$ 个：
 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/ded3dbb5684eada42db6431bded3305d.png)

暴力整除分块是 $O(n\sqrt n)$ 的，但可以线性预处理

首先我们让 $i$ 取遍 0 到正无穷，考虑差分。

思考 $n-1$ 变成 $n$ ，哪些 $i$ 会发生变化。只有 $n$ 的因数，所以差分出来其实就是 $n$ 的 **因数个数** 。这个可以线性筛 $O(n)$ 预处理。

然后再做个前缀和就还原成原数组了。

可于杜教筛的分类讨论。