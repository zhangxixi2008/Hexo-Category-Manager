---
title: 点分治小结
tags:
  - 算法
  - 图论
  - 数据结构
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 2a9cec5f
date: 2023-08-10 19:57:11
updated: 2023-08-10 19:57:11
---

# 点分治小结

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132217048>**


[https://www.luogu.com.cn/problem/P3806](https://www.luogu.com.cn/problem/P3806) 

- dfs1：找到当前重心

- dfs2：统计当前每个点到重心的距离

- dfz：点分治

找重心，处理出 $x$ 所有儿子子树和非 $x$ 子树的大小最大值，这个最大值最小的点 $x$ 就是答案

注意这个过程中统计非 $x$ 子树大小需要统计当前分治区间的大小 $sum$ ，要时刻注意维护这个 $sum$ 

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/b5f1e41068b3845e7edfee6b64f51510.png)

