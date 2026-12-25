---
title: 枚举gcd+启发式合并：GYM102832K
tags:
  - gcd
  - 启发式合并
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: cf3069cb
date: 2023-10-13 11:49:02
updated: 2023-10-13 11:49:02
---

# 枚举gcd+启发式合并：GYM102832K

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133807724>**


[https://codeforces.com/gym/102832/problem/K](https://codeforces.com/gym/102832/problem/K) 

首先从值域上预处理，对数不会很多。

场上想的是建树然后启发式合并。

---

但发现合并这个过程直接用类似并查集的启发式合并即可

预处理方面先枚举gcd， 再枚举x可以做到两个log