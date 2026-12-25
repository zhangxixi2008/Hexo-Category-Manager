---
title: 一个适合换根树哈希函数
tags:
  - 树哈希
  - 哈希
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 7dc12aad
date: 2023-09-21 20:20:14
updated: 2023-09-21 20:20:14
---

# 一个适合换根树哈希函数

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133146153>**




$$
\Large dp_x=w_x\times \sum_{y\in  x}dp_y^2+w_x^2
$$

这个方法适用于对整棵树统计每个节点的哈希值，也适合换根（因为只和他的儿子节点集合有关）

当然，写双哈希是最稳妥的