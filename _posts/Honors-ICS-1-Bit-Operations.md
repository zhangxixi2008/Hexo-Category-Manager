---
title: 'Honors ICS - 1 : Bit Operations'
tags:
  - Bit
categories:
  - Computer Science
  - Honors ICS
  - Computer Basic
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260907175150590.png
abbrlink: 3838337379
date: 2026-09-07T17:52:06.000Z
---


# Honors ICS - 1 : Bit Operations

Logic is about "**Proof**"

1. Every step must be very solid and accurate
2. Coherent

---

## Bit Operations

3 basic operations (gate):

- AND
- OR
- NOT

Voltage -> Bit

![image-20260902175626444](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260907175150589.png)

Problem : Addition (Summation)

We will start at **1-bit addition** like 1-digit addition

If will do not consider the *carry out*, but only the _carry in_. $C=1$ is one iff $A\neq B$
$$
A\oplus B=(A\and \neg B)\or(\neg A\and B)
$$
![image-20260907164928461](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260907175150590.png)

To simplify, we use a box:

![image-20260907170451885](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260907175150591.png)

Therefore, $\overline{S_nS_{n-1}\dots S_1S_0}=A+B$

Major Challenge : speed (Need to be count step by step)



