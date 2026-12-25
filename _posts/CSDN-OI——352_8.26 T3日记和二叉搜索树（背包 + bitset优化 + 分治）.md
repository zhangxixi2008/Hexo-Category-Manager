---
title: 8.26 T3日记和二叉搜索树（背包 + bitset优化 + 分治）
tags:
  - 背包
  - bitset
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: dbebe747
date: 2024-08-27 19:31:05
updated: 2024-08-27 19:31:05
---

# 8.26 T3日记和二叉搜索树（背包 + bitset优化 + 分治）

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/141610732>**


[http://cplusoj.com/d/senior/p/NOD2301C](http://cplusoj.com/d/senior/p/NOD2301C) 

很容易转化为对于一个节点的儿子们要尽量平均分

这是经典的背包问题

然后这个背包又可以经典bitset优化

但是bitset开太大也会死掉，所以你可以手动分治