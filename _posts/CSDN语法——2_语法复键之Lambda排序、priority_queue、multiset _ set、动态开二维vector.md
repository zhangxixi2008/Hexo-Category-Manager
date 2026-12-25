---
title: 语法复键之Lambda排序、priority_queue、multiset / set、动态开二维vector
tags:
  - priority_queue
  - lambda
  - 排序
  - 优先队列
  - set
categories:
  - ACM
  - 高考复键
  - 语法
abbrlink: 77aa5950
date: 2026-06-18T12:59:26.000Z
updated: 2026-06-18T12:59:26.000Z
---

# 语法复键之Lambda排序、priority_queue、multiset / set、动态开二维vector

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/162002963>**


### 使用Lambda实现sort排序

```cpp
sort(a + 1, a + n + 1, [] (node &x, node &y) {return x.v > y.v; }); 
```

### Priority_queue

```cpp
priority_queue<int, vector<int>, greater<int> >q; //小根堆
q.push(x); //塞入
y = q.top(); //读取，不用指针
q.pop(); //丢
```

### 动态开二维vector

```cpp
vector<vector<int>> a(n + 10, vector<int>(m + 10, 0)); 
```

### multiset / set

```cpp
multiset<int>s; 
s.insert(5); 
s.erase(5); //删除所有元素
auto it = s.find(5);
if(it != s.end()) s.erase(it); //删除单个元素
s.count(5); 
auto itl = s.lower_bound(5); // >=5
auto it2 = s.upper_bound(5); // 》5
s.clear(); 
s.size(); 
 
```
