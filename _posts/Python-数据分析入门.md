---
title: Python 数据分析入门
abbrlink: example009
date: 2025-06-08 14:00:00
tags:
  - Python
  - 数据分析
  - Pandas
categories:
  - 技术
  - 后端
  - Python
---

# Python 数据分析入门

使用 Pandas 进行数据分析的基础教程。

## 安装

```bash
pip install pandas numpy matplotlib
```

## 读取数据

```python
import pandas as pd
df = pd.read_csv('data.csv')
print(df.head())
```

## 数据清洗

处理缺失值、重复值和异常值。
