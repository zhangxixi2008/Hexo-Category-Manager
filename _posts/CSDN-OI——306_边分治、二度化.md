---
title: 边分治、二度化
tags:
  - 边分治
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: eec9c48d
date: 2023-12-28 12:38:49
updated: 2023-12-28 12:38:49
---

# 边分治、二度化

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/135266447>**


边分治可以使每次分治时恰好只有两边的点，统计贡献起来非常方便

但是朴素边分治时不行的，菊花图可以卡掉，所以要把点二度化，以这个图为例：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/3b28c4a07685a2cc77a7b3ad58d745d5.png)

二度化后为：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/f2acee0bf7d1d03895a3cfb585091398.png)

再举个例子：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/7a985dff729e437d10df4df3168f803c.png)

二度化后是：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/blog_migrate/5b4b19f529c164b45279f7df063644cd.png)

绿点是原图点