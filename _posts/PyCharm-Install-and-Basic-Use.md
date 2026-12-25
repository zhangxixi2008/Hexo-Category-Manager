---
title: PyCharm Install and Basic Use
tags:
  - Python
  - Pycharm
categories:
  - Computer Science
  - 软件安装
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260917162135397.png
abbrlink: 867872071
date: 2026-09-17 16:21:50
---


# PyCharm Install and Basic Use

## Install

https://www.jetbrains.com/pycharm/download/

Two important : 

1. Add "bin" folder to PATH
2. Associate `.py` to pycharm

## Start Coding

1. Create Project : "**New project**", choose location, keep the default **Project venv**
2. Create a python file on the left windows

### Run

Two ways: 

1. ![image-20260917161519315](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260917162135396.png)
2. First Right Click and![image-20260917161535221](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260917162135397.png)

If counter:

![image-20260917161609965](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260917162135398.png)

Choose the "Create a virtual environment" is ok (If you have installed python)

## Use

### Bigger the editor

`Settings -> General -> Mouse Control`

![image-20260917161833288](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260917162135399.png)

Choose "All editors" is ok. 

### Full Screen

![image-20260917161956270](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260917162135400.png)

### Fast keys

- `Shift` x 2 : Search
- `Crtl + /` : Comment

### Freopen

```python
import sys

sys.stdin = open("input.txt", "r")
sys.stdout = open("output.txt", "w")
```