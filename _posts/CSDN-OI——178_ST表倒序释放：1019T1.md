---
title: ST表倒序释放：1019T1
tags:
  - ST表
  - 数据结构
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: f1ddf2cf
date: 2023-10-19 14:41:16
updated: 2023-10-19 14:41:16
---

# ST表倒序释放：1019T1

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133926195>**


[http://cplusoj.com/d/senior/p/SS231019A](http://cplusoj.com/d/senior/p/SS231019A) 

发现只有修改，最后查询，且区间取max，可以考虑维护类似ST表的过程

把 $[l,r]$ 拆成前后两个区间，分别在ST表修改

最后ST表从上往下释放即可

复杂度 $O(nlogn +m)$ 