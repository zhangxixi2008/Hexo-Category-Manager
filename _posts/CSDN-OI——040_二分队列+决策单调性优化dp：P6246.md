---
title: 二分队列+决策单调性优化DP：P6246
tags:
  - DP
  - DP优化
  - 二分队列
  - 决策单调性
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 72ada7d
date: 2023-08-27 12:58:53
updated: 2023-08-27 12:58:53
---

# 二分队列+决策单调性优化dp：P6246

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132522515>**


[https://www.luogu.com.cn/problem/P6246](https://www.luogu.com.cn/problem/P6246) 

### 决策单调性

若 $dp_i$ 由 $j$ 转移，则 $dp_{i+1}$ 转移点 $k$ 满足 $k\ge j$ 

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/115158b1f07943290becbd49cf8e8015.png)

发现决策点满足单调，但遍历的点不满足单调，不能用双指针，考虑二分队列。

### 二分队列

假设前 $i$ 个已定，只考虑从前转移到后，当前后面那一段必然会分成很多段，段与段直接的转移点必然是单调递增的。
 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/d2ef870f526ab329ba9253178b04b897.png)

后面的我们可以考虑用单调队列维护。

当加入新决策点 $i+1$ 时，必然是先pop掉尾部一些区间，然后再和当前最末尾的一个共享一个区间

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/19baeaf9be9bd5137ea77c45776635fe.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/65da982fc578acc1a4fba1f7fed10fe0.png)

找端点可以二分。