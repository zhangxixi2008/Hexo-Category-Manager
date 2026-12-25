---
title: 《具体数学》Lesson 1：Recurrent Problem学习笔记
categories:
  - Math
  - Self Study
  - 具体数学
tags:
  - 学习
  - 笔记
  - 数学
  - 自学预习
  - 具体数学
  - 递归
  - 进制
  - 通项公式
abbrlink: ad504e7e
date: 2026-06-28T21:25:34.000Z
updated: 2026-07-02T21:12:34.000Z
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210621233.png
---

# 《具体数学》Lesson 1：Recurrent Problem学习笔记

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/162397627>**


![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210621233.png)

## Recurrent Problem 递归问题

### Mathematical Induction 数学归纳法

Every recurrence problem can be divided into 3 parts :
(1) Research on the small situations
(2) Give the **recurrence relation** （递归式）
(3) Make the **closed-form** （封闭形式）

> Mathematical induction = Basis + Induction

We first assume the **closed-form** (3) is right for $n-1$ , and we use the **recurrence relation** (2) to proof the $n$ is also right. Apparently, the boundary is the **small situations** (1)

#### Example : The Tower of Hanoi

Recurrence relation :
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210627172.png)

Close-form：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210633833.png)

#### Example：Lines in the plane

Recurrence relation:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210637096.png)

Close-form:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210639294.png)

#### Example: The Josephus Problem

Recurrence relation:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210642081.png)

Close-form:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210645758.png)

### Binary & Rotate

#### Binary in Josephus Problem

Consider the Josephus Problem, if we write $n$ in **base-2 notation** :

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210648352.png)

And finally we find that:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210650805.png)

So $J(n)$ is $n$ **rotate left by one bit** .

#### Rotate

Thurthermore, we can solve all the recurrent problem in this bit. For:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210653437.png)

We can find that:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210657794.png)

The main varibles are **d and c** .

### Repertoire method 成套方法

To solve the common problem: (We need its close-form)

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210701846.png)

We can assume that:

$$
f(n)=A(n)\alpha + B(n)\beta + C(n)\gamma
$$

Then we have 2 ways:

- Way 1 : We solve $A(n), B(n), C(n)$ separately, using the method **Mathmatical Induction**

- Way 2 : Use **Particular solution** to make **Equation**

For each particular solution, we can **substitute** to know the particular **paremeter** , then we get an equation of **A(n),B(n),C(n)** 

The numbers on particular solution we need equals to the numbers of paremeters

---

For example, in Josephus Problem, if we substitute 3 particular solution:

- $\alpha = 1, \beta = \gamma = 0$ , this particular solution enables us to know the closed-form of $A(n)$

- $f(n)=1$

- $f(n)=0$

And we get the equations:

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210705893.png)

As we know the closed form of $A(n)$ , we can solve fot $B(n),C(n)$ 

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702210709154.png)

