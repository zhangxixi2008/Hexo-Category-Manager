---
title: Windows修改注册表实现右侧单击文件显示自定义选项（以editplus为例）
category:
  - Computer Science
  - 软件安装
tags:
  - windows
  - editplus
abbrlink: fb1a8e39
date: 2026-05-23T13:56:19.000Z
updated: 2026-05-23T13:56:19.000Z
---

# Windows修改注册表实现右侧单击文件显示自定义选项（以editplus为例）

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/161340699>**


> 需求：希望把editplus打开添加到鼠标右键里

方式：修改Windows注册表

1. win+r，启动regedit

2. 可以先文件，导出注册表，备份一下

3. 在这一行手动输入 ： `计算机\HKEY_CLASSES_ROOT\*\shell` 
    ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/a38ebd1c748b453db58fc201f1824399.png)

4. 左侧右键shell，新建项“EditPlus”。在EditPlus里双击（默认），把数据改为“用EditPlus打开”

5. 同样在EditPlus里新建command，数据为： `"D:\soft\EditPlus\EditPlus\EditPlus.exe" "%1"`

6. 搞定

最后大概长这个样子

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/9d9a18b4cb334f95b6a265d2bad84fb2.png)

