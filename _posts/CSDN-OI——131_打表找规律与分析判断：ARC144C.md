---
title: 打表找规律与分析判断：ARC144C
tags:
  - 打表
  - 贪心
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 375e1c63
date: 2023-10-06 11:09:38
updated: 2023-10-06 11:09:38
---

# 打表找规律与分析判断：ARC144C

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133607035>**


[https://atcoder.jp/contests/arc144/tasks/arc144_c?lang=en](https://atcoder.jp/contests/arc144/tasks/arc144_c?lang=en) 

一开始我猜的结论是前后 $k$ 个预处理，中间贪心。

通过打表：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/2a68f188a71d055fb42aaa2ab74c573c.png)

可以发现是前面 $2k$ 连续块直接暴配，最后一段再用我想的贪心。

究其原因，其实是我们本质上代表着只要大于 $2k+1$ 就必然有解。所以这样构造必然是对的。

至于直接贪心为何不对，待补坑