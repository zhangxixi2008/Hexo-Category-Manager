---
title: 分治NTT/在线卷积
tags:
  - 算法
  - 分治NTT
  - NTT
  - 在线卷积
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: c6606ea8
date: 2023-09-04 15:22:33
updated: 2023-09-04 15:22:33
---

# 分治NTT/在线卷积

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132670095>**


[https://www.luogu.com.cn/problem/P4721](https://www.luogu.com.cn/problem/P4721) 

已知 $g$ ，求 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/4d6f745ddce66c913476bc91d79d165a.png)

考虑分治，现在在 $[l,r]$ ，先计算 $[l, mid]$ ，然后计算 $[l, mid]$ 对 $[mid+1,r]$ 的贡献。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/e77a22ddebbcfec0755ff221892a9c53.png)

计算左对右的贡献，就把左边的 $f$ 拿出来，乘上 $g$ ，贡献到右边的 $f$ 里面。

和普通dp的计算类似，只不过贡献变成了NTT而已。

```cpp
void solve(int l, int r, int logn) {  //[l, r]
	if(!logn) return ; 
	int mid=(l+r)>>1; 
	solve(l, mid, logn-1); 
	int i, j; 
	for(i=0, j=l; j<=mid; ++i, ++j) a[i]=f[j]; // 取出左边的f
	for(; i<=(1<<logn); ++i) a[i]=0; 
	for(i=0; i<=(1<<logn); ++i) b[i]=g[i]; //拿出g
	revese(r-l+1, logn); 
	NTT(a, r-l+1, 1); NTT(b, r-l+1, 1); 
	for(i=0; i<r-l+1; ++i) a[i]=a[i]*b[i]%mo; //计算f*g
	NTT(a, r-l+1, -1); 
	for(i=mid+1, j=mid-l+1; i<=r; ++i, ++j) 
		f[i]=(f[i]+a[j])%mo; //贡献到右边
	solve(mid+1, r, logn-1); 	
}

```