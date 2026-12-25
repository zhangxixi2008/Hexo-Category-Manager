---
title: 最小数（欧拉定理）
tags:
  - 欧拉函数
  - 欧拉定理
categories:
  - OI（高中）
  - 2024秋一本通省选篇题目选做
abbrlink: e19e77d7
date: 2024-09-29 14:08:10
updated: 2024-09-29 14:08:10
---

# 最小数（欧拉定理）

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/142633615>**


[http://noip.ybtoj.com.cn/contest/802/problem/7](http://noip.ybtoj.com.cn/contest/802/problem/7) 

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/40dddee835d14f498b11d43a344e4695.png)

对 $n$ 进行一些简单处理，现在相当于变成了一个 $n'$ 和 $11111\dots 111$ 的关系。

考虑这个东西不好表示，我们可以用 $\dfrac{10^l-1}9
$ 来表示，现在变成了：

$9n'=10^l-1$ ，也就是 $10^l\equiv 1\pmod {9n'}$ 

记 $m=9n'$ ，一个合法的构造是 $l=\varphi (m)$ ，但我们要求最小 $l$ ，所以我们枚举 $\varphi(m)$ 的所有因子即可。