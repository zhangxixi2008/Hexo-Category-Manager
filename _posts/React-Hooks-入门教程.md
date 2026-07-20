---
title: React Hooks 入门教程
abbrlink: example004
date: 2025-03-18 16:45:00
tags:
  - React
  - 前端
  - JavaScript
categories:
  - 技术
  - 前端
---

# React Hooks 入门教程

React 16.8 引入了 Hooks，让函数组件拥有状态。

## useState

```jsx
const [count, setCount] = useState(0);
```

## useEffect

```jsx
useEffect(() => {
  document.title = `You clicked ${count} times`;
}, [count]);
```
