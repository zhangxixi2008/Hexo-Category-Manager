---
title: 《具体数学》Lesson 2 SUMS | Study Note（1）
abbrlink: 4257649377
date: 2026-07-16T11:25:06.000Z
tags:
  - 数学
  - Summation
  - Harmonic number
  - Perturbation method
  - Chebyshev's monotonic inequality
categories:
  - Math
  - Self Study
  - 具体数学
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260716112446879.png
---


# 《具体数学》Lesson 2 SUMS | Study Note（1）

## Summation factor

To solve this equation :
$$
a_nT_n=b_nT_{n-1}+c_n
$$
 We have to construct $s_n$ that satisfied : $s_nb_n=s_{n-1}a_{n-1}$ (1). And in here, **$s_n$ is the summation factor**. 

so if we define $S_n=s_na_nT_n$. And when we multiple $s_n$, thus the original expression becomes : 
$$
S_n=S_{n-1}+s_nc_n
$$
This can be solved easily. 

Yet how can we find $s_n$ ? 

From the definiton (1), we know that $s_n=s_{n-1}\cdot \dfrac {a_{n-1}}{b_n}$, therefore : 
$$
s_n=k\cdot \dfrac{a_{n-1}a_{n-2}\cdots a_1}{b_nb_{n-1}\cdots b_2}
$$

## Harmonic number 

Definition :
$$
H_n = \sum_{k=1}^n\dfrac 1 k
$$
The summation of harmonic number : 
$$
\sum_{0 \le k < n}H_k=nH_k-n
$$

> Proof : 
>
> $$
> \begin{align*}
> \sum_{0 \le k \le n} \sum_{1 \le i \le k} \frac{1}{i}
> &= \sum_{i=1}^{n} \sum_{k=i}^{n-1} \frac{1}{i} \\
> &= \sum_{i=1}^{n} \frac{n-i}{i} = \sum_{i=1}^{n} \left( \frac{n}{i} - 1 \right) \\
> &= n \sum_{i=1}^{n} \frac{1}{i} - n = n H_n - n
> \end{align*}
> $$
>
> The methods are multiple, any ways you choose can get the answer easily. 

In fact, the most interesting feature of this problem is that when we arrange the numbers in a grid : 

![](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260716112446879.png)

Summing the numbers along rows or columns proves difficult, yet calculating along the diagnonals is straightforward. 

## Perturbation method

Suppose we are given the sequence term $a_n$, and we aim to compute its partial sum $S_n$, defined as: 
$$
S_n=\sum_{k=0}^na_k
$$
Adding $a_{n+1}$ to both sides,  we derive the following identity step by step : 
$$
S_n+a_{n+1}=a_0+\sum_{k=0}^na_{k+1}
$$
If we possess a recurrence relationship linking $a_k$ and $a_{k+1}$, the summation $\sum_{k=0}^na_{k+1}$ may be rewritten directly in terms of $S_n$. 

Take the geometric partial sum as an example : $S_n=\sum_{0\le k\le n}cx^k$

We obtain the equation : 
$$
S_n+cx^{n+1}=c+xS_n
$$
This is a linear equation containing only the unknown $S_n$

## Chebyshev's monotonic inequality

$$
\left( \sum_{k=1}^n a_k \right) \left( \sum_{k=1}^n b_k \right)
= n \sum_{k=1}^n a_k b_k
- \sum_{1 \le j < k \le n} (a_k - a_j)(b_k - b_j)
$$

Therefore, if $a_1 \le \dots \le a_n,\ b_1 \le \dots \le b_n$，we have：

$$
\left( \sum_{k=1}^n a_k \right) \left( \sum_{k=1}^n b_k \right)
\le n \sum_{k=1}^n a_k b_k
$$

This is called the **Chebyshev's monitonic inequality**

---

But how can we get the first equation ? 

Define the sum : 

$$
S = \sum_{1 \le j < k \le n} (a_k - a_j)(b_k - b_j)
$$

Swap indices $j$ and $k$:

$$
\begin{aligned}
S &= \sum_{1 \le k < j \le n} (a_j - a_k)(b_j - b_k) \\
&= \sum_{1 \le k < j \le n} (a_k - a_j)(b_k - b_j)
\end{aligned}
$$

Therefore:

$$
2S = \sum_{1 \le j,k \le n} (a_j - a_k)(b_j - b_k) - \sum_{1 \le j = k \le n} (a_j - a_k)(b_j - b_k)
$$

The second term is $0$.

The first term is:
$$
\sum_{1\le j,k\le n} a_j b_j
$$

$$
2n\sum_{1\le k\le n} a_k b_k - 2\left(\sum_{k=1}^n a_k\right)\left(\sum_{k=1}^n b_k\right)
$$

## *Draft

This is my first draft of these notes. I used AI to refine it, and I rewrote the whole thing by hand  to practice and improve my English. 

<img src="https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260716112446880.png" alt="image-20260716110755192" style="zoom:25%;" /> 

