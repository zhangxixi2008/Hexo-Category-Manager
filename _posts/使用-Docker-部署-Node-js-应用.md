---
title: 使用 Docker 部署 Node.js 应用
abbrlink: example002
date: 2025-02-20 14:30:00
tags:
  - Docker
  - Node.js
  - 部署
categories:
  - 技术
  - 后端
  - Docker
---

# 使用 Docker 部署 Node.js 应用

介绍如何用 Docker 容器化一个 Node.js 应用。

## 编写 Dockerfile

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "server.js"]
```

## 构建与运行

```bash
docker build -t myapp .
docker run -p 3000:3000 myapp
```
