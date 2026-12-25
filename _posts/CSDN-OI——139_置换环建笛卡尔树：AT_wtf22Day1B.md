---
title: 置换环建笛卡尔树：AT_wtf22Day1B
tags:
  - 置换环
  - 排列
  - 笛卡尔树
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: f8b0c526
date: 2023-10-07 16:36:24
updated: 2023-10-07 16:36:24
---

# 置换环建笛卡尔树：AT_wtf22Day1B

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133644610>**


[https://atcoder.jp/contests/wtf22-day1/tasks/wtf22_day1_b?lang=en](https://atcoder.jp/contests/wtf22-day1/tasks/wtf22_day1_b?lang=en) 

置换环是用值连位

首先肯定要分成每个置换环，每个置换环操作次数只能是 $size-1$ （置换环性质）

我们考虑置换环任意一次操作，会划分成两个小置换环，且他们都是连续段

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/d27c769e1225584c4c61a9f1c76591c3.png)

考虑把环拉成一条链，两个位置交换就会划分成两个子区间（头尾再重新连在一起）

为了使结果合法（这里只的是能还原成排列），我们只能在这个子区间递归下去。

我们考虑这种情况，能够巧妙利用题目=的性质。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/ea3ac38bd3614539818958fc515c1a3b.png)

我们可以在左右跳来跳去

考虑回之前区间的限制，似乎建笛卡尔树能很好利用这堆性质

建好之后向上必然是更小，向下必然更大。我们进行中序遍历必然可以