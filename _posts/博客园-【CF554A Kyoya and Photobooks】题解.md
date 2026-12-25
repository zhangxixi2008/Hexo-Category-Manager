---
title: 【CF554A Kyoya and Photobooks】题解
tags:
  - 数学
  - 字符串
categories:
  - OI（初中）
  - 2021-2022赛季
abbrlink: fe503dd4
date: 2021-12-02 08:45:00
updated: 2021-12-02 08:45:00
---
> **本文搬运自本人初中博客园博客，若图片加载不出来，可到原文查看：<https://www.cnblogs.com/zhangtingxi/p/15634024.html>**

## [题目链接](https://www.luogu.com.cn/problem/CF554A)

暴力是肯定可以的。所以这里讲 $O(1)$。

首先不考虑重复，则有 $(|s|+1)\times 26$ 种可行方案。

然后重复的就是在一个字母的左右放和这个字母相同的字母，有 $|s|$ 种可能。

所以总共有 $(|s|+1)\times 26-|s|$ 种可能。

### Code
```cpp
// Problem: CF554A Kyoya and Photobooks
// Contest: Luogu
// URL: https://www.luogu.com.cn/problem/CF554A
// Memory Limit: 250 MB
// Time Limit: 2000 ms
// 
// Powered by CP Editor (https://cpeditor.org)

#include<bits/stdc++.h>
using namespace std;
//#define int long long
inline int read(){int x=0,f=1;char ch=getchar();
while(ch<'0'||ch>'9'){if(ch=='-')f=-1;
ch=getchar();}while(ch>='0'&&ch<='9'){x=(x<<1)+
(x<<3)+(ch^48);ch=getchar();}return x*f;}
//#define mo
//#define M
//#define M
int n, m, i, j, k; 
char s[22]; 

signed main()
{
//	freopen("tiaoshi.in","r",stdin);
//	freopen("tiaoshi.out","w",stdout);
	scanf("%s", s+1); n=strlen(s+1); 
	printf("%d", (n+1)*26-n); 
	return 0;
}

```