---
title: 本质子序列个数
tags:
  - DP
  - 子序列
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: e3966c29
date: 2023-10-17 15:45:54
updated: 2023-10-17 15:45:54
---

# 本质子序列个数

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133885848>**


$f_i$ 设为 $i$ 结尾的方案数

假设每次遇到 $k$ 

$f_k=\sum f_i+1$ 

之前的所有情况和空集都可以接 $k$ 

可以结合矩阵进行一些奇奇怪怪的操作