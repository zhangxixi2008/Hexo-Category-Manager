---
title: 对于从三个方向转移的期望DP式子移项方法
tags:
  - 期望DP
  - 推式子
  - 差分
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: d9ebfc50
date: 2023-11-16 18:46:42
updated: 2023-11-16 18:46:42
---

# 对于从三个方向转移的期望dp式子移项方法

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133753059>**


> $f_i=af_{i-1}+bf_i+cf_{i+1}+v_i$ ，其中 $a+b+c=1$ ，求 $f$ 

考虑差分， $g_i=f_i-f_{i+1}$ 

$f_i=a(f_{i-1}+g_{i-1})+bf_i+c(f_{i-1}-g_i)+v_i$ 

注意到 $a+b+c=1$ ，因此可以把 $f$ 消掉

$0=g_{i-1}a-cg_i+v_i$ 

然后就可以推出 $g$ 的递推式，然后反求 $f$ 即可