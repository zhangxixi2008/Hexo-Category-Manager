---
title: μ^2的根号暴力计算方法
tags:
  - 算法
  - 数学
  - 莫比乌斯函数
  - 式子化简
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 9fb58ad7
date: 2023-08-24 12:57:16
updated: 2023-08-24 12:57:16
---

# μ^2的根号暴力计算方法

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132386010>**


上结论：
 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/e9169c89a2fdfca2def70dec2cb0edc4.png)

左边式子的本质就是 $n$ 以内有多少个数没有平方因子

然后我们枚举所有平方因子 $i^2$ ，包含它的有 $\Large\frac {n}{i^2}$ 个

右边本质是一个容斥，首先所有数都有平方因子 $1^2$ ，然后类似 $2^2,3^2$ 这类要减掉，有些重复减的要加上，例如 $6^2$ 。而像 $4^2,9^2$ 的 $\mu (i)=0$ ，所以不会被统计