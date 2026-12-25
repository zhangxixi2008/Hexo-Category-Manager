---
title: 遍历bitset中的1：_Find_first和_Find_next
tags:
  - c++
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 1574ba88
date: 2023-08-14 19:11:21
updated: 2023-08-14 19:11:21
---

# 遍历bitset中的1：_Find_first和_Find_next

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132282353>**


```cpp
bitset<N> a;
for(int v=a._Find_first();v!=a.size();v=a._Find_next(v)){
	pre[v]=u,vis[v]=1,q.push(v);
}
```

注意返回的 $v$ 是 **位数** 