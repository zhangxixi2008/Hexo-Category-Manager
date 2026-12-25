---
title: 把约束条件转为不等式：CF1394C
tags:
  - 算法
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: '811e8206'
date: 2023-08-10 16:10:42
updated: 2023-08-10 16:10:42
---

# 把约束条件转为不等式：CF1394C

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132212342>**


[https://www.luogu.com.cn/problem/CF1394C](https://www.luogu.com.cn/problem/CF1394C) 

当时对于同号和异号的情况进行分类讨论，一个转化为±条件，一个转化为max条件。

由于分类讨论而且约束条件种类不同，导致不能整体判断。

而解题的关键在于把这些约束条件转化为不等式条件，化为不等式后有些时候发现不完整（就是计数里漏的情况），所以只需要写成判断所有约束条件同时满足即可。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/e0d325c8b2a9b946acff002b545372ac.png)

