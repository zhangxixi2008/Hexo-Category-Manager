---
title: 虚树建树（单调栈法）
tags:
  - 虚树
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: f9695063
date: 2023-12-28 12:42:48
updated: 2023-12-28 12:42:48
---

# 虚树建树（单调栈法）

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135266476>**


单调栈维护一条链，初始先按dfs序排序，考虑加入一个点

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/de7df5c38dcc1cdaf119cf7b33a528a9.png)

黑色为栈里面的点，红色为当前加入的点，蓝色为LCA点。

黄色部分需要全部pop掉，蓝色和红色要加入单调栈

代码见oi-wiki [https://oi-wiki.org/graph/virtual-tree/](https://oi-wiki.org/graph/virtual-tree/) 