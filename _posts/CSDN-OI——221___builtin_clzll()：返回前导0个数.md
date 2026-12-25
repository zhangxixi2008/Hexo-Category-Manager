---
title: __builtin_clzll()：返回前导0个数
tags:
  - c++
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: f9434101
date: 2023-11-10 19:36:08
updated: 2023-11-10 19:36:08
---

# __builtin_clzll()：返回前导0个数

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132628959>**


常用于查找二进制最高位

用法： `__builtin_clzll(x)` 

查找最高位： `63-__builtin_clzll(x)` ，例如3（10）会返回1

最低位为 `__builtin_ffs(x)` 