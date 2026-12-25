---
title: 杨辉三角按列求和
tags:
  - 计数
  - 组合数学
  - 推式子
  - 杨辉三角
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 53d58d9e
date: 2023-10-18 15:21:56
updated: 2023-10-18 15:21:56
---

# 杨辉三角按列求和

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/133906909>**


假设求杨辉三角这一列

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/83cb649eaca716be950466a552cbdc84.png)

我们考虑这个格子：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/b3a6d8d1b65184fde0e9549af0acb952.png)

然后对其不断展开

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/fd3fb1cf8452e193de9d48e4d1b2a579.png)

综上：

$$
\sum_{i=0}^n\binom i k=\binom {n+1}{k+1}
$$

$$
\sum_{i=l}^r\binom i k=\binom{r+1}{k+1}-\binom{l}{k+1}
$$

