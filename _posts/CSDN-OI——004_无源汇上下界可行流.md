---
title: 无源汇上下界可行流
tags:
  - 算法
  - 图论
  - 网络
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 76b1252c
date: 2023-08-03 20:21:39
updated: 2023-08-03 20:21:39
---

# 无源汇上下界可行流

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132091530>**


新建两个超级源、汇点。

原先是a->b，范围[c,d]。现在变成

1. S->b，c

2. a->T，c

3. a->b，d-c

[ZOJ2314ReactorCooling_网络流-个人编程笔记](http://www.oier.cc/zoj2314reactorcooling/) 