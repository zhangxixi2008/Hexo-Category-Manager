---
title: 多项式求逆
tags:
  - 多项式
  - NTT
  - 多项式求逆
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: ba6f6651
date: 2023-08-31 22:21:02
updated: 2023-08-31 22:21:02
---

# 多项式求逆

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132612478>**


![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/713c545994786fcefb45642779e50b51.png)

已知 $F$ ，求 $G$ 

考虑倍增
$F(x) * H(x) \equiv 1 \pmod{x^{n/2}}$ 

$F(x) * G(x) \equiv 1 \pmod{x^{n/2}}$ 

假设 $H$ 已知，求G

做差可得： $H-G\equiv 0(x^{n/2})$ 

因为要变成 $x^n$ ，所以两边平方

对于 $H^2-2HG+G^2$ 化简，直接乘 $F$ 

最后可以推出： $G=2H-FH^2$ ，递归然后NTT即可

```cpp
void Inv(int *F, int *G, int n) {
	if(n==1) {
		G[0]=pw(F[0], mo-2); //只有一项直接取逆元 
		return ; 
	}
	Inv(F, G, (n+1)>>1); 
	m=n; l=0; 
	for(n=1; n<(m<<1); n<<=1) ++l; //建议弄到2*m 
	for(i=0; i<n; ++i) r[i]=((r[i>>1]>>1) | ((i&1)<<l-1)); 
	for(i=0; i<m; ++i) c[i]=F[i]; 
	for(i=m; i<n; ++i) c[i]=0; //记得清0 
	NTT(c, 1, n); NTT(G, 1, n); 
	for(i=0; i<n; ++i) G[i]=Mod(2*G[i]%mo-c[i]*G[i]%mo*G[i]%mo); 
	NTT(G, -1, n); 
	for(i=m; i<n; ++i) G[i]=0; //记得清0 
}
```

注：

对于 $n=5$ 的多项式完全输出应该是这样的：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/f1af9c149ecef3912719c2385d8d5b0e.png)

