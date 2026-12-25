---
title: 容量很大体积很小背包
tags:
  - 背包
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 5e20026f
date: 2023-12-16 08:42:54
updated: 2023-12-16 08:42:54
---

# 容量很大体积很小背包

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135028489>**


在 [https://blog.csdn.net/zhangtingxiqwq/article/details/132216843](https://blog.csdn.net/zhangtingxiqwq/article/details/132216843) 提到过关于容量很大体积很小的背包问题，现在简要梳理一下：

1. 先贪心选

2. 选了的就上可删除dp，没选的就是朴素dp，把dp范围控制在 $[L-m,L+m]$ 以内

3. 加入过程直接二进制分组优化

