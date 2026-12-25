---
title: 改变枚举顺序二分斜率时考虑斜率单调性来去掉log：0111A
tags:
  - 斜率
  - DP
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 99a5f998
date: 2024-01-11 22:14:11
updated: 2024-01-11 22:14:11
---

# 改变枚举顺序二分斜率时考虑斜率单调性来去掉log：0111A

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135540204>**


<47.92.197.167:5283/contest/447/problem/1>

考虑区间dp，然后每个点维护下凸壳，转移时在凸壳上二分

这样子是带log的。考虑区间dp时改变枚举顺序，就可以满足斜率递增，不用二分了