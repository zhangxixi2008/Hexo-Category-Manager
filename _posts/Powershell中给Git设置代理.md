---
title: Powershell中给Git设置代理
tags:
  - Powershell
  - git
  - vpn
categories:
  - Computer Science
  - Computer Skills
abbrlink: 6c17798a
date: 2026-07-01T11:35:05.000Z
updated: 2026-07-01T11:35:05.000Z
---
# Powershell中给Git设置代理

为了方便我们使用快捷命令：

```bash
notepad $PROFILE
```

如果报错：

![image-20260701113242077](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260701113242109.png)

我们就先执行：

```bash
New-Item -Path (Split-Path $PROFILE) -ItemType Directory -Force
```

---

接下来在文档中输入：

```powershell
# 开启git代理
function gp-on {
    git config --global http.proxy socks5://127.0.0.1:17890
    git config --global https.proxy socks5://127.0.0.1:17890
    Write-Host "Git VPN is open"
}

# 关闭git代理
function gp-off {
    git config --global --unset http.proxy
    git config --global --unset https.proxy
    Write-Host "Git VPN is close"
}
```

然后回到Powershell中：

```bash
. $PROFILE
```

无编译错误

---

使用：

```bash
gp-on   # 开启代理
gp-off  # 关闭代理
```

