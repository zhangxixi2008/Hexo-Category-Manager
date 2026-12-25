---
title: 【CF474D Flowers】题解
tags:
  - DP
  - 计数DP
  - 算法
  - 前缀和
categories:
  - OI（初中）
  - 2021-2022赛季
abbrlink: b9bebae7
date: 2022-04-28 09:38:00
updated: 2022-04-28 09:38:00
---
> **本文搬运自本人初中博客园博客，若图片加载不出来，可到原文查看：<https://www.cnblogs.com/zhangtingxi/p/16203821.html>**

## [题目链接](https://www.luogu.com.cn/problem/CF474D)
## 题目
We saw the little game Marmot made for Mole&#039;s lunch. Now it&#039;s Marmot&#039;s dinner time and, as we all know, Marmot eats flowers. At every dinner he eats some red and white flowers. Therefore a dinner can be represented as a sequence of several flowers, some of them white and some of them red.

But, for a dinner to be tasty, there is a rule: Marmot wants to eat white flowers only in groups of size $ k $ .

Now Marmot wonders in how many ways he can eat between $ a $ and $ b $ flowers. As the number of ways could be very large, print it modulo $ 1000000007 $ ( $ 10^{9}+7 $ ).


给定正整数 $k$。称一个 $01$ 字符串是好的当且仅当其可以通过把**连续** $k$ 个 $1$ **全部改成** $0$ 来达到全为 $0$，例如 $k=2$ 时，`000`，`0110`，`110110` 是好的而 `010`，`101` 不是好的。

多次询问，每次给定 $l,r$，询问长度在 $[l,r]$ 内的 $01$ 字符串有多少个是好的。由于结果可能过大，答案对 $10^9+7$ 取模。

## 思路
设 $dp_i$ 代表长度为 $i$ 的字符串的方案数，分两种情况讨论：

1. 这格**不放**，$dp_i=dp_{i-1}$.
2. 这格**放**，则 $[i-k+1, i]$ 区间全部得放，所以 $dp_i=dp_{i-k}$.

综上：

$$dp_i=dp_{i-1}+dp_{i-k}$$

然后现在要求 $[l, r]$ 区间，对 $dp$ 数组作前缀和 $s$，答案为 $s_r-s_{l-1}$.

时间复杂度 $O(n)$.

## Code
```cpp
// Problem: CF474D Flowers
// Contest: Luogu
// URL: https://www.luogu.com.cn/problem/CF474D
// Memory Limit: 250 MB
// Time Limit: 1500 ms

#include<bits/stdc++.h>
using namespace std;
#define int long long
inline int read(){int x=0,f=1;char ch=getchar();
while(ch<'0'||ch>'9'){if(ch=='-')f=-1;
ch=getchar();}while(ch>='0'&&ch<='9'){x=(x<<1)+
(x<<3)+(ch^48);ch=getchar();}return x*f;}
#define N 100010
//#define M
#define mo 1000000007
int n, m, i, j, k, T; 
int dp[N], s[N], l, r; 

signed main()
{
//	freopen("tiaoshi.in","r",stdin);
//	freopen("tiaoshi.out","w",stdout);
	T=read(); k=read(); 
	dp[0]=1; 
	for(i=1; i<=N-10; ++i)
	{
		dp[i]=dp[i-1]+(i<k ? 0 :dp[i-k]); 
		// printf("%lld\n", dp[i]); 
		s[i]=s[i-1]+dp[i]; 
		dp[i]%=mo; s[i]%=mo; 
	}
	while(T--)
	{
		l=read(); r=read(); 
		printf("%lld\n", ((s[r]-s[l-1])%mo+mo)%mo); 
	}
	return 0;
}

```

## 总结
经典dp+前缀和。

一开始想的是要记录末尾连续多少个1，然后发现太麻烦。

然后想着要记录末尾是0或1，更奇怪。

后来发现只需要讨论1还是0即可。