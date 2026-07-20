const express = require('express');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const yaml = require('js-yaml');

const app = express();
const PORT = 3456;
const POSTS_DIR = path.join(__dirname, '_posts');

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function readPost(filename) {
  const filePath = path.join(POSTS_DIR, filename);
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
  const filePath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = matter(raw);
  const categoryKey = parsed.data.categories ? 'categories' : (parsed.data.category ? 'category' : 'categories');
  parsed.data[categoryKey] = data.categories;
  const newContent = matter.stringify(parsed.content, parsed.data);
  fs.writeFileSync(filePath, newContent, 'utf8');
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
    const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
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

app.get('/api/categories', (req, res) => {
  try {
    const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
    const posts = files.map(readPost);
    const tree = buildCategoryTree(posts);
    res.json(tree);
  } catch (e) {
    console.error('Error in /api/categories:', e.message);
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/posts/:filename', (req, res) => {
  try {
    const post = readPost(req.params.filename);
    const filePath = path.join(POSTS_DIR, req.params.filename);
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
    const filePath = path.join(POSTS_DIR, req.params.filename);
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

app.post('/api/batch/categories', (req, res) => {
  try {
    const { filenames, categories, mode } = req.body;
    let updated = 0;
    for (const filename of filenames) {
      const filePath = path.join(POSTS_DIR, filename);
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
    const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
    let updated = 0;
    for (const filename of files) {
      const filePath = path.join(POSTS_DIR, filename);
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
    const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
    let updated = 0;
    for (const filename of files) {
      const filePath = path.join(POSTS_DIR, filename);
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

app.listen(PORT, () => {
  console.log(`Hexo Category Manager running at http://localhost:${PORT}`);
});
