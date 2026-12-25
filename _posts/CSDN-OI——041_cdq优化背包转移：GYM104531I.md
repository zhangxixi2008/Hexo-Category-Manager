---
title: cdq优化背包转移：GYM104531I
tags:
  - cdq
  - DP优化
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 8adc39ca
date: 2023-08-28 22:50:05
updated: 2023-08-28 22:50:05
---

# cdq优化背包转移：GYM104531I

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132549832>**


[https://codeforces.com/gym/104531/problem/I](https://codeforces.com/gym/104531/problem/I) 

转化部分： [关于 括号序列与问号 问题的一类处理方法](https://blog.csdn.net/zhangtingxiqwq/article/details/132548658) 

![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260708095610390.png)

发现一个区间 $[i:j]$ 合法要满足以下条件：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260708095612958.png)

最后一个很好搞。前3个就是个cdq形式。

第一个拿来排序，后面对于黑白点分别以不同的形式（数）存在。

dp类cdq中，应先dp左，再计算左对右，最后计算右，这样可以保证cdq顺序不出现问题

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260708095615261.png)

