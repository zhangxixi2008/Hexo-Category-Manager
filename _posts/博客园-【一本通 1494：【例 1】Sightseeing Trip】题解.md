---
title: 【一本通 1494：【例 1】Sightseeing Trip】题解
tags:
  - 图论
  - 最短路
  - FLoyd
  - 最小环
categories:
  - OI（初中）
  - 2021-2022赛季
abbrlink: 17ee3e2a
date: 2022-05-10 10:06:00
updated: 2022-05-10 10:06:00
---
> **本文搬运自本人初中博客园博客，若图片加载不出来，可到原文查看：<https://www.cnblogs.com/zhangtingxi/p/16254702.html>**

## [题目链接](http://ybt.ssoier.cn:8088/problem_show.php?pid=1494)
## 题目
原题来自：CEOI 1999

给定一张无向图，求图中一个至少包含 3 个点的环，环上的节点不重复，并且环上的边的长度之和最小。该问题称为无向图的最小环问题。在本题中，你需要输出最小环的方案，若最小环不唯一，输出任意一个均可。若无解，输出 No solution.。图的节点数不超过 100。

![image](https://img2022.cnblogs.com/blog/2303786/202205/2303786-20220510175403758-1001015.png)

## 思路
先不管方案，就是一个**无向图求最小环**问题。

那就是一个floyd，每一次把 $k$ 作为中转点前，先去统计与 $k$ **直接相接**的两个点 $i,j$ 的最短路 $f_{i, j}$，如下图，此时的环为：$d_{i,k}+f_{i,j}+d_{k, j}$。

![image](https://img2022.cnblogs.com/blog/2303786/202205/2303786-20220510180301715-143776048.png)


然后就是求方案，我们可以**再做一边floyd**。

每次求 $f_{i,j}$ 的过程中记录 $p_{i,j}=k$，$k$ 代表中转点。

然后假如此时存在环的长度**等于最小环的长度**，说明这就是最小环。

然后**递归**输出方案即可。

## Code
```cpp
// Problem: P6175 无向图的最小环问题
// Contest: Luogu
// URL: https://www.luogu.com.cn/problem/P6175
// Memory Limit: 125 MB
// Time Limit: 1000 ms
// 
// Powered by CP Editor (https://cpeditor.org)

#include<bits/stdc++.h>
using namespace std;
#define int long long
inline int read(){int x=0,f=1;char ch=getchar();
while(ch<'0'||ch>'9'){if(ch=='-')f=-1;
ch=getchar();}while(ch>='0'&&ch<='9'){x=(x<<1)+
(x<<3)+(ch^48);ch=getchar();}return x*f;}
//#define mo
#define N 510
#define M 500010
int n, m, i, j, k; 
int f[N][N], ans, u, v, w, d[N][N], p[N][N]; 
int numx, numy, num; 

void dfs(int i, int j)
{
	if(!p[i][j]) printf("%lld ", j); 
	else
	{
		dfs(i, p[i][j]); 
		dfs(p[i][j], j); 
	}
}

signed main()
{
//	freopen("tiaoshi.in","r",stdin);
//	freopen("tiaoshi.out","w",stdout);
	n=read(); m=read(); 
	memset(d, 9, sizeof(d)); ans=d[0][0]; 
	for(i=1; i<=n; ++i) d[i][i]=0; 
	for(i=1; i<=m; ++i)
	{
		u=read(); v=read(); w=read(); 
		d[u][v]=d[v][u]=min(d[u][v], w); 
		// a[i].u=u; a[i].v=v; a[i].w=w; 
	}
	memcpy(f, d, sizeof(f)); 
	for(k=1; k<=n; ++k)
	{
		for(i=1; i<=n; ++i)
			for(j=1; j<=n; ++j)
			{
				if(i==j || i==k || j==k) continue; 
				ans=min(ans, d[i][k]+d[k][j]+f[i][j]); 
			}
		for(i=1; i<=n; ++i)
			for(j=1; j<=n; ++j)
				f[i][j]=min(f[i][j], f[i][k]+f[k][j]); 
	}
	if(ans==f[0][0]) return printf("No solution."), 0; 
	memcpy(f, d, sizeof(f)); 
	
	for(k=1; k<=n; ++k)
	{
		for(i=1; i<=n; ++i)
			for(j=1; j<=n; ++j)
			{
				if(i==j || i==k || j==k) continue; 
				if(d[i][k]+d[k][j]+f[i][j]==ans)
				{
					printf("%lld ", k, i); 
					dfs(i, j); 
					return 0; 
				}
			}
		for(i=1; i<=n; ++i)
			for(j=1; j<=n; ++j)
				if(f[i][k]+f[k][j]<f[i][j])
				{
					f[i][j]=f[i][k]+f[k][j]; 
					p[i][j]=k; 
				}
	}
	return 0;
}


```

## 总结
无向图求最小环问题是一类非常经典的问题，常见的解法是floyd。

在floyd的过程中，把每个点作为中转点前应该先统计以其为环上一点来求最小环，可以配合上图记忆。

floyd上的方案问题可以尝试记录中转点来实现。
