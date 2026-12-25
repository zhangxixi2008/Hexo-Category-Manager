# 📁 Hexo Category Manager

一个本地运行的可视化网页工具，用于批量管理 Hexo 博客文章的分类（categories）。告别手动编辑每篇文章的 front-matter，通过直观的树形界面高效完成分类的查看、筛选、批量修改、重命名与删除。

## ✨ 功能特性

### 分类树可视化
- 左侧树形结构展示所有分类层级（支持多级嵌套）
- 每个分类节点显示文章数量
- 支持展开 / 折叠子分类
- 点击分类节点即可筛选该分类下的所有文章

### 文章列表
- 按分类筛选文章
- 关键词搜索（标题、文件名、标签）
- 按文章日期排序，首次打开/刷新后默认按「最新优先」展示（可切换默认顺序、最早优先）
- 选中单篇文章后，可同时修改文章标题和 Markdown 文件名
- 点击文章旁的“修改”按钮，可直接编辑并保存 Markdown 源代码（无预览）
- 保存正文时自动规范化 8 种行内定界符的首尾空格，修复数量将显示在保存提示中。
- 新建文章时强制填写标题，使用标签输入框，并可逐级选择已有分类
- 在界面中选择并切换 Hexo 的 `_posts` 文章目录
- 展示文章标题、日期、分类标签、Tags
- 支持单篇编辑、多选批量操作、全选

### 批量分类操作（4 种模式）
| 模式 | 说明 |
| --- | --- |
| **替换全部** | 用新分类替换选中文章的所有分类 |
| **前置添加** | 在现有分类前面插入新分类 |
| **追加添加** | 在现有分类后面追加新分类 |
| **移除指定** | 移除选中文章中指定名称的分类 |

### 分类节点管理
- 在分类树中直接 **重命名** 分类（自动应用到所有相关文章）
- **删除** 分类层级（子分类自动上移一级）
- **新增** 分类到选中文章

### 其他特性
- 自动识别 `categories` 和 `category` 两种 front-matter 写法
- 兼容字符串和数组形式的 tags / categories
- 保留原有 front-matter 的其他字段（title、date、abbrlink、cover 等）
- 操作反馈 Toast 提示
- 分页加载，支持大批量文章

## 🚀 快速开始

### 环境要求
- Node.js >= 14

### 安装与运行

```bash
# 1. 克隆仓库
git clone https://github.com/<your-name>/Hexo-Category.git
cd Hexo-Category

# 2. 安装依赖
npm install

# 3. 启动服务
npm start
```

打开浏览器访问 **http://localhost:3456** 即可使用。

## 🔧 配置你的博客目录

默认情况下，工具读取项目根目录下的 `_posts` 文件夹。启动后点击页面右上角的 **📂 文章目录**：

- 点击 **浏览...** 使用 Windows 文件夹选择器
- 也可以直接输入完整目录，例如 `D:\blog\source\_posts`
- 切换成功后，目录会保存到本地 `.hexo-category-config.json`，下次启动自动使用

服务默认只监听 `127.0.0.1`。端口号仍可在 [server.js](server.js) 的 `PORT` 常量中修改。

## 📂 项目结构

```
Hexo-Category/
├── _posts/              # 文章目录（测试数据 / 你的博客文章）
├── public/
│   ├── index.html       # 前端页面
│   ├── style.css        # 样式
│   └── app.js           # 前端逻辑
├── server.js            # Express 后端服务
├── .hexo-category-config.json # 本地文章目录设置（自动生成）
├── package.json
└── README.md
```

## 🛠 技术栈

- **后端**：Node.js + Express
- **前端**：原生 HTML / CSS / JavaScript（无框架依赖）
- **Front-matter 解析**：[gray-matter](https://github.com/jonschlinkert/gray-matter)

## 🧹 保存时的 Markdown 规范化

点击“保存修改”或按 Ctrl+S 时，后端会自动清理以下 8 种行内定界符内侧的多余空格或 Tab：`*`、`_`、`**`、`__`、`***`、`___`、`~~`、`$`。

例如：`** text **` → `**text**`、`*text *` → `*text*`、`~~ old ~~` → `~~old~~`、`$ A + B $` → `$A + B$`。

这是保守的源码修复，不会重新格式化文章。Front Matter、代码块、行内代码、块级数学公式、转义符号等内容保持原样；无法确定意图的结构（如列表标记、乘法、跨行及复杂嵌套定界符）可能不会修复。只在手动保存当前文章正文时运行，不会扫描并改写其他文章，也不会修改 Hexo 配置。

运行回归测试（Node.js 18 或以上）：

```bash
npm test
```

## 📡 API 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/posts` | 获取文章列表（支持 `category`、`search`、`page`、`pageSize` 参数） |
| `POST` | `/api/posts` | 新建文章并生成 title、tags、date、categories |
| `GET` | `/api/categories` | 获取分类树结构 |
| `GET` | `/api/config` | 获取当前文章目录和文章数量 |
| `PUT` | `/api/config/posts-dir` | 切换并保存文章目录 |
| `POST` | `/api/system/select-directory` | 打开 Windows 文件夹选择器 |
| `GET` | `/api/posts/:filename` | 获取单篇文章详情 |
| `GET` | `/api/posts/:filename/source` | 获取文章完整 Markdown 源代码 |
| `PUT` | `/api/posts/:filename/source` | 保存文章完整 Markdown 源代码 |
| `PUT` | `/api/posts/:filename/categories` | 修改单篇文章分类 |
| `POST` | `/api/posts/:filename/rename` | 修改文章标题并重命名 Markdown 文件 |
| `POST` | `/api/batch/categories` | 批量修改文章分类 |
| `POST` | `/api/batch/rename-category` | 重命名分类层级 |
| `POST` | `/api/batch/delete-category` | 删除分类层级 |

## ⚠️ 注意事项

- 所有写操作直接修改 `_posts` 目录下的 Markdown 文件，**建议先备份**。
- 工具会保留 front-matter 中除分类外的所有字段和正文内容。
- 如需将自己博客的文章排除在版本控制之外，取消 [.gitignore](.gitignore#L18) 中 `_posts/` 的注释。

## 📄 License

ISC
