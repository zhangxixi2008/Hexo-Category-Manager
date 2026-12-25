---
title: 关于 括号序列与问号 问题的一类处理方法
tags:
  - 括号序列
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 2d2e4594
date: 2023-11-09 18:49:57
updated: 2023-11-09 18:49:57
---

# 关于 括号序列与问号 问题的一类处理方法

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132548658>**


启发题： [https://codeforces.com/gym/104531/problem/I](https://codeforces.com/gym/104531/problem/I) 

判断 $str[l:r]$ 是否合法：

1. 把所有 `?` 替换成 ‘(’，然后前缀和记为 $s$ ，满足任意时刻 $s_i\ge s_{l-1}$

2. 把所有 `?` 替换成 ‘)’，然后后缀和记为 $t$ ，满足任意时刻 $t_i\ge t_{r+1}$

注意，这是一个 **充要条件** （在 $r-l+1$ 为偶数的情况下）

分析题目时可以把 $s,t$ 通过单调栈维护来弄一下奇奇怪怪的操作。