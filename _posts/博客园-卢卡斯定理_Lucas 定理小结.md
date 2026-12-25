---
title: 卢卡斯定理Lucas 定理小结
tags:
  - 数学
  - 数论
  - 逆元
  - 质数
  - 组合
  - Lucas / 卢卡斯定理
  - 计数类
  - 阶乘
  - 快速幂
  - 组合数学
categories:
  - OI（初中）
  - 2021-2022赛季
abbrlink: fa10ae4f
date: 2021-12-07 09:47:00
updated: 2021-12-07 09:47:00
---
> **本文搬运自本人初中博客园博客，若图片加载不出来，可到原文查看：<https://www.cnblogs.com/zhangtingxi/p/15657340.html>**

## Lacus
求：

$$\Large C_m^n~mod ~p$$

则：

$$\Large C_m^n~mod~p=C_{\frac{m}{p}}^{\frac{n}{p}} \times C_{m~mod~p}^{n~mod~p}~mod~p$$

由于 $C_{m~mod~p}^{n~mod~p}$ 上下两项都比 $p$ 小，可以直接套组合数公式。

而前面 $C_{\frac{m}{p}}^{\frac{n}{p}}$ 可以继续套lucas求解。

证明懒得写。

## Code:
```cpp
int lucas(int m, int n)
{
	if(m==0) return 1; 
	return lucas(m/p, n/p)*C(m%p, n%p)%p; 
}
``` 