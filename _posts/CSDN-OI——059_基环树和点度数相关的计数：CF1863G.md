---
title: 基环树和点度数相关的计数：CF1863G
tags:
  - 基环树
  - 计数
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 185129af
date: 2023-09-05 17:23:22
updated: 2023-09-05 17:23:22
---

# 基环树和点度数相关的计数：CF1863G

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132696642>**


[https://codeforces.com/contest/1863/problem/G](https://codeforces.com/contest/1863/problem/G) 

首先建图，然后分析出交换在图上的变化，发现每条点最多只有一个入边标粗，求最终形态。

首先可以猜答案为 $\prod_{v}(\mathrm{in}_v + 1)$ ，但是环上会有不合法的和重复的。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/a1431644a36acd3788ec5e4103514f48.png)

发现以下情况会重复：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/d72490b8af8be217cd093780276f1e4a.png)

总共有 $\sum_{i=1}^k\mathrm{in}_{c_i}$ 种，重复有 $\sum_{i=1}^k\mathrm{in}_{c_i}-1$ 种，加上之前不合法的有 $\sum_{i=1}^k\mathrm{in}_{c_i}$ 种，所以总方案为：

$$
\prod_{\text{cycles}}\left(\prod_{i=1}^k(\mathrm{in}_{c_i} + 1) - \sum_{i=1}^k\mathrm{in}_{c_i}\right)\cdot\prod_{\text{other }v}(\mathrm{in}_v + 1).
$$

