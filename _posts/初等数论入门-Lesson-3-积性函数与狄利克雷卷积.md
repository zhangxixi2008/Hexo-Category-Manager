---
title: 初等数论入门 Lesson 3 积性函数与狄利克雷卷积
tags:
  - 数论
  - 积性函数
  - 狄利克雷卷积
  - 欧拉函数
  - 约束个数函数
  - 莫比乌斯函数
  - 完全积性函数
categories:
  - Math
  - Self Study
  - 初等数论
abbrlink: 2292578103
date: 2026-07-04T18:50:26.000Z
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260704141356202.png
---
# 初等数论入门 Lesson 3 积性函数与狄利克雷卷积

## 积性函数

Multiplicative Function

- 积性函数定义：

  $$
  f(1)=1, \\
  \forall a,b\;\gcd(a,b)=1 \Rightarrow f(ab)=f(a)f(b)
  $$

- 完全积性函数（Completely Multiplicative Function）：

$$
f(1)=1\\
f(ab)=f(a)f(b)
$$

一些基础的函数（注意区分）：

- 常值函数：$1(n)=1$
- 恒等函数：$\text{id}(n)=n$
- 单位函数：$\varepsilon(n)=\left[n=1\right]$

## 约数个数 τ(n) 与约数和 σ(n)

记：

$$n = p_1^{k_1} p_2^{k_2} \cdots p_r^{k_r},\quad p_i \text{为互异素数},\ k_i \ge 1$$

约数个数 $\tau(n)$

$$\boxed{\tau(n)=\prod_{i=1}^r(k_i+1)}$$

约数函数和 $\sigma(n)$
$$
\begin{align*}
\sigma(n) &= \sum_{d\mid n} d \\
          &= \prod_{i=1}^r \big(1 + p_i + p_i^2 + \dots + p_i^{k_i}\big) \\
          &= \boxed{\prod_{i=1}^r \dfrac{p_i^{k_i+1} - 1}{p_i - 1}}
\end{align*}
$$
二者均为**积性函数**，但并非完全积性函数。

##  欧拉函数 φ(n)

$\varphi(n)$ 表示 **不超过 $n$ 且与 $n$ 互素的数的个数**。

求解：

1. 对于 $\varphi(p^k)$

$$\boxed{\varphi(p^k)=p^k-p^{k-1}=p^k\left(1-\dfrac 1 p\right)}$$

2. 根据积性：

$$
\forall m,n\;\gcd(n,m)=1\\
\boxed{\varphi(mn)=\varphi(n)\varphi(n)}
$$

> 积性证明：
>
> 由中国剩余定理：
> $$
> \begin{cases}
> a \equiv x \pmod{m} \\
> a \equiv y \pmod{n}
> \end{cases}
> \quad (\gcd(x, m) = 1, \gcd(y, n) = 1)
> $$
> 在模 $mn$ 下有唯一解 $a$
>
> 因此 $\varphi(mn)$ 的解的几何就位 $\varphi(m)\times \varphi(n)$

3. 通项公式

$$
\begin{align*}
\varphi(n) &= \prod_{i=1}^{r} \varphi(p_i^{k_i}) \\
&= \prod_{i=1}^{r} p_i^{k_i} \left(1 - \frac{1}{p_i}\right) \\
&= \boxed{n \prod_{i=1}^{r} \left(1 - \frac{1}{p_i}\right)}
\end{align*}
$$

$\varphi(n)$ 是积性函数，但不是完全积性函数

## 莫比乌斯函数 μ(n) 

定义：

$$ \boxed{ \mu(n)= \begin{cases} 1, & n=1 \\ (-1)^r, & k_1=k_2=\cdots=k_r=1 \ (\text{即 }n\text{ 为 }r\text{ 个互异素数之积}) \\ 0, & \text{存在 }k_i\ge 2 \ (\text{即 }n\text{ 含平方因子}) \end{cases} } $$

具体的：

- $\mu(1)=1$
- $\mu(p)=-1,\mu(pq)=+1(p\ne q)$
- $\mu(p^2)=0$

> 积性证明：
>
> 1. 二者有一个平方因子，则二者均为0
> 2. 若均无平方因子，又 $\gcd(a,b)=1$，所以素因子个数相加

重要性质

$$
\sum_{d\mid n}\mu(d)= \begin{cases} 1, & n=1 \\ 0, & n>1 \end{cases} \iff \boxed{\mu * 1 = \varepsilon}
$$

## 狄利克雷卷积

Dirichlet Convolution

定义：
$$
\boxed{(f*g)(n)=\sum_{d\mid n}f(d)g\left(\dfrac n d\right)}
$$

在狄利克雷卷积中的“1”为卷积单位元 $\varepsilon(n)$

$$ \varepsilon(n)= \begin{cases} 1, & n=1 \\ 0, & n>1 \end{cases} $$

这个称为**单位函数**

我们有：

$$\boxed{f*\varepsilon=\varepsilon * f=f}$$

一些常见的卷积：
$$
\mu * 1 = \varepsilon \\
\varphi * 1=\text{id}\\
1*1=\tau\\
\text{id}*1=\sigma
$$
由 $\mu * 1=\varepsilon$ 可知：

$$\boxed{1^{-1}=\mu}$$

