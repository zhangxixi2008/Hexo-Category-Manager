---
title: zkw线段树
tags:
  - 算法
  - 数据结构
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: bc52ed8a
date: 2023-08-08 22:36:52
updated: 2023-08-08 22:36:52
---

# zkw线段树

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132177887>**


启蒙题： [http://zhengruioi.com/problem/2609](http://zhengruioi.com/problem/2609) 

参考论文： [https://wenku.baidu.com/view/f27db60ee87101f69e319544.html?_wkts_=1691491614153](https://wenku.baidu.com/view/f27db60ee87101f69e319544.html?_wkts_=1691491614153) 

不用递归，通过位运算实现的线段树。（本质：线段树为一颗满二叉树）

如果值域为 $V$ ，那么zkw只能维护到 $V-2$ 的值域，所以最简单的方法就是变成 $2^{n+1}$ 

由于叶子节点占总节点数的一半，所以原序列第 $x$ 位置对应线段树 $x+M$ 

对于区间问题，一个性质，线段树访问的区间必然是前面是连续一段右节点，后面是左。

一对兄弟节点，左边末尾为0，右为1

处理时要把 $[l,r]$ 变成 $[l-1, r+1]$ ，结合下图和代码理解 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/30acb60132b85726bd9aed9f7be0ed94.png)

也就是我们一直让我们现在的 $l$ 为左节点，然后访问其右节点

单点修改，区间求min：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/c24c51454b23355b5cb7d14e95ea8fa9.png)

