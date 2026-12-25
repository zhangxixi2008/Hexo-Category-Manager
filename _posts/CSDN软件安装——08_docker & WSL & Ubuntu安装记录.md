---
title: docker & WSL & Ubuntu安装记录
category:
  - Computer Science
  - 软件安装
tags:
  - docker
  - ubuntu
  - 容器
  - wsl
abbrlink: 2a6b7526
date: 2026-06-14T18:31:09.000Z
updated: 2026-06-14T18:31:09.000Z
---

# docker & WSL & Ubuntu安装记录

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/161982392>**


[https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/) 

选AMD64

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/1c3b1ca0151545cb9cdd6fa87a139264.png)

这一步默认就行

安装好后报错：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/73e5e2109d27417eb39fd7d92b5243b9.png)

WSL的问题，powershell跑：

```bash
wsl --version
wsl -l -v
```

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/96d1ee8faa364ab6a0c34df13487a843.png)

说明wsl的后端直接没有

那么我们直接重装

```bash
wsl --install -d Ubuntu
```

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/3ed06d8dc4db459193ffd3301da119e5.png)

Ubuntu里面要设置账号和密码
 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/bfc246b4dc5e4a0bba9e0b1c9b760a66.png)

但还是有问题，不难发现：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/29c048ea989546cc891fd919b3c66a85.png)

ubuntu的版本是1，太旧了，我们需要2

```bash
# 先关闭所有 WSL 实例
wsl --shutdown

# 把 Ubuntu 从 WSL 1 转换为 WSL 2
wsl --set-version Ubuntu 2
```

然后你会发现：

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/9e22b0b7dbc74da4bc11d9a29c941604.png)

看来我们没有wsl2的安装包

```bash
wsl.exe --update
```

现在再试一次：

```bash
wsl --set-version Ubuntu 2
```

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/27f52982697046669c404aa6df4aa27d.png)

ok！

然后我们回去搞docker

```bash
docker --version
```

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/c8a56980bc1646fda657623f654f25e9.png)

