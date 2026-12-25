---
title: 线段树分治
tags:
  - 数据结构
  - 算法
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: d43a5292
date: 2023-08-05 23:51:09
updated: 2023-08-05 23:51:09
---

# 线段树分治

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132126153>**


[https://www.luogu.com.cn/problem/P5787](https://www.luogu.com.cn/problem/P5787) 

理解：

1. 操作离线

2. 用时间线段树维护

3. 整体统计答案，进入到某个节点加入，离开时撤销

4. 可以用可撤销数据结构维护（可能可以可持久化或LCT维护？以后再学）

