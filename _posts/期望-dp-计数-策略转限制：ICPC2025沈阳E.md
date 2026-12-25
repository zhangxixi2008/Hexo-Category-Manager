---
title: 期望 + dp + 计数 + 策略转限制：ICPC2025沈阳E
abbrlink: 2315003814
date: 2026-10-16 17:02:32
tags:
  - 期望
  - DP
  - 计数
  - 贪心
categories: 
  - ACM
  - Year 1
  - XCPC
cover: https://raw.githubusercontent.com/zhangxixi2008/img/main/2026Q420261016170151912.png
---

#  期望 + dp + 计数 + 策略转限制：ICPC2025沈阳E

[Play It by Ear - Problem - QOJ.ac](https://qoj.ac/contest/2641/problem/14944)

---

令 $pos_x$ 表示编号为 $x$ 的牌在原先牌堆的位置。

设 $f_i$ 表示完成第 $i$ 步（$a_i$ 牌打出），至少需要多少步。设对于 $a_i$ 这张牌，上一次出现在 $pre_i$ 的位置，那样子有：
$$
f_i\ge f_{i-1}+1\\
f_i\ge f_{pre_i} + n + 1
$$
因为上一张牌打完之后至少要 $n$ 轮后才能回到手中，再经过一轮才能打出来。

当然，如果这张牌是第一次出现，那也必须满足：$f_i\ge pos_{a_i} - n + 1$，你要先拿到手里，然后再打出。

那么总共需要的轮数是 $f_m$。

> 这种一定能达到吗？我们考虑这个策略：
>
> 1. 如果有需要的，立刻打
> 2. 否则，打最晚需要的那一张。但至少目前手上有 $n-1$ 张，还有1张不需要的要等。因此当前打出来这张至少在 $n$ 轮后才需要，因此完全来得及。

---

我们要求 $f_m$ 的期望值，我们设为 $k$，那么我们可以先考虑对于每个 $k$ 有多少种合法的初始牌堆满足。那样子我们是能求出 $pos_i$ 的上界，而求 $pos_i$ 上界的过程相当于解很多具有有序性的不等式，我们要满足最严格的限制，那就反向跑个最长路即可（其实就是一个链状DAG上dp）

![image-20261016165658542](https://raw.githubusercontent.com/zhangxixi2008/img/main/2026Q420261016170151912.png)

考虑我们求出从 $m$ 到每个位置的最长路 $w_i$，然后假设对于牌 $x$，第一次在 $i$ 的地方出现，那就要满足：
$$
\max(0,pos_i-n + 1)\le f_i=k - w_i
$$
令 $L_i=k + n - w_i-1$ 代表 $pos_i$ 的上界，注意 $L_i$ 还要和 $2n$ 取min。

接下来就简单了，对 $L_i$ 排序，然后得到 $L_i'$，那样子期望步数小于等于 $k$ 的方案为：
$$
C(k)=\prod_{i=1}^{2n}(L_i-i+1)
$$
接下来对 $C$ 做一个差分即可。

可以发现，有效的 $k$ 的取值至多 $n+1$ 个（实际上是 $n$ 个）。$k$ 的最小有效值是 $w_0$，代入 $(k-w_0)+n-1$，也就是 $k$ 增加 $n+1$ 次之后必然达到 $2n$ 了。

还有，我们不可能每次都对 $L_i$ 排序一遍，但可以发现 $L_i$ 的顺序是不变的，所以提前排一次就行了。

时间复杂度 $O(m+n^2)$

---

```cpp
#include<bits/stdc++.h>
#include<cassert>
using namespace std;bool Mbe;
#ifdef LOCAL
 #define debug(...) fprintf(stdout, ##__VA_ARGS__)
#else
 #define debug(...) void(0)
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
#define M 200010
#define mo 998244353
#define N 200010
int pw(int a, int b) {
	int ans = 1; 
	while(b) {
		if(b & 1) ans *= a; 
		a *= a; b >>= 1; 
		ans %= mo; a %= mo; 
	}
	return ans; 
}
int pw(int a) { return pw(a, mo - 2); }
int fac[N], inv[N], ifac[N]; 
void init(int n) {
	int i; 
	for(i = fac[0] = 1; i <= n; ++i) fac[i] = fac[i-1] * i % mo; 
	ifac[n] = pw(fac[n], mo-2); 
	for(i = n - 1; i >= 0; --i) ifac[i] = ifac[i+1] * (i+1) % mo; 
    for(i = 1; i <= n; ++i) inv[i] = ifac[i] * fac[i-1] % mo; 
}
int C(int n, int m) {
	if(m > n) return 0;
	return fac[n] * ifac[m] % mo * ifac[n - m] % mo; 
}
inline void Mod(int &a) { if(a >= mo || a <= -mo) a %= mo; if(a < 0) a += mo; }
inline void Add(int &a, int b) { a += b; Mod(a); }
inline void Mul(int &a, int b) { Mod(b); a *= b; Mod(a); } 
const int iv2 = pw(2, mo - 2); 
int n, m, i, j, k, T;
int pre[M], c[M], a[M], w[M], L[M], id[M]; 
int ans, cnt, lst; 

void reset() {
	fill(a, a + m + 2, 0); 
	fill(pre, pre + 2 * n + 2, 0); 
	fill(w, w + m + 2, 0); 
	fill(c, c + 2 * n + 2, 0);
	fill(L, L + 2 * n + 2, 0); 
	fill(id, id + 2 * n + 2, 0);  
	ans = lst = cnt = 0; 
}

bool Med; signed main() {
	#ifdef LOCAL
	  freopen("in.txt", "r", stdin);
	  freopen("out.txt", "w", stdout);
	  atexit([]{fprintf(stderr,"%.lfms\n%lfMB\n",clock()*1000./CLOCKS_PER_SEC,(&Mbe-&Med)/1024./1024);});
	#endif
//	srand(time(NULL));
	init(M - 1); 
	T = read();
	while(T--) {
		n = read(); m = read(); 
		reset(); 
		for(i = 1; i <= m; ++i) 
			a[i] = read(), pre[i] = c[a[i]], c[a[i]] = i; 
		w[m + 1] = -1; 
		for(i = 1; i <= m; ++i) debug("%lld ", pre[i]); debug("\n"); 
//		for(i = 1; i <= 2 * n; ++i) debug("%lld ", c[i]); debug("\n"); 
		for(i = m; i >= 0; --i) {
			w[i] = max(w[i], w[i + 1] + 1); 
			if(pre[i]) w[pre[i]] = max(w[pre[i]], w[i] + n + 1); 
		}
		for(i = 0; i <= m; ++i) debug("%lld ", w[i]); debug("\n"); 
		k = w[0]; 
		for(i = m; i >= 1; --i) c[a[i]] = i; 
		for(i = 1; i <= 2 * n; ++i) {
			if(c[i]) L[i] = min(2 * n, k + n - 1 - w[c[i]]); 
			else L[i] = 2 * n; 
		}
		for(i = 1; i <= 2 * n; ++i) id[i] = i; 
		sort(id + 1, id + 2 * n + 1, [] (int x, int y) {
			return L[x] < L[y]; 
		}); 
		for(i = 1; i <= 2 * n; ++i) debug("%lld ", id[i]); debug("\n"); 
		for(i = 1; i <= 2 * n; ++i) debug("%lld ", L[id[i]]); debug("\n"); 
		for(k = w[0]; k <= w[0] + n + 1; ++k) {
			cnt = 1; 
			for(j = 1; j <= 2 * n; ++j) {
				i = id[j]; 
				if(c[i]) L[i] = min(2 * n, k + n - 1 - w[c[i]]); 
				else L[i] = 2 * n; 
				if(L[i] - j + 1 > 0) Mul(cnt, L[i] - j + 1); 
				else cnt = 0; 
			}
				
			debug("For %lld : %lld\n", k, cnt); 
			Add(ans, (cnt - lst) * k); 
			lst = cnt; 
		}
		Mul(ans, ifac[2 * n]); 
		printf("%lld\n", ans); 
	}

	return 0;
}




```

