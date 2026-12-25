---
title: 阴阳反转——运用INF巧妙建网络流：P3980
tags:
  - 网络流
  - 费用流
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 63721f14
date: 2023-12-19 11:32:48
updated: 2023-12-19 11:32:48
---

# 阴阳反转——运用INF巧妙建网络流：P3980

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135080814>**


[https://vj.imken.moe/contest/598718#problem/L](https://vj.imken.moe/contest/598718#problem/L) 

考虑一个奇妙的转化：

> 有很多 $\inf$ 个人要走 $n$ 扇门，第 $i$ 扇只能走 $\inf_a-i$ 个人，有 $m$ 个通道，可以把一个人从 $s_i$ 运到 $t_i+1$ ，但要给 $c_i$ 的钱，求所有人到达终点的最小代价。

然后直接流即可。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/fd0dbd184588fb84302a65a2e6bb1ece.png)

