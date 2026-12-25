---
title: Honors ICS - 3 Gates
tags:
  - Gates
categories:
  - Computer Science
  - Honors ICS
  - Computer Basic
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260910103959972.png
abbrlink: 1792774548
date: 2026-09-14T16:59:57.000Z
---


# Honors ICS - 3 Gates

### The Invertor

The NOT operator. 

<img src="https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260910103959969.png" alt="image-20260909173900542" style="zoom:80%;" />

### The AND Gate

![image-20260909174135013](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260910103959970.png)

### The OR Gate

![image-20260909174615610](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260910103959971.png)

### The NAND Gate

Produces a LOW output when all inputs are HIGH. 

![image-20260909175012868](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260910103959972.png)

<img src="https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260914165928758.png" alt="image-20260914164432046" style="zoom:50%;" />

**It is even more fundamental ! It can represent all the AND, OR, NOT operation!** 

- NOT A = A NAND A
- A AND B = (A NAND B) NAND (A NDAN B)
- $A+B=\overline{\overline{A+B}}=\overline{\overline{A}\cdot\overline{B}}=\overline{\overline{A\cdot A}\cdot \overline{B\cdot B}}$ = (A NAND A) NAND (B NAND B)

De Morgan's Law : 
$$
\overline{A+B}=\overline{A}\cdot\overline{B}\\
\overline{A\cdot B}=\overline{A}+\overline{B}
$$

### The NOR Gate

![image-20260914164124567](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260914165928759.png) 

<img src="https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260914165928760.png" alt="image-20260914164414747" style="zoom:50%;" />

### The XOR Gate

![image-20260914164744603](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260914165928761.png)

### The XNOR Gate

