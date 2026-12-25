---
title: Git：本地SSH添加到GitHub账号
abbrlink: 678086442
date: 2026-07-20T23:02:57.000Z
tags:
  - Git
  - SSH
  - Github
categories:
  - Computer Science
  - Computer Skills
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236369.png
---
# Git：本地SSH添加到GitHub账号

> 前言：
>
> 不知道为什么我本地的SSH失效了，SSH 鉴权失败，无法推送代码
>
> 因此我要重新练一次
>
> 失败的时候显示：
>
> ![image-20260720225313022](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236365.png)
>
> 输入 `ls ~/.ssh` 看看ssh有没有配置成功：
>
> ![image-20260720225440348](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236366.png)

好，那就让我们重新开始配置SSH。

---

## 1. 生成新秘钥

```
ssh-keygen -t ed25519 -C 2008zhangtx@gmail.com
```

![image-20260720225748396](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236367.png)

### 2. 复制公钥全部内容

```bash
cat ~/.ssh/id_ed25519.pub
```

![image-20260720225846020](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236368.png)

把下面这一行整串复制走，然后打开GitHub：

![image-20260720225949423](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236369.png)

![image-20260720230023095](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236370.png)

### 3. 测试连接

```bash
ssh -T git@github.com
```

![image-20260720230058172](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260720230236371.png)

这样子就成功了！
