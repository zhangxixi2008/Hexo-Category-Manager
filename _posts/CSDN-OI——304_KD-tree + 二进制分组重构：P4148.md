---
title: KD-tree + 二进制分组重构：P4148
tags:
  - 重构
  - 二进制分组
  - kd-tree
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: bd4b2d53
date: 2023-12-27 12:38:01
updated: 2023-12-27 12:38:01
---

# KD-tree + 二进制分组重构：P4148

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135242661>**


[https://www.luogu.com.cn/problem/P4148](https://www.luogu.com.cn/problem/P4148) 

平面数点问题，空间小，可以考虑用kd-tree来解决。

只不过kd-tree是静态的，我们要支持修改，可以使用经典套路二进制分组重构。

```
pre coding at 11:19
st coding at 11:43
st bugging at 12:05
passing at 12:35
fn blogging at 12:38
```

```cpp
#include<bits/stdc++.h>
using namespace std;
#ifdef LOCAL
 #define debug(...) fprintf(stdout, ##__VA_ARGS__)
#else
 #define debug(...) void(0)
#endif
#define int long long
inline int read(){int x=0,f=1;char ch=getchar(); while(ch<'0'||
ch>'9'){if(ch=='-')f=-1;ch=getchar();}while(ch>='0'&&ch<='9'){
x=(x<<1)+(x<<3)+(ch^48);ch=getchar();}return x*f;}
int lstans; 
int Read() { int k=read(); return k^lstans; }
#define Z(x) (x)*(x)
#define pb push_back
#define fi first
#define se second
//srand(time(0));
#define N 500010
//#define M
//#define mo
void Mn(int &a, int b) { a = min(a, b); }
void Mx(int &a, int b) { a = max(a, b); }
struct node { int x[2], v; } t[N];
int n, m, i, j, k, T;
int s[N], ls[N], rs[N]; 
int mn[N][2], mx[N][2], xl, xr, yl, yr, op, ans; 
int b[N], cnt, rt[22]; 

void update(int k) {
	s[k] = s[ls[k]] + s[rs[k]] + t[k].v; 
	for(int i = 0; i <= 1; ++i) {
		mn[k][i] = mx[k][i] = t[k].x[i]; 
		if(ls[k]) Mn(mn[k][i], mn[ls[k]][i]), Mx(mx[k][i], mx[ls[k]][i]); 
		if(rs[k]) Mn(mn[k][i], mn[rs[k]][i]), Mx(mx[k][i], mx[rs[k]][i]); 
	}
//	debug("[%d %d] %d\n", t[k].x[0], t[k].x[1], s[k]); 
}

void print(int x) {
//	debug("%d[l %d r %d]\n", x, ls[x], rs[x]); 
	if(ls[x]) print(ls[x]); 
	if(rs[x]) print(rs[x]); 
}

int build(int l, int r, int o) {
	int p = (l + r + 1) >> 1; 
	nth_element(b+l, b+p, b+r+1, [o](int x, int y) { return t[x].x[o] < t[y].x[o]; }); 
	int x = b[p]; ls[x] = rs[x] = 0; 
	if(l < p) ls[x] = build(l, p-1, o^1); 
	if(r > p) rs[x] = build(p+1, r, o^1); 
	update(x); 
	return x; 
}

void append(int x) {
	if(!x) return ; 
	b[++cnt]=x; 
//	debug("append %d\n", x); 
	append(ls[x]); 
	append(rs[x]); 
}

int qry(int x) {
	if(!x) return 0; 
	if(mn[x][0] >= xl && mx[x][0] <= xr && mn[x][1] >= yl && mx[x][1] <= yr) return s[x]; 
	debug("> %d [%d %d] [%d %d] (%d) (%d)\n", x, mn[x][0], mx[x][0], mn[x][1], mx[x][1], ls[x], rs[x]); 
	if(mn[x][0] > xr || mx[x][0] < xl || mn[x][1] > yr || mx[x][1] < yl) return 0; 
	int ans = qry(ls[x]) + qry(rs[x]); 
	if(t[x].x[0] >= xl && t[x].x[0] <= xr && t[x].x[1] >= yl && t[x].x[1] <= yr) ans += t[x].v; 
	return ans; 
}

signed main()
{
	#ifdef LOCAL
	  freopen("in.txt", "r", stdin);
	  freopen("out.txt", "w", stdout);
	#endif
	T=read(); lstans=0; 
	while(1) {
		op=read(); 
		if(op == 3) return 0; 
		if(op==1) {
			++n; 
			t[n].x[0]=Read(); t[n].x[1]=Read(); t[n].v=Read(); 
			debug("Point(%d %d) %d\n", t[n].x[0], t[n].x[1], t[n].v); 
			b[cnt = 1] = n; 
			for(i=0; i<=20; ++i) {
				if(!rt[i]) { rt[i] = build(1, cnt, 0); break; }
				append(rt[i]); rt[i]=0; 
			}
//			for(i=0; i<=20; ++i) if(rt[i]) print(rt[i]); 
		}
		else {
			ans = 0; 
			xl=Read(); yl=Read(); xr=Read(); yr=Read(); 
			debug("[%d %d] [%d %d]\n", xl, xr, yl, yr); 
			for(i=0; i<=20; ++i) if(rt[i]) ans += qry(rt[i]); 
			printf("%d\n", lstans = ans); 
		}
	}

	return 0;
}


```