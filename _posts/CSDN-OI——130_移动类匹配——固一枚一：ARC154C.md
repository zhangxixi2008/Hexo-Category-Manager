---
title: 移动类匹配——固一枚一：ARC154C
tags:
  - 思维
  - 贪心
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: de28a456
date: 2023-10-06 10:53:17
updated: 2023-10-06 10:53:17
---

# 移动类匹配——固一枚一：ARC154C

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133606890>**


[https://atcoder.jp/contests/arc154/tasks/arc154_c?lang=en](https://atcoder.jp/contests/arc154/tasks/arc154_c?lang=en) 

发现本质是两个环旋转的匹配。 题目支持 $n^2$ ，所以我们可以固定一个开头（B的），枚举A的开头再暴力匹配

此题中，能转的充要条件是由两个连续相同的。当发现这一点后，可以考虑特判，而不是归纳（理论上遇到应该先拓展，再看是归纳还是特判）。

选定B的开头是个技巧，为了方便后面匹配，我们应该选某个连续段的开头