---
title: 后缀自动机SAM
tags:
  - 字符串
  - sam
  - 后缀自动机
categories:
  - OI（高中）
  - 2023-2024赛季
abbrlink: 6f972cc2
date: 2023-08-29 14:54:08
updated: 2023-08-29 14:54:08
---

# 后缀自动机SAM

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/132560666>**


[https://www.luogu.com.cn/problem/P3804](https://www.luogu.com.cn/problem/P3804) 

- fail：当前区间-1（最短串 去掉最前面 的字符）

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103035999.png)

- nxt：任意串 加上最后面

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103038147.png)

考虑新加入的字符为x，上一个为p，则 $nxt[p][x]=c$ 

当前的每个后缀如果本身nxt为空，都可以加x

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103043535.png)

代码：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103339638.png)

然后考虑现在这样：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103049651.png)

如果整个区间可以直接接x
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103051768.png)

则fail可以直接连过来：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103054241.png)

就是这样子写：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103351936.png)

但也有可能是这样：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103056553.png)

我们考虑把其化为两个区间，另一个记为cq：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103101293.png)

首先此时u的fail就可以连到cq了：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103105085.png)

q的fail同理：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103107289.png)

也就是：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103215798.png)

然后考虑原先的大fail：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103110236.png)

显然，连回q：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103113037.png)

如果是本身连出去的：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103225173.png)

同理

可得：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103116638.png)

### 代码表示：


![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103242452.png)

下一个处理nxt:
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103120110.png)

一样，变成了分别的nxt：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103123606.png)

也就是：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103421484.png)

另一个，本身连向此的nxt（这里 指的是p中的）：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103127511.png)

就变到了cq：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103132493.png)

也就是：
 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103137627.png)

完整代码：

 ![在这里插入图片描述](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260702103139807.png)

