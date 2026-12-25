---
title: 周期引理 PL (Periodicity Lemma.)
tags:
  - 字符串
  - PL
  - 周期引理
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: '97129703'
date: 2023-12-21 08:34:42
updated: 2023-12-21 08:34:42
---

# 周期引理 PL (Periodicity Lemma.)

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135121747>**


![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/fd8b0c72ee5befbc8da2a1689946cedd.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/7b9cb8dccd257ebacc14166c53c57e38.png)

原先串：若干 $p$ ，加一个前缀，因此是 $\dfrac {A(x)}{1-x^p}\bmod x^{n+1}$ 

这个： ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/bc7dd60f25ec3afe3b13f28cff593e5b.png)

$\bmod x^{n+1}$ 为0。（多项式）

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/0bfb7c0ebc4db60670c06c43d460cfc4.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/c8c242b63a568a3d4255369bb705fcd3.png)

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/b5b1f85dd2df9c67cc640d8f18ba73b5.png)

我们有 $R(x)\bmod x^{n+1}=0,deg(R)\in n$ ，所以 $R(x)=0$ ，所以左式恒为0。

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/fc881cee0b9041daa5bd5187d6e8b76b.png)

右边度数可以分析。（多项式除法度数相减）