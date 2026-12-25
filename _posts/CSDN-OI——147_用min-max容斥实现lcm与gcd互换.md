---
title: 用min-max容斥实现lcm与gcd互换
tags:
  - min-max容斥
  - 容斥
  - gcd与lcm
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 4b96d7a4
date: 2023-10-09 11:53:28
updated: 2023-10-09 11:53:28
---

# 用min-max容斥实现lcm与gcd互换

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133698576>**


lcm本质是每个质因子质数取max，gcd是每个质因子质数取min

然后我们就可以直接套min-max容斥：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/1d41df702d96bab8bd4630828eb469d1.png)

