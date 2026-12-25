---
title: min-max容斥
tags:
  - 容斥
  - min-max容斥
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: e097bbc0
date: 2023-10-09 11:51:16
updated: 2023-10-09 11:51:16
---

# min-max容斥

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133698526>**


设 $S,T$ 都是可重序列

$maxS=\sum_{S\subsetneq T}minT(-1)^{|T|-1}$ 

$minS=\sum_{S\subsetneq T}maxT(-1)^{|T|=1}$ 