---
title: 容量很大体积很小的背包问题
tags:
  - 算法
  - DP
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 7cf660a9
date: 2023-08-10 19:43:24
updated: 2023-08-10 19:43:24
---

# 容量很大体积很小的背包问题

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132216843>**




- 完全背包 [https://www.luogu.com.cn/problem/P9140](https://www.luogu.com.cn/problem/P9140)

- 多重背包 [http://zhengruioi.com/problem/2620](http://zhengruioi.com/problem/2620)

- 

值域大体积小，所以肯定是优先选性价比高的。

但是恰好的条件很难搞，记 $m$ 为 $\max w_i$ 的。

然后可以想象最后肯定是拿走一部分，再加入一部分。

然后在任何都可以令 $W\in[W-m,W+m]$ 

多重背包会难搞一点，其实本质可以维护一个反悔贪心，重量和价值都为负即可

多重背包（二进制分组实现）：
 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/e670cdadf377729cd7f01d4403e66b2e.png)

