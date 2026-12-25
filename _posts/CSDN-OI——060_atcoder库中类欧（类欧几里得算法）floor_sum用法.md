---
title: atcoder库中类欧（类欧几里得算法）floor_sum用法
tags:
  - 算法
  - atcoder库
  - 库
  - 类欧
  - floor_sum
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: ca5ec974
date: 2023-09-05 22:11:16
updated: 2023-09-05 22:11:16
---

# atcoder库中类欧（类欧几里得算法）floor_sum用法

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132701473>**


[https://atcoder.jp/contests/practice2/tasks/practice2_c](https://atcoder.jp/contests/practice2/tasks/practice2_c) 

求 $\sum_{i = 0}^{N - 1} floor((A \times i + B) / m)$ 

直接使用即可：

```cpp
ans=floor_sum(n, m, A, B); //注意顺序
```