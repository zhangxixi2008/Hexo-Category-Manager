const express = require('express');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const matter = require('gray-matter');
const yaml = require('js-yaml');
const { normalizeMarkdown } = require('./utils/normalizeMarkdown');

const app = express();
const PORT = 3456;
const DEFAULT_POSTS_DIR = path.join(__dirname, '_posts');
const CONFIG_PATH = path.join(__dirname, '.hexo-category-config.json');

function isDirectory(target) {
  try {
    return fs.statSync(target).isDirectory();
  } catch (e) {
    return false;
  }
}

function loadPostsDirectory() {
  try {
    const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    if (config.postsDir && isDirectory(config.postsDir)) {
      return path.resolve(config.postsDir);
    }
  } catch (e) {
    if (e.code !== 'ENOENT') {
      console.warn('Could not read posts directory config:', e.message);
    }
  }
  return DEFAULT_POSTS_DIR;
}

function resolvePostsDirectory(value) {
  let input = String(value || '').trim();
  if (
    input.length >= 2 &&
    ((input.startsWith('"') && input.endsWith('"')) ||
      (input.startsWith("'") && input.endsWith("'")))
  ) {
    input = input.slice(1, -1).trim();
  }
  return path.isAbsolute(input) ? path.normalize(input) : path.resolve(__dirname, input);
}

function countMarkdownFiles(directory) {
  return fs.readdirSync(directory).filter(file => file.toLowerCase().endsWith('.md')).length;
}

let postsDir = loadPostsDirectory();

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/config', (req, res) => {
  res.json({
    postsDir,
    defaultPostsDir: DEFAULT_POSTS_DIR,
    postCount: isDirectory(postsDir) ? countMarkdownFiles(postsDir) : 0,
  });
});

app.put('/api/config/posts-dir', (req, res) => {
  try {
    const requestedDir = resolvePostsDirectory(req.body && req.body.postsDir);
    if (!req.body || !String(req.body.postsDir || '').trim()) {
      return res.status(400).json({ error: '请选择文章目录' });
    }
    if (!isDirectory(requestedDir)) {
      return res.status(400).json({ error: '目录不存在或不是文件夹' });
    }

    postsDir = requestedDir;
    fs.writeFileSync(CONFIG_PATH, `${JSON.stringify({ postsDir }, null, 2)}\n`, 'utf8');
    return res.json({
      success: true,
      postsDir,
      postCount: countMarkdownFiles(postsDir),
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

app.post('/api/system/select-directory', (req, res) => {
  if (process.platform !== 'win32') {
    return res.status(501).json({
      error: '当前系统不支持原生目录选择，请直接输入目录路径',
    });
  }

  const dialogScript = [
    'Add-Type -AssemblyName System.Windows.Forms;',
    '$dialog = New-Object System.Windows.Forms.FolderBrowserDialog;',
    '$dialog.Description = "请选择 Hexo 的文章目录（通常是 _posts）";',
    '$dialog.ShowNewFolderButton = $false;',
    'if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {',
    '  [Console]::OutputEncoding = [System.Text.Encoding]::UTF8;',
    '  [Console]::Write($dialog.SelectedPath)',
    '}',
  ].join(' ');

  execFile(
    'powershell.exe',
    ['-NoProfile', '-STA', '-Command', dialogScript],
    { encoding: 'utf8', maxBuffer: 1024 * 1024, windowsHide: true },
    (error, stdout) => {
      if (error) {
        return res.status(500).json({ error: `无法打开目录选择器: ${error.message}` });
      }
      const selectedPath = stdout.replace(/^\uFEFF/, '').trim();
      if (!selectedPath) {
        return res.json({ success: true, canceled: true });
      }
      return res.json({ success: true, canceled: false, postsDir: selectedPath });
    }
  );
});

function readPost(filename) {
  const filePath = path.join(postsDir, filename);
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const categories = data.categories || data.category || [];
  const tags = data.tags || [];
  return {
    filename,
    title: data.title || filename.replace(/\.md$/, ''),
    date: data.date || null,
    tags: Array.isArray(tags) ? tags : [tags],
    categories: Array.isArray(categories) ? categories : [categories],
    abbrlink: data.abbrlink || null,
    content: content.slice(0, 500),
  };
}

function writePost(filename, data, content) {
  const filePath = path.join(postsDir, filename);
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = matter(raw);
  const categoryKey = parsed.data.categories ? 'categories' : (parsed.data.category ? 'category' : 'categories');
  parsed.data[categoryKey] = data.categories;
  const newContent = matter.stringify(parsed.content, parsed.data);
  fs.writeFileSync(filePath, newContent, 'utf8');
}

function normalizePostFilename(value) {
  const input = String(value || '').trim();
  if (!input) {
    const error = new Error('文件名不能为空');
    error.statusCode = 400;
    throw error;
  }

  const filename = input.toLowerCase().endsWith('.md') ? input : `${input}.md`;
  const stem = filename.slice(0, -3);
  if (
    filename === '.md' ||
    path.basename(filename) !== filename ||
    /[\\/:*?"<>|\x00-\x1f]/.test(filename) ||
    /[ .]$/.test(stem) ||
    /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(stem)
  ) {
    const error = new Error('文件名无效，请勿包含路径或系统保留字符');
    error.statusCode = 400;
    throw error;
  }
  return filename;
}

function createUniquePostFilename(title) {
  let stem = String(title)
    .normalize('NFKC')
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.\s-]+|[.\s-]+$/g, '')
    .slice(0, 100);

  if (
    !stem ||
    /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(stem)
  ) {
    stem = `post-${Date.now()}`;
  }

  let filename = `${stem}.md`;
  let suffix = 2;
  while (fs.existsSync(path.join(postsDir, filename))) {
    filename = `${stem}-${suffix}.md`;
    suffix++;
  }
  return filename;
}

function normalizeInputList(value) {
  const values = Array.isArray(value) ? value : String(value || '').split(/[,，]/);
  return [...new Set(values.map(item => String(item).trim()).filter(Boolean))];
}

function resolvePostPath(filename) {
  if (path.basename(filename) !== filename || !filename.toLowerCase().endsWith('.md')) {
    const error = new Error('文章文件名无效');
    error.statusCode = 400;
    throw error;
  }
  return path.join(postsDir, filename);
}

function buildCategoryTree(posts) {
  const root = { name: '全部分类', children: {}, count: posts.length, path: [] };
  for (const post of posts) {
    let node = root;
    const pathArr = [];
    for (const cat of post.categories) {
      pathArr.push(cat);
      if (!node.children[cat]) {
        node.children[cat] = { name: cat, children: {}, count: 0, path: [...pathArr] };
      }
      node = node.children[cat];
      node.count++;
    }
  }
  function flatten(node) {
    return {
      name: node.name,
      path: node.path,
      count: node.count,
      children: Object.values(node.children).map(flatten).sort((a, b) => {
        try {
          return a.name.localeCompare(b.name, 'zh-CN');
        } catch (e) {
          return a.name.localeCompare(b.name);
        }
      }),
    };
  }
  return flatten(root);
}

app.get('/api/posts', (req, res) => {
  try {
    const { category, search, page = 1, pageSize = 100 } = req.query;
    const files = fs.readdirSync(postsDir).filter(f => f.toLowerCase().endsWith('.md'));
    let posts = [];
    for (const file of files) {
      try {
        posts.push(readPost(file));
      } catch (e) {
        console.warn('Error reading post:', file, e.message);
      }
    }
    if (category) {
      const catPath = JSON.parse(decodeURIComponent(category));
      posts = posts.filter(p => {
        if (catPath.length === 0) return true;
        return catPath.every((c, i) => p.categories[i] === c);
      });
    }
    if (search) {
      const keyword = search.toLowerCase();
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(keyword) ||
        p.filename.toLowerCase().includes(keyword) ||
        p.tags.some(t => t.toLowerCase().includes(keyword))
      );
    }
    const total = posts.length;
    const pageNum = parseInt(page);
    const size = parseInt(pageSize);
    const start = (pageNum - 1) * size;
    const end = start + size;
    const paginatedPosts = posts.slice(start, end);
    res.json({ posts: paginatedPosts, total, page: pageNum, pageSize: size });
  } catch (e) {
    console.error('Error in /api/posts:', e.message);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/posts', (req, res) => {
  try {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    if (!title) {
      return res.status(400).json({ error: '文章标题不能为空' });
    }

    const date = body.date ? new Date(body.date) : new Date();
    if (Number.isNaN(date.getTime())) {
      return res.status(400).json({ error: '文章日期无效' });
    }

    const tags = normalizeInputList(body.tags);
    const categories = normalizeInputList(body.categories);
    const filename = createUniquePostFilename(title);
    const filePath = resolvePostPath(filename);
    const data = {
      title,
      date: date.toISOString(),
    };
    if (tags.length > 0) data.tags = tags;
    if (categories.length > 0) data.categories = categories;

    const source = matter.stringify('', data);
    fs.writeFileSync(filePath, source, { encoding: 'utf8', flag: 'wx' });
    return res.status(201).json({
      success: true,
      filename,
      title,
      source,
    });
  } catch (e) {
    return res.status(e.statusCode || 500).json({ error: e.message });
  }
});

app.get('/api/categories', (req, res) => {
  try {
    const files = fs.readdirSync(postsDir).filter(f => f.toLowerCase().endsWith('.md'));
    const posts = files.map(readPost);
    const tree = buildCategoryTree(posts);
    res.json(tree);
  } catch (e) {
    console.error('Error in /api/categories:', e.message);
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/posts/:filename/source', (req, res) => {
  try {
    const filePath = resolvePostPath(req.params.filename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: '文章不存在' });
    }
    return res.json({
      filename: req.params.filename,
      source: fs.readFileSync(filePath, 'utf8'),
    });
  } catch (e) {
    return res.status(e.statusCode || 500).json({ error: e.message });
  }
});

app.put('/api/posts/:filename/source', (req, res) => {
  let tempPath = null;
  try {
    const filePath = resolvePostPath(req.params.filename);
    tempPath = path.join(postsDir, `.${path.basename(filePath)}.${process.pid}.${Date.now()}.tmp`);
    if (!req.body || typeof req.body.source !== 'string') {
      return res.status(400).json({ error: '文章源代码格式无效' });
    }
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: '文章不存在' });
    }

    const normalized = normalizeMarkdown(req.body.source);
    fs.writeFileSync(tempPath, normalized.source, 'utf8');
    fs.renameSync(tempPath, filePath);
    return res.json({
      success: true,
      normalization: { total: normalized.total, counts: normalized.counts },
    });
  } catch (e) {
    if (tempPath && fs.existsSync(tempPath)) {
      try {
        fs.unlinkSync(tempPath);
      } catch (cleanupError) {
        console.warn('Could not remove source editor temp file:', cleanupError.message);
      }
    }
    return res.status(e.statusCode || 500).json({ error: e.message });
  }
});

app.get('/api/posts/:filename', (req, res) => {
  try {
    const post = readPost(req.params.filename);
    const filePath = path.join(postsDir, req.params.filename);
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(raw);
    post.fullContent = matter(raw).content;
    post.rawData = data;
    res.json(post);
  } catch (e) {
    res.status(404).json({ error: 'Post not found' });
  }
});

app.put('/api/posts/:filename/categories', (req, res) => {
  try {
    const { categories } = req.body;
    const filePath = path.join(postsDir, req.params.filename);
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = matter(raw);
    const categoryKey = parsed.data.categories ? 'categories' : (parsed.data.category ? 'category' : 'categories');
    parsed.data[categoryKey] = categories;
    const newContent = matter.stringify(parsed.content, parsed.data);
    fs.writeFileSync(filePath, newContent, 'utf8');
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/posts/:filename/rename', (req, res) => {
  try {
    const body = req.body || {};
    const oldFilename = req.params.filename;
    const oldFilePath = resolvePostPath(oldFilename);
    const title = String(body.title || '').trim();
    const newFilename = normalizePostFilename(body.filename);
    const newFilePath = resolvePostPath(newFilename);

    if (!title) {
      const error = new Error('文章标题不能为空');
      error.statusCode = 400;
      throw error;
    }
    if (!fs.existsSync(oldFilePath)) {
      const error = new Error('文章不存在');
      error.statusCode = 404;
      throw error;
    }
    if (newFilename !== oldFilename && fs.existsSync(newFilePath)) {
      const error = new Error('目标文件名已存在');
      error.statusCode = 409;
      throw error;
    }

    const raw = fs.readFileSync(oldFilePath, 'utf8');
    const parsed = matter(raw);
    parsed.data.title = title;
    const newContent = matter.stringify(parsed.content, parsed.data);

    if (newFilename === oldFilename) {
      fs.writeFileSync(oldFilePath, newContent, 'utf8');
    } else {
      fs.writeFileSync(newFilePath, newContent, { encoding: 'utf8', flag: 'wx' });
      try {
        fs.unlinkSync(oldFilePath);
      } catch (error) {
        fs.unlinkSync(newFilePath);
        throw error;
      }
    }

    res.json({
      success: true,
      oldFilename,
      filename: newFilename,
      title,
    });
  } catch (e) {
    res.status(e.statusCode || 500).json({ error: e.message });
  }
});

app.post('/api/batch/categories', (req, res) => {
  try {
    const { filenames, categories, mode } = req.body;
    let updated = 0;
    for (const filename of filenames) {
      const filePath = path.join(postsDir, filename);
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = matter(raw);
      const categoryKey = parsed.data.categories ? 'categories' : (parsed.data.category ? 'category' : 'categories');
      let currentCats = parsed.data[categoryKey] || [];
      if (!Array.isArray(currentCats)) currentCats = [currentCats];

      if (mode === 'replace') {
        parsed.data[categoryKey] = categories;
      } else if (mode === 'prepend') {
        parsed.data[categoryKey] = [...categories, ...currentCats];
      } else if (mode === 'append') {
        parsed.data[categoryKey] = [...currentCats, ...categories];
      } else if (mode === 'remove') {
        parsed.data[categoryKey] = currentCats.filter(c => !categories.includes(c));
      }
      const newContent = matter.stringify(parsed.content, parsed.data);
      fs.writeFileSync(filePath, newContent, 'utf8');
      updated++;
    }
    res.json({ success: true, updated });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/batch/rename-category', (req, res) => {
  try {
    const { oldPath, newName, level } = req.body;
    const files = fs.readdirSync(postsDir).filter(f => f.toLowerCase().endsWith('.md'));
    let updated = 0;
    for (const filename of files) {
      const filePath = path.join(postsDir, filename);
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = matter(raw);
      const categoryKey = parsed.data.categories ? 'categories' : (parsed.data.category ? 'category' : 'categories');
      let cats = parsed.data[categoryKey] || [];
      if (!Array.isArray(cats)) cats = [cats];
      const matches = oldPath.every((c, i) => cats[i] === c);
      if (matches && cats.length > level) {
        cats[level] = newName;
        parsed.data[categoryKey] = cats;
        const newContent = matter.stringify(parsed.content, parsed.data);
        fs.writeFileSync(filePath, newContent, 'utf8');
        updated++;
      }
    }
    res.json({ success: true, updated });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/batch/delete-category', (req, res) => {
  try {
    const { categoryPath } = req.body;
    const files = fs.readdirSync(postsDir).filter(f => f.toLowerCase().endsWith('.md'));
    let updated = 0;
    for (const filename of files) {
      const filePath = path.join(postsDir, filename);
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = matter(raw);
      const categoryKey = parsed.data.categories ? 'categories' : (parsed.data.category ? 'category' : 'categories');
      let cats = parsed.data[categoryKey] || [];
      if (!Array.isArray(cats)) cats = [cats];
      const matches = categoryPath.every((c, i) => cats[i] === c);
      if (matches && cats.length >= categoryPath.length) {
        const newCats = cats.filter((_, i) => i < categoryPath.length - 1 || i >= categoryPath.length);
        parsed.data[categoryKey] = newCats;
        const newContent = matter.stringify(parsed.content, parsed.data);
        fs.writeFileSync(filePath, newContent, 'utf8');
        updated++;
      }
    }
    res.json({ success: true, updated });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

if (require.main === module) {
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`Hexo Category Manager running at http://localhost:${PORT}`);
  });
}

module.exports = app;
