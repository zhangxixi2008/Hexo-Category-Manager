---
title: Calculus做题简记 3 Limit
date: 2026-10-22T08:37:39.000Z
tags:
  - Limit
categories:
  - Math
  - Honors Calculus I
  - Summary
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/2026Q420261028083727055.png
---

# Calculus做题简记 3 Limit

## 目前弱项

1. **三角函数值与函数**对应经常出错，一定要认真画单位圆分析
2. **和差化积的系数**经常漏掉
3. 反证思维：这个一定要慢慢列好！$\neg(P\Rightarrow Q)\equiv P\and \neg Q$
4. 命题成立等于其逆否命题成立！所以一步步列出来。

## T1：反证法证明不连续

证明不存在 $A$ 使其连续：
$$
g(x)=\frac 1{(x-1)^2} \;\;\;(x\neq 1)\\
g(x)= A\;\;\;(x=1)\\
$$
我们考虑连续的定义是：
$$
\forall \varepsilon >0\;\exist \delta >0, \forall x : |x-a|<\delta \Rightarrow |f(x)-f(a)|<\varepsilon 
$$
证明这个命题不成立，本质是证明其：
$$
\exist \varepsilon > 0,\,\forall \delta >0,\exist x : |x-a|<\delta \and |f(x)-f(a)|\ge \varepsilon
$$
所以此时我们任取 $\varepsilon$ 即可。需要注意的是，这种情况下，$\varepsilon $ 是我们取的，而 $\delta$ 是不能随便取的。

## T2：参数不必构造，只需要证明存在即可

比如我们要证明这个不成立：
$$
|x-y| < \delta \Rightarrow |\sin(x^2) - \sin(y^2)| < 1
$$

我们不需要精心使用表达式构造一个神秘的参数，我们可以直接用这个参数表示式子，最后用数列证明这个参数存在即可。


$$
x = \sqrt{2n\pi} , \quad y = \sqrt{2n\pi + \frac{\pi}{2}}
$$

$$
\lim_{n \to \infty} |x-y| = \frac{\frac{\pi}{2}}{\sqrt{2n\pi} + \sqrt{2n\pi + \frac{\pi}{2}}} = 0
$$

$$
\therefore \exists n
$$

## T3 单调性进行Domain和Codomain的转化：反向连续

If $f(x)$ is strictly increasing

Prove : 
$$
\forall \varepsilon >0,\exist \delta,\; \forall |f(x)-f(x_0)|<\delta\\
|x-x_0|<\varepsilon
$$

---

Let $\delta = \min(f(x_0+\varepsilon)-f(x_0),f(x_0)-f(x_0-\varepsilon))$

Then: $-\delta < f(x)-f(x_0)<\delta$

We get: $f(x_0-\varepsilon)<f(x)<f(x_0+\varepsilon)$

Hence $x_0-\varepsilon <x<x_0+\varepsilon$ , which means $|x-x_0|<\varepsilon$

核心思想在这一步：

![image-20261015122637764](https://raw.githubusercontent.com/zhangxixi2008/img/main/2026Q420261028083727055.png)

**利用单调性，进行定义域和值域的转换！**



---

## End

一些题目做题过程的汇总

- 2.81：我把 $-\frac {\pi} 6$ 换成 $-\frac {\pi}3$ 应该就对了

  问题：三角函数对应不熟悉

- 2.72：无界法证不连续。证 $\forall M>0,\exist x\neq 1,|\frac 1 {(x-1)^2}-A|>M$

  问题：分数代数变形错误。反证思维未形成。

  方法：证不连续的方法可以采用证无界

- 2.61：取 $x=\frac 2{2(k-1)\pi}$ 即可

  问题：三角函数。反证思维

- 2.83：

  问题：和差化积的系数丢失。看错题

  方法：

  - 复合函数证连续法
  - （参数构造的存在性），可以令 $x,y$ 都含有参数 $n$，然后通过 $n$ 求极限求出 $|x-y|$ 的极限来证明相应的 $n$ 存在。这样子就不用专门构造一个 $n$ 了

- 2.76：~~我还要申辩一下。对于一个确定的 $N$，只要 $f(x)$ 在 $[a,N]$ 有定义，我完全可以取 $M=\sup |f(x)_{x\in[a, n]}|$ 那样子它continuous的作用就只剩证明 $f(x)$ 在相应区间有定义了。所以把连续去掉还是可以的~~ 这个连续还是需要的，有这个连续才能证明 $\sup$ 不是正无穷。

- 2.82

  问题：常数分离剩余系数错误、反三角函数值对应错误

- 2.73

  问题：书写规范问题

- 2.74

  问题：和差化积的系数2
