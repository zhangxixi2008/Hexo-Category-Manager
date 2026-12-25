---
title: 二分图博弈
tags:
  - 二分图
  - 网络流
  - 博弈
  - 二分图博弈
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: cc62b858
date: 2023-10-15 11:28:10
updated: 2023-10-15 11:28:10
---

# 二分图博弈

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133840227>**


> 一张二分图，Alice和Bob每人走一步，不能重复走，谁不能走谁输

结论：若存在最大匹配不包含初始点，则Bob赢，否则Alice赢

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/10d667c8f3d0c59d2ed64eb40e4ab84d.png)

以上图为例，红色为最大匹配。

首先对于Alice第一步只能走黑边。而Alice无论走到哪个点，都有一条红边。（不然就不是最大匹配了 ）

那么Bob就走红边，此时回到左边，Alice就只能走黑边了。

---

实现上，我们先把初始点去掉跑一遍流，加上后在残余网络上再跑一遍