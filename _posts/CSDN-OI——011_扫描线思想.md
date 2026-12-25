---
title: 扫描线思想
tags:
  - 算法
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 6af37baf
date: 2023-08-06 20:26:23
updated: 2023-08-06 20:26:23
---

# 扫描线思想

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132135063>**


[https://www.luogu.com.cn/problem/P5490](https://www.luogu.com.cn/problem/P5490) 

本质就是把每个矩形拆成上边和下边，下边为加，上边为减（从下往上枚举）

变成处理一维上的线段长度并，拿个线段树维护

最好拿点离散化一下，动态开点容易被制裁