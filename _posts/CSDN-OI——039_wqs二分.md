---
title: wqs二分
tags:
  - DP
  - wqs优化
  - DP优化
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: e73487b5
date: 2023-08-27 12:48:16
updated: 2023-08-27 12:48:16
---

# wqs二分

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132522464>**


前提：答案满足凸性

题目类似为 $n$ 个里面选 $m$ 个求某种代价，暴力二维dp复杂度大，但容易计算不限制选的次数。

由于不限制选的次数，所以给选一个东西给一个代价 $v$ ，然后判断最后选了多少个，再来调整这个 $v$ 

要方便调整这个 $v$ ，就要二分。而能二分，说明具有单调性。把 $v$ 视为斜率，斜率有单调性，所以原函数具有凸性。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/fa7ece306dfa1eeaf263b11fb5786c9a.png)

