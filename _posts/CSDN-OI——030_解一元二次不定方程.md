---
title: 解一元二次不定方程
tags:
  - 算法
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 90b99e5f
date: 2023-08-19 22:52:30
updated: 2023-08-19 22:52:30
---

# 解一元二次不定方程

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132385405>**


[https://www.luogu.com.cn/problem/P5656](https://www.luogu.com.cn/problem/P5656) 

求解：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260703095345517.png)

1. 有解 **充要** 条件：令 $d=\gcd(a,b),c\bmod d=0$

2. exgcd，背吧

```cpp
int exgcd(int a, int b, int &x, int &y) {
	int d=a; 
	if(b==0) x=1, y=0; 
	else {
		d=exgcd(b, a%b, y, x); 
		y-=a/b*x; 
	}
	return d; 
}

```

1. 合法解：令 $t=c/d$ ，使 $x=x\times t,y=y\times t$

2. 任意解：令 $p=b/d,q=a/d$ ，则 $x=x+kp,y=y-kq$

然后剩下就是奇怪判断了

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260703095349277.png)

### 例题：ABC315G

[https://atcoder.jp/contests/abc315/tasks/abc315_g](https://atcoder.jp/contests/abc315/tasks/abc315_g) 

给 $x,y$ 的范围变成 $[1,n]$ 

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260703095352449.png)

写的时候都不想看，反正到时候多手推，多判断，多拍拍即可

多对拍，个人感觉挺好拍的