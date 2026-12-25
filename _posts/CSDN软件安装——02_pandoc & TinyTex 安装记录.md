---
title: pandoc & TinyTex 安装记录
category:
  - Computer Science
  - 软件安装
tags:
  - pandoc
  - TinyTex
  - 文件转换
  - 软件安装
  - markdown转pdf
abbrlink: e2a6ce90
date: 2026-05-17T10:59:58.000Z
updated: 2026-05-17T10:59:58.000Z
---

# pandoc & TinyTex 安装记录

> **本文搬运自本人高中时期CSDN博客，若图片加载不出来，可到原文查看：<https://blog.csdn.net/zhangtingxiqwq/article/details/161159413>**


### What it pandoc?

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/2605162f2baa466da1e51bb270ba1e61.png)

[https://github.com/jgm/pandoc](https://github.com/jgm/pandoc) 
pandoc is a free and open-source file convertor, it can convert markdown to pdf, word, html or more

### How to make it?

[https://github.com/jgm/pandoc/releases/tag/3.9.0.2](https://github.com/jgm/pandoc/releases/tag/3.9.0.2) 

pandoc-3.9.0.2-windows-x86_64.msi

然后安装就行

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/b658589c01b641988d45797af9f8b19d.png)

### Use

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/adca9ec84a80464592a64c3b7ef8dd88.png)

命令行 `pandoc test.md -o test.txt` 即可

直接转html会报错，需要安装pdflatex

### TinyTex 安装

安装TinyTex [https://github.com/rstudio/tinytex-releases](https://github.com/rstudio/tinytex-releases) 

TinyTeX-1-windows.exe

双击运行，它会自动安装在当前文件夹里

然后复制到自己需要的文件夹里，然后配置环境变量Path `D:\soft\TinyTeX\bin\windows` 

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/1933a9f701c64f83912bed13c7a8fcb4.png)

安装成功！

### Use again

 ![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/4dd594e364b04c1e9b04d40819e6a88f.png)

Fail again…

原因：不支持中文

解决办法：

1. powershell安装： `tlmgr install xecjk cjk fontspec`

2. 转pdf运行命令： `pandoc test.md -o test.pdf --pdf-engine=xelatex -V CJKmainfont="SimSun" `

### 更多用法

- 转word： `pandoc test.md -o test.docx`

- Markdown → 电子书 `pandoc 小说.md -o 电子书.epub` 生成 Kindle / 手机可看的电子书

- 生成pdf模板：

```
# 中文Markdown转PDF（带标题、目录、页边距）
pandoc 文档.md -o 文档.pdf \
  --pdf-engine=xelatex \
  -V documentclass=ctexart \
  -V fontsize=12pt \
  -V geometry="margin=1in" \
  -V title="文档标题" \
  -V author="你的名字" \
  --toc
```

- 可以通过脚本调用，实现批量转换

