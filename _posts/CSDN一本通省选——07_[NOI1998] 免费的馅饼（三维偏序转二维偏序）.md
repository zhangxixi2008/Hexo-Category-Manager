---
title: '[NOI1998] 免费的馅饼（三维偏序转二维偏序）'
tags:
  - 二维偏序
categories:
  - OI（高中）
  - 2024秋一本通省选篇题目选做
abbrlink: 42ff4d6f
date: 2024-09-05 18:41:16
updated: 2024-09-05 18:41:16
---

# [NOI1998] 免费的馅饼（三维偏序转二维偏序）

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/141938125>**


[https://www.luogu.com.cn/problem/P7302](https://www.luogu.com.cn/problem/P7302) 

接完 $i$ 能去接 $j$ 的充要条件是什么？

1. $t_i\le t_j$

2. $|p_i-p_j|\le 2(t_j-t_i)$

绝对值的套路就是拆掉

1. $p_i+2t_i\le p_j+2t_j$

2. $2t_i-p_i\le 2t_j-p_j$

此时是一个三维偏序问题，我们可以直接cdq。但我们考虑把 $2,3$ 式相加：

$4t_i\le 4t_j$ ，发现 $1$ 条件满足了。变成二维偏序问题

```cpp
#include<bits/stdc++.h>
using namespace std;
#ifdef LOCAL
 #define debug(...) fprintf(stdout, ##__VA_ARGS__)
 #define debag(...) fprintf(stderr, ##__VA_ARGS__)
#else
 #define debug(...) void(0)
 #define debag(...) void(0)
#endif
#define int long long
inline int read(){int x=0,f=1;char ch=getchar();
while(ch<'0'||ch>'9'){if(ch=='-')f=-1;
ch=getchar();}while(ch>='0'&&ch<='9'){x=(x<<1)+
(x<<3)+(ch^48);ch=getchar();}return x*f;}
#define Z(x) (x)*(x)
#define pb push_back
#define fi first
#define se second
//#define M
//#define mo
#define N 200010
struct node {
	int a, b, w; 
}a[N];
int n, m, i, j, k, T;
int b[N], t, p, w, ans; 

bool cmp(node x, node y) {
	if(x.a == y.a) return x.b < y.b; 
	return x.a < y.a; 
}

struct Binary_tree {
	int cnt[N]; 
	void add(int x, int k) {
		while(x < N) cnt[x] = max(cnt[x], k), x += x & -x; 
	}
	int qry(int x) {
		int ans = 0; 
		while(x) ans = max(ans, cnt[x]), x -= x & -x; 
		return ans; 
	}
}Bin;

signed main()
{
	#ifdef LOCAL
	  freopen("in.txt", "r", stdin);
	  freopen("out.txt", "w", stdout);
	#endif
//	srand(time(NULL));
//	T = read();
//	while(T--) {
//
//	}
	n = read(); n = read(); 
	for(i = 1; i <= n; ++i) {
		t = 2 * read(); p = read(); w = read(); 
		a[i].a = t + p; a[i].b = t - p; a[i].w = w; //a[i].t = read();  
		b[i] = t - p; 
		debug("[%lld %lld] ===> (%lld %lld)\n", t, p, a[i].a, a[i].b); 
	}
	sort(a + 1, a + n + 1, cmp); 
	sort(b + 1, b + n + 1); 
	for(i = 1; i <= n; ++i) a[i].b = lower_bound(b + 1, b + n + 1, a[i].b) - b; 
	for(i = 1; i <= n; ++i) {
		debug("%lld %lld | %lld\n", a[i].a, a[i].b, a[i].w); 
		k = Bin.qry(a[i].b) + a[i].w; 
		Bin.add(a[i].b, k); ans = max(ans, k); 
	}
	printf("%lld", ans); 
	return 0; 
}

```