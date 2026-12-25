---
title: SQL简单入门 学习笔记
tags:
  - SQL
  - SQLITE
  - 数据库
categories:
  - Computer Science
  - SQL
cover: >-
  https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260726215650478.png
abbrlink: 1720675150
date: 2026-07-26T21:57:13.000Z
---


# SQL简单入门 学习笔记

和资料库互动的程序语言

运行在资料库管理系统

https://sqliteviz.com/app/  (浏览器运行sql语法)

在sqlite中：

预载入

```sql
SELECT * FROM "students";
```

最后加分号

![image-20260726214307046](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260726215650477.png)

星号代表全部，我们也可以选择栏目：

```sql
SELECT 姓名,班级，成绩 FROM "students";
```

LIMIT语法：

```sql
SELECT 姓名,班级，成绩 FROM "students" LIMIT 5 OFFSET 10; 
```

从第6个开始，后面连续10个（限制数量）

````sqlite
SELECT 姓名,班级，成绩 
FROM "students" 
WHERE 班级 <> ‘1年 3班’ // 这个表示不等于
ORDER BY 成绩 desc; //排的顺序 
````

也可以是：

```sqlite
WHERE name LIKE "张%" //任意字符
WHERE name LIKE "张_" //单字符
```

也可以使用AND和OR语句

---

常见函数

```sqlite
SELECT AVG(), MAX(), MIN(), COUNT()
```

改名字：

```sqlite
SELECT AVG(成绩) AS 成绩平均
```

可以按班级：

```sqlite
GROUP BY 班级
```

但这个时候的筛选要用

```sqlite
HAVING
```

筛不同：

```sqlite
SELECT DISTINCT 社团
```



---

特定顺序：

![image-20260726215014920](https://raw.githubusercontent.com/zhangxixi2008/img/main/test/20260726215650478.png)

---

生成表格：

```sqlite
CREATE TABLE clubs (
社团编号 INT PRIMARY KEY, 
社团名称 
)
```

插入表格：

```sqlite
INSERT INTO clubs (, )
VALUES (101, 'abc')
```

也用 `SET`, 但必须用 `WHERE`，否则会全部查询；

---

跨表格：

```sqlite
SELECT students.name students.club clus.name
FROM students 
LEFT JOIN clubs
On student.club = clubs.number
WHERE class = '1'
```



