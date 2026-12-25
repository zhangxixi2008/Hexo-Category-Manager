---
title: 欧拉函数 简单题
tags:
  - 欧拉函数
categories:
  - OI（高中）
  - 2024秋一本通省选篇题目选做
abbrlink: a6c188d6
date: 2024-09-24 13:47:38
updated: 2024-09-24 13:47:38
---

# 欧拉函数 简单题

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/142256434>**


$\varphi(n)$ 表示 $n$ 以内和 $n$ 互质的数的个数

- 若 $n$ 为质数 $\varphi(n)=n-1$

- $\varphi(p^k)=p^k-p^{k-1}=p^k(p-1)$

- $\varphi(n)$ 为积性函数，也就是若 $a,b$ 互质，则 $\varphi(ab)=\varphi(a)\varphi(b)$

- $\sum_{d|n}\varphi(d)=n$

- 欧拉定理：若 $a,m(m\ge 2)$ 互质， $a^{\varphi(m)}\equiv 1\pmod m$

- 费马小定理：欧拉定理特殊形式，在 $m$ 为质数时， $a^{m-1}\equiv 1\pmod m$

### T1

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/daf4c1e9361d4ac69f725b5106e21a01.png)

设 $f(n)$ 为 $n$ 的因数个数，答案就是 $n-\varphi(n)-f(n)+1$ 

加1时因为1被算了2次

### T2

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/c76f84b1d3bc485bb4f320da40397286.png)

考虑一个位置被看到，则有 $\gcd(x,y)=1$ 。对于一个定的 $y$ ，合法 $x$ 数就是 $\varphi(y)$ 

### T3

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/0ec6781ad92847068ff6c21ddf377b7b.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/e46e10b692be47fa9eb9168fc59fc23d.png)

易发现一个数如果含有一个因子属于 $[2,m]$ ，则不合法。而且我们可以缩小范围，不能包含 $[2,m]$ 内的质因子，设为 $\{p\}$ 。

类比欧拉函数计算公式，答案即为 $n!\prod_{i=1}^n(1-\dfrac 1{p_i})$ 

### T4

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/6f052b7ef5a6499b83f7b34a1870f8d2.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/9c8a5f4e54b64c428570856f8054dd7a.png)

容易发现我们把一个 $a$ ，当成两个 $p_1,p_2$ 的 $a$ 来计算，是不影响的。

然后根据欧拉函数的积性，我们把所有质数分开来算是不影响的，现在等价于求 $\sum_{i_1|p^{c_1}}\sum_{i_2|p^{c_2}}\sum_{i_3|p^{c_3}}\dots \varphi(\prod i)$ 

显然，只要里面那个prod非0，那么其实就等价于他们的积成 $\dfrac {p-1}p$ ，因此相互之间独立，直接乘起来即可

答案即为：

$$
\prod_p(\frac{(p-1)(\prod_i \sum_{j=0}^ip^i-1)}p+1)
$$

## 拓展欧拉定理

$$
a^b\equiv a^{b\bmod \varphi(p)+\varphi(p)}\pmod p
$$

其中，若 $a,p$ 互质，则

$$
a^b\equiv a^{b\bmod \varphi(p)}
$$

（这个直接用欧拉定理就可以证明了）

我们发现对于 $b\bmod \varphi(p)$ 的样子，一定形如一种混循环：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/d924dad940b343aea93f8edab35de1bd.png)

如果我们不加 $\varphi(p)$ ，我们就可能无法进入的循环里，所以我们要多加一个 $\varphi(p)$ 来保证进入圈内从而保证正确性。

需要注意的是，在 $b<\varphi(p)$ 时，我们指数项不应该加上 $\varphi(p)$ ，以下是一组反例 $a=2,p=4,b=1$ 。

### T5

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/30923a42fd694c6da59a7e2502fc1c6c.png)

不妨设 $r_p=2^{2^{2^{2\dots}}}\bmod p$ ，根据扩展欧拉定理有：

$$
r_p\equiv 2^{2^{2^{2^{2\dots}}}\bmod \varphi(p)+\varphi(p)}\pmod p
$$

$$
r_p\equiv 2^{2_{\varphi(p)}+\varphi(p)}\pmod p
$$

递归解决即可