---
title: 匈牙利算法 in 二分图匹配
tags:
  - 图论
  - 二分图
  - 匈牙利算法
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 7231c8f1
date: 2023-08-27 00:19:11
updated: 2023-08-27 00:19:11
---

# 匈牙利算法 in 二分图匹配

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132517702>**


[https://www.luogu.com.cn/problem/P3386](https://www.luogu.com.cn/problem/P3386) 

重新看这个算法，才发现自己没有理解。

左边的点轮流匹配，看是否能匹配成功。对右边的点进行记录 **是否尝试过** 

然后有空就进，别人能退的就进

遍历左部点：
 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/8454a64b8d6972d5464cf391e8d4e098.png)

尝试匹配过程：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/4bf18b8ac8cd18b67de2c34c16f1fa90.png)

