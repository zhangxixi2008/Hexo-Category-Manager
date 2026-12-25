---
title: '分类讨论+反悔贪心来实现模拟费用流：[NOI2019] 序列'
tags:
  - 图论
  - 算法
  - 网络
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: cbf91100
date: 2023-08-04 21:15:22
updated: 2023-08-04 21:15:22
---

# 分类讨论+反悔贪心来实现模拟费用流：[NOI2019] 序列

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132112120>**


![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260630213303957.png)

[https://www.luogu.com.cn/problem/P5470](https://www.luogu.com.cn/problem/P5470) 

很容易把费用流建出来。

然后要模拟这个过程，把核心要点，也就是 $K-L$ 这个限制提取出来。

因为在此限制下答案不劣，所以优先枚举这个限制下的答案。

模拟费用流，所以必然有反悔贪心，分类讨论一下。

总结下来，对于模拟费用流的方法：

1. 分类讨论从 $S\to T$ 的增广路

2. 网络流的反边 $\to$ 反悔贪心

