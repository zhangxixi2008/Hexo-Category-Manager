---
title: 用树形DP+状压维护树上操作的计数问题：0902T3
tags:
  - 树形DP
  - DP
  - 状压
  - 计数
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 9451ad8d
date: 2023-09-03 12:29:30
updated: 2023-09-03 12:29:30
---

# 用树形dp+状压维护树上操作的计数问题：0902T3

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132647373>**


发现操作数 $k\le6$ ，可以考虑对操作进行 **状压** 。

然后找找性质，发现要么删掉一棵子树，要么进去该子树。可以视为每种操作有两种情况。

然后分讨一下当前该如何转移。

树形dp的顺序：

1. 合并子树

2. 考虑当前往上的边的方向
    ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/da6994eb3fb4bffed62d78d0ab293f3d.png)

    ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/0e843b809badc70cf98d32499d8019ae.png)

然后发现只需要记住最早一次保留操作就行。

对于连通块大小的限制，就看一下当前操作之前有多少个子树内删掉操作。