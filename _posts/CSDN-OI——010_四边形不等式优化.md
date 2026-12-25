---
title: 四边形不等式优化
tags:
  - 算法
  - DP
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 51b5b19e
date: 2023-08-06 20:22:22
updated: 2023-08-06 20:22:22
---

# 四边形不等式优化

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132134968>**


例题： [https://www.luogu.com.cn/problem/P4767](https://www.luogu.com.cn/problem/P4767) 

用于优化前 $i$ 个放 $j$ 个的dp，优化的是决策点的决策范围（即转移的 $k$ ）

设转移点为 $op(i,j)$ 

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260630213336059.png)

$op(i,j)$ 在A， $op(i,j-1)$ 在B，感性理解A枚举显然在B之后

同理：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260630213338233.png)

$op(i,j)$ 在A， $op(i+1, j)$ 在B，A枚举决策点必然在B前

所以 $op(i,j-1)\le op(i,j)\le op(i+1, j)$ 

转移时 $j$ 为第一维， $i$ 为第二维， $i$ 从大到小

可以理解成斜线上的转移

wqs后面补