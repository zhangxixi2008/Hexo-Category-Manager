---
title: Devc++：MinGW64更新 & atcoder库配置
category:
  - ACM
  - 高考复键
  - 语法
tags:
  - c++
  - atcoder
  - MinGW64
abbrlink: 7d50b81c
date: 2026-06-18T11:54:09.000Z
updated: 2026-06-18T11:54:09.000Z
---

# Devc++：MinGW64更新 & atcoder库配置

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/162093442>**


## MinGW64更新

### 下载

下载地方：

[https://github.com/niXman/mingw-builds-binaries](https://github.com/niXman/mingw-builds-binaries) 

选择此版本

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/db57c1a997a4437d8f251c799f1bb7e1.png)

解压至D盘根目录

### 测试

解压后是这样子的：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/579c0b6457c1433482907cc663ac7cfb.png)

把bin目录添加到环境变量path里

然后用wt测试：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/4a7a2208d13d43c982ca5682d1ab5c33.png)

### 添加

devc++ > 工具 > 编译选项

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/c1d46d6c0ee84be5a6835d0d51a267b5.png)

黄色按钮添加，红色按钮重命名

添加的话，是添加MinGW的目录（不是bin，MinGW就行）

然后重启，在打开编译器选型的目录页，应该能自动识别：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/db61c7188f404b4483507c43fc402bb5.png)

然后就搞定了

## Atcoder库配置

### 下载

[https://github.com/atcoder/ac-library](https://github.com/atcoder/ac-library) 

### 配置

找到这个文件夹

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/3f480eff402c4f6b96ce09c999c6d611.png)

直接丢到mingw64的include文件夹里面：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/855c14f4b2204cf5b2bf1a7505657e52.png)

### 使用

代码里添加：

```cpp
#include <atcoder/all>
using namespace atcoder;
```
