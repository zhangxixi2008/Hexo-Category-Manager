let categoryTree = null;
let posts = [];
let selectedPosts = new Set();
let currentCategoryPath = [];
let currentSearch = '';
let expandedNodes = new Set();
// 启动后的初始排序方式：最新优先（与 index.html 中 sortSelect 的默认选项保持一致）
let currentSort = 'newest';
let currentPostsDir = '';
let currentPostCount = 0;
let modalSessionId = 0;

const categoryTreeEl = document.getElementById('categoryTree');
const postListEl = document.getElementById('postList');
const postCountEl = document.getElementById('postCount');
const currentPathEl = document.getElementById('currentPath');
const searchInput = document.getElementById('searchInput');
const sortSelectEl = document.getElementById('sortSelect');
const selectAllEl = document.getElementById('selectAll');
const batchBtn = document.getElementById('batchBtn');
const renameArticleBtn = document.getElementById('renameArticleBtn');
const newPostBtn = document.getElementById('newPostBtn');
const postsDirBtn = document.getElementById('postsDirBtn');
const refreshBtn = document.getElementById('refreshBtn');
const addCategoryBtn = document.getElementById('addCategoryBtn');

async function loadAppConfig() {
  const res = await fetch('/api/config', { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  currentPostsDir = data.postsDir || '';
  currentPostCount = data.postCount || 0;
  return data;
}

async function loadCategories() {
  try {
    const res = await fetch('/api/categories', { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    categoryTree = await res.json();
    renderCategoryTree();
  } catch (e) {
    console.error('Load categories error:', e);
    showToast('加载分类失败', 'error');
  }
}

async function loadPosts() {
  try {
    let url = '/api/posts?pageSize=200';
    if (currentCategoryPath.length > 0) {
      url += `&category=${encodeURIComponent(JSON.stringify(currentCategoryPath))}`;
    }
    if (currentSearch) {
      url += `&search=${encodeURIComponent(currentSearch)}`;
    }
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    let allPosts = data.posts || [];
    const total = data.total || 0;
    const page = data.page || 1;
    const pageSize = data.pageSize || 200;
    const totalPages = Math.ceil(total / pageSize);
    for (let i = page + 1; i <= totalPages; i++) {
      const pageUrl = url + `&page=${i}`;
      const pageRes = await fetch(pageUrl, { signal: AbortSignal.timeout(30000) });
      if (!pageRes.ok) continue;
      const pageData = await pageRes.json();
      allPosts = allPosts.concat(pageData.posts || []);
    }
    posts = allPosts;
    renderPostList();
    updateActionButtons();
  } catch (e) {
    console.error('Load posts error:', e);
    showToast('加载文章失败', 'error');
  }
}

function renderCategoryTree() {
  categoryTreeEl.innerHTML = '';
  if (!categoryTree) return;
  categoryTreeEl.appendChild(renderTreeNode(categoryTree, 0));
}

function renderTreeNode(node, depth) {
  const wrapper = document.createElement('div');
  wrapper.className = 'tree-node';

  const content = document.createElement('div');
  content.className = 'tree-node-content';
  if (JSON.stringify(node.path) === JSON.stringify(currentCategoryPath)) {
    content.classList.add('active');
  }
  content.style.paddingLeft = `${8 + depth * 16}px`;

  const toggle = document.createElement('span');
  toggle.className = 'tree-toggle';
  if (node.children && node.children.length > 0) {
    toggle.textContent = expandedNodes.has(JSON.stringify(node.path)) ? '▼' : '▶';
    toggle.onclick = (e) => {
      e.stopPropagation();
      const key = JSON.stringify(node.path);
      if (expandedNodes.has(key)) {
        expandedNodes.delete(key);
      } else {
        expandedNodes.add(key);
      }
      renderCategoryTree();
    };
  } else {
    toggle.classList.add('empty');
    toggle.textContent = '•';
  }

  const label = document.createElement('span');
  label.className = 'tree-label';
  label.textContent = node.name;

  const count = document.createElement('span');
  count.className = 'tree-count';
  count.textContent = node.count;

  const actions = document.createElement('div');
  actions.className = 'tree-actions';
  if (node.path.length > 0) {
    const renameBtn = document.createElement('button');
    renameBtn.className = 'tree-action-btn';
    renameBtn.title = '重命名';
    renameBtn.textContent = '✎';
    renameBtn.onclick = (e) => {
      e.stopPropagation();
      openRenameModal(node);
    };
    actions.appendChild(renameBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'tree-action-btn';
    deleteBtn.title = '删除该层级分类';
    deleteBtn.textContent = '🗑';
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteCategory(node);
    };
    actions.appendChild(deleteBtn);
  }

  content.appendChild(toggle);
  content.appendChild(label);
  content.appendChild(count);
  content.appendChild(actions);

  content.onclick = () => {
    currentCategoryPath = node.path;
    selectedPosts.clear();
    selectAllEl.checked = false;
    renderCategoryTree();
    loadPosts();
    updateCurrentPathDisplay();
  };

  wrapper.appendChild(content);

  if (node.children && node.children.length > 0) {
    const childrenContainer = document.createElement('div');
    childrenContainer.className = 'tree-children';
    if (!expandedNodes.has(JSON.stringify(node.path))) {
      childrenContainer.classList.add('collapsed');
    }
    node.children.forEach(child => {
      childrenContainer.appendChild(renderTreeNode(child, depth + 1));
    });
    wrapper.appendChild(childrenContainer);
  }

  return wrapper;
}

function updateCurrentPathDisplay() {
  if (currentCategoryPath.length === 0) {
    currentPathEl.textContent = '全部分类';
  } else {
    currentPathEl.textContent = currentCategoryPath.join(' / ');
  }
}

function sortPostsForDisplay(postsToSort) {
  if (currentSort === 'default') return postsToSort;

  return postsToSort
    .map((post, index) => ({
      post,
      index,
      timestamp: post.date ? new Date(post.date).getTime() : NaN,
    }))
    .sort((a, b) => {
      const aHasDate = !Number.isNaN(a.timestamp);
      const bHasDate = !Number.isNaN(b.timestamp);

      if (!aHasDate && !bHasDate) return a.index - b.index;
      if (!aHasDate) return 1;
      if (!bHasDate) return -1;

      const timeDifference = currentSort === 'newest'
        ? b.timestamp - a.timestamp
        : a.timestamp - b.timestamp;
      return timeDifference || a.index - b.index;
    })
    .map(item => item.post);
}

function renderPostList() {
  postListEl.innerHTML = '';
  postCountEl.textContent = `${posts.length} 篇文章`;

  if (posts.length === 0) {
    postListEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">暂无文章</div>
      </div>
    `;
    return;
  }

  sortPostsForDisplay(posts).forEach(post => {
    const item = document.createElement('div');
    item.className = 'post-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = selectedPosts.has(post.filename);
    checkbox.onchange = () => {
      if (checkbox.checked) {
        selectedPosts.add(post.filename);
      } else {
        selectedPosts.delete(post.filename);
      }
      updateSelectAllState();
      updateActionButtons();
    };

    const info = document.createElement('div');
    info.className = 'post-info';

    const title = document.createElement('div');
    title.className = 'post-title';
    title.textContent = post.title;

    const meta = document.createElement('div');
    meta.className = 'post-meta';

    if (post.date) {
      const dateEl = document.createElement('span');
      dateEl.className = 'post-date';
      const d = new Date(post.date);
      dateEl.textContent = `📅 ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      meta.appendChild(dateEl);
    }

    if (post.categories && post.categories.length > 0) {
      const cats = document.createElement('span');
      cats.className = 'post-categories';
      post.categories.forEach(cat => {
        const tag = document.createElement('span');
        tag.className = 'cat-tag';
        tag.textContent = cat;
        cats.appendChild(tag);
      });
      meta.appendChild(cats);
    }

    if (post.tags && post.tags.length > 0) {
      const tags = document.createElement('span');
      tags.className = 'post-tags';
      post.tags.slice(0, 5).forEach(tag => {
        const tagEl = document.createElement('span');
        tagEl.className = 'tag-tag';
        tagEl.textContent = `#${tag}`;
        tags.appendChild(tagEl);
      });
      if (post.tags.length > 5) {
        const more = document.createElement('span');
        more.className = 'tag-tag';
        more.textContent = `+${post.tags.length - 5}`;
        tags.appendChild(more);
      }
      meta.appendChild(tags);
    }

    info.appendChild(title);
    info.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'post-actions';

    const sourceBtn = document.createElement('button');
    sourceBtn.className = 'post-edit-btn';
    sourceBtn.textContent = '修改';
    sourceBtn.onclick = () => openPostSourceEditor(post);

    const editBtn = document.createElement('button');
    editBtn.className = 'post-edit-btn';
    editBtn.textContent = '编辑分类';
    editBtn.onclick = () => openEditSingleModal(post);

    actions.appendChild(sourceBtn);
    actions.appendChild(editBtn);

    item.appendChild(checkbox);
    item.appendChild(info);
    item.appendChild(actions);

    postListEl.appendChild(item);
  });

  updateSelectAllState();
}

function updateSelectAllState() {
  if (posts.length === 0) {
    selectAllEl.checked = false;
    selectAllEl.indeterminate = false;
    return;
  }
  let selectedCount = 0;
  posts.forEach(p => {
    if (selectedPosts.has(p.filename)) selectedCount++;
  });
  if (selectedCount === 0) {
    selectAllEl.checked = false;
    selectAllEl.indeterminate = false;
  } else if (selectedCount === posts.length) {
    selectAllEl.checked = true;
    selectAllEl.indeterminate = false;
  } else {
    selectAllEl.checked = false;
    selectAllEl.indeterminate = true;
  }
}

function updateActionButtons() {
  batchBtn.disabled = selectedPosts.size === 0;
  batchBtn.textContent = `✏️ 批量修改分类 (${selectedPosts.size})`;
  renameArticleBtn.disabled = selectedPosts.size !== 1;
}

selectAllEl.onchange = () => {
  if (selectAllEl.checked) {
    posts.forEach(p => selectedPosts.add(p.filename));
  } else {
    selectedPosts.clear();
  }
  renderPostList();
  updateActionButtons();
};

searchInput.addEventListener('input', debounce(() => {
  currentSearch = searchInput.value.trim();
  selectedPosts.clear();
  selectAllEl.checked = false;
  loadPosts();
}, 300));

sortSelectEl.addEventListener('change', () => {
  currentSort = sortSelectEl.value;
  renderPostList();
});

function debounce(fn, wait) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

refreshBtn.onclick = () => {
  loadCategories();
  loadPosts();
  showToast('已刷新', 'success');
};

batchBtn.onclick = () => {
  if (selectedPosts.size === 0) return;
  openBatchModal();
};

newPostBtn.onclick = () => {
  openNewPostModal();
};

postsDirBtn.onclick = () => {
  openPostsDirModal();
};

renameArticleBtn.onclick = () => {
  if (selectedPosts.size !== 1) return;
  const post = posts.find(item => selectedPosts.has(item.filename));
  if (post) openRenameArticleModal(post);
};

function openBatchModal() {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  modalTitle.textContent = `批量修改分类 (${selectedPosts.size} 篇)`;

  let mode = 'replace';
  let categoryInputs = [''];

  function renderBody() {
    modalBody.innerHTML = `
      <div class="form-group">
        <label>操作方式</label>
        <div class="mode-selector">
          <div class="mode-option ${mode === 'replace' ? 'active' : ''}" data-mode="replace">替换全部</div>
          <div class="mode-option ${mode === 'prepend' ? 'active' : ''}" data-mode="prepend">前置添加</div>
          <div class="mode-option ${mode === 'append' ? 'active' : ''}" data-mode="append">追加添加</div>
          <div class="mode-option ${mode === 'remove' ? 'active' : ''}" data-mode="remove">移除指定</div>
        </div>
      </div>
      <div class="form-group">
        <label>分类层级（从上到下为一级到多级）</label>
        <div class="category-input-group" id="catInputGroup"></div>
      </div>
      <div style="font-size: 12px; color: #999; margin-top: 8px;">
        ${mode === 'replace' ? '将选中文章的分类替换为以下分类' : ''}
        ${mode === 'prepend' ? '在选中文章的分类前面添加以下分类' : ''}
        ${mode === 'append' ? '在选中文章的分类后面追加以下分类' : ''}
        ${mode === 'remove' ? '移除选中文章中以下名称的分类' : ''}
      </div>
    `;

    modalBody.querySelectorAll('.mode-option').forEach(opt => {
      opt.onclick = () => {
        mode = opt.dataset.mode;
        renderBody();
      };
    });

    renderCatInputs();
  }

  function renderCatInputs() {
    const group = modalBody.querySelector('#catInputGroup');
    if (!group) return;
    group.innerHTML = '';

    categoryInputs.forEach((val, idx) => {
      const row = document.createElement('div');
      row.className = 'category-input-row';

      const input = document.createElement('input');
      input.type = 'text';
      input.value = val;
      input.placeholder = `第 ${idx + 1} 级分类`;
      input.oninput = () => { categoryInputs[idx] = input.value; };

      const removeBtn = document.createElement('button');
      removeBtn.className = 'category-remove-btn';
      removeBtn.textContent = '×';
      removeBtn.onclick = () => {
        if (categoryInputs.length > 1) {
          categoryInputs.splice(idx, 1);
          renderCatInputs();
        }
      };

      row.appendChild(input);
      row.appendChild(removeBtn);
      group.appendChild(row);
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'add-category-row-btn';
    addBtn.textContent = '+ 添加一级分类';
    addBtn.onclick = () => {
      categoryInputs.push('');
      renderCatInputs();
    };
    group.appendChild(addBtn);
  }

  renderBody();

  modalConfirm.onclick = async () => {
    const cats = categoryInputs.filter(c => c.trim());
    if (cats.length === 0 && mode !== 'replace') {
      showToast('请输入分类名称', 'error');
      return;
    }
    try {
      const res = await fetch('/api/batch/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filenames: Array.from(selectedPosts),
          categories: cats,
          mode,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`成功更新 ${data.updated} 篇文章`, 'success');
        closeModal();
        selectedPosts.clear();
        selectAllEl.checked = false;
        loadCategories();
        loadPosts();
      } else {
        showToast(data.error || '操作失败', 'error');
      }
    } catch (e) {
      showToast('操作失败', 'error');
    }
  };

  openModal();
}

function openEditSingleModal(post) {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  modalTitle.textContent = `编辑分类 - ${post.title}`;

  let categoryInputs = [...post.categories];
  if (categoryInputs.length === 0) categoryInputs = [''];

  function renderBody() {
    modalBody.innerHTML = `
      <div class="form-group">
        <label>分类层级</label>
        <div class="category-input-group" id="catInputGroup"></div>
      </div>
      <div style="font-size: 12px; color: #999;">
        从上到下依次为一级分类、二级分类...
      </div>
    `;
    renderCatInputs();
  }

  function renderCatInputs() {
    const group = modalBody.querySelector('#catInputGroup');
    if (!group) return;
    group.innerHTML = '';

    categoryInputs.forEach((val, idx) => {
      const row = document.createElement('div');
      row.className = 'category-input-row';

      const input = document.createElement('input');
      input.type = 'text';
      input.value = val;
      input.placeholder = `第 ${idx + 1} 级分类`;
      input.oninput = () => { categoryInputs[idx] = input.value; };

      const removeBtn = document.createElement('button');
      removeBtn.className = 'category-remove-btn';
      removeBtn.textContent = '×';
      removeBtn.onclick = () => {
        if (categoryInputs.length > 1) {
          categoryInputs.splice(idx, 1);
          renderCatInputs();
        }
      };

      row.appendChild(input);
      row.appendChild(removeBtn);
      group.appendChild(row);
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'add-category-row-btn';
    addBtn.textContent = '+ 添加一级分类';
    addBtn.onclick = () => {
      categoryInputs.push('');
      renderCatInputs();
    };
    group.appendChild(addBtn);
  }

  renderBody();

  modalConfirm.onclick = async () => {
    const cats = categoryInputs.filter(c => c.trim());
    try {
      const res = await fetch(`/api/posts/${encodeURIComponent(post.filename)}/categories`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categories: cats }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('更新成功', 'success');
        closeModal();
        loadCategories();
        loadPosts();
      } else {
        showToast(data.error || '操作失败', 'error');
      }
    } catch (e) {
      showToast('操作失败', 'error');
    }
  };

  openModal();
}

function toDateTimeLocalValue(date) {
  const localTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localTime.toISOString().slice(0, 16);
}

function findCategoryNode(path) {
  let nodes = categoryTree ? categoryTree.children : [];
  let currentNode = null;
  for (const categoryName of path) {
    currentNode = (nodes || []).find(node => node.name === categoryName);
    if (!currentNode) return null;
    nodes = currentNode.children;
  }
  return currentNode;
}

async function openNewPostModal() {
  if (!categoryTree) {
    await loadCategories();
  }
  if (!categoryTree) {
    showToast('加载分类失败，请刷新后重试', 'error');
    return;
  }

  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  modalTitle.textContent = '新建文章';
  modalBody.innerHTML = `
    <div class="form-group">
      <label for="newPostTitle">文章标题 <span class="required-mark">*</span></label>
      <input type="text" id="newPostTitle" placeholder="请输入文章标题" autocomplete="off">
    </div>
    <div class="form-group">
      <label for="newPostTags">标签</label>
      <div id="tagEditor" class="tag-editor">
        <div id="tagChips" class="tag-chips"></div>
        <input type="text" id="newPostTags" placeholder="输入标签后按回车或逗号添加">
      </div>
      <div class="field-hint">可输入多个标签，按回车或逗号确认。</div>
    </div>
    <div class="form-group">
      <label>分类 Category</label>
      <div id="newPostCategoryLevels" class="category-level-selects"></div>
      <div id="newPostCategoryPreview" class="field-hint">未选择分类</div>
    </div>
    <div class="form-group">
      <label for="newPostDate">文章日期</label>
      <input type="datetime-local" id="newPostDate">
    </div>
  `;

  const titleInput = document.getElementById('newPostTitle');
  const tagsInput = document.getElementById('newPostTags');
  const tagChips = document.getElementById('tagChips');
  const categoryLevels = document.getElementById('newPostCategoryLevels');
  const categoryPreview = document.getElementById('newPostCategoryPreview');
  const dateInput = document.getElementById('newPostDate');
  const tags = [];
  const selectedCategoryPath = findCategoryNode(currentCategoryPath)
    ? [...currentCategoryPath]
    : [];
  dateInput.value = toDateTimeLocalValue(new Date());

  function renderCategoryLevels() {
    categoryLevels.innerHTML = '';
    let nodes = categoryTree.children || [];

    for (let index = 0; index <= selectedCategoryPath.length; index++) {
      if (!nodes || nodes.length === 0) break;

      const select = document.createElement('select');
      select.className = 'category-level-select';

      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = index === 0
        ? '选择一级分类'
        : `选择${index + 1}级分类（可选）`;
      select.appendChild(placeholder);

      nodes.forEach(node => {
        const option = document.createElement('option');
        option.value = node.name;
        option.textContent = `${node.name} (${node.count})`;
        select.appendChild(option);
      });

      select.value = selectedCategoryPath[index] || '';
      select.onchange = () => {
        selectedCategoryPath.splice(index);
        if (select.value) selectedCategoryPath.push(select.value);
        renderCategoryLevels();
      };
      categoryLevels.appendChild(select);

      const selectedNode = nodes.find(node => node.name === selectedCategoryPath[index]);
      if (!selectedNode) break;
      nodes = selectedNode.children;
    }

    categoryPreview.textContent = selectedCategoryPath.length > 0
      ? `当前分类：${selectedCategoryPath.join(' / ')}`
      : '未选择分类';
  }

  renderCategoryLevels();

  function renderTags() {
    tagChips.innerHTML = '';
    tags.forEach((tag, index) => {
      const chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.textContent = tag;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'tag-chip-remove';
      remove.textContent = '×';
      remove.title = `删除标签 ${tag}`;
      remove.onclick = () => {
        tags.splice(index, 1);
        renderTags();
      };
      chip.appendChild(remove);
      tagChips.appendChild(chip);
    });
  }

  function addTags(value) {
    String(value || '')
      .split(/[,，]/)
      .map(tag => tag.trim())
      .filter(Boolean)
      .forEach(tag => {
        if (!tags.includes(tag)) tags.push(tag);
      });
    tagsInput.value = '';
    renderTags();
  }

  tagsInput.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ',' || event.key === '，') {
      event.preventDefault();
      addTags(tagsInput.value);
    } else if (event.key === 'Backspace' && !tagsInput.value && tags.length > 0) {
      tags.pop();
      renderTags();
    }
  });

  modalConfirm.onclick = async () => {
    const title = titleInput.value.trim();
    if (!title) {
      showToast('文章标题不能为空', 'error');
      titleInput.focus();
      return;
    }

    addTags(tagsInput.value);
    const categories = [...selectedCategoryPath];
    const date = dateInput.value ? new Date(dateInput.value) : new Date();
    if (Number.isNaN(date.getTime())) {
      showToast('文章日期无效', 'error');
      dateInput.focus();
      return;
    }

    modalConfirm.disabled = true;
    modalConfirm.textContent = '正在新建...';
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, tags, categories, date: date.toISOString() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '新建文章失败');
      }

      closeModal();
      showToast('文章已创建，请填写正文', 'success');
      loadCategories();
      loadPosts();
      openPostSourceEditor({ filename: data.filename, title: data.title });
    } catch (e) {
      showToast(e.message || '新建文章失败', 'error');
      modalConfirm.disabled = false;
      modalConfirm.textContent = '新建文章';
    }
  };

  openModal('新建文章');
  titleInput.focus();
}

async function openPostSourceEditor(post) {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');
  const modalContent = document.getElementById('modalContent');

  modalTitle.textContent = `修改文章 - ${post.title}`;
  modalBody.innerHTML = '<div class="source-editor-loading">正在读取文章源代码...</div>';
  const sessionId = openModal('正在读取...');
  modalContent.classList.add('source-editor-modal');
  modalConfirm.disabled = true;

  try {
    const res = await fetch(`/api/posts/${encodeURIComponent(post.filename)}/source`, {
      signal: AbortSignal.timeout(30000),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '读取文章失败');
    if (sessionId !== modalSessionId) return;

    modalBody.innerHTML = `
      <div class="source-editor">
        <div class="source-editor-meta">
          <span id="sourceEditorFilename"></span>
          <span id="sourceEditorSize"></span>
        </div>
        <textarea id="sourceEditor" class="source-editor-textarea" spellcheck="false" wrap="off"></textarea>
      </div>
    `;

    const textarea = document.getElementById('sourceEditor');
    const sizeEl = document.getElementById('sourceEditorSize');
    document.getElementById('sourceEditorFilename').textContent = post.filename;
    textarea.value = data.source;

    const updateSize = () => {
      const bytes = new TextEncoder().encode(textarea.value).length;
      sizeEl.textContent = `${textarea.value.length} 字符 · ${(bytes / 1024).toFixed(1)} KB`;
    };
    textarea.addEventListener('input', updateSize);
    textarea.addEventListener('keydown', event => {
      if (event.key === 'Tab') {
        event.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.setRangeText('  ', start, end, 'end');
        updateSize();
      } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        modalConfirm.click();
      }
    });
    updateSize();

    modalConfirm.disabled = false;
    modalConfirm.textContent = '保存修改';
    modalConfirm.onclick = async () => {
      modalConfirm.disabled = true;
      modalConfirm.textContent = '正在保存...';
      try {
        const saveRes = await fetch(`/api/posts/${encodeURIComponent(post.filename)}/source`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ source: textarea.value }),
        });
        const saveData = await saveRes.json();
        if (!saveRes.ok || !saveData.success) {
          throw new Error(saveData.error || '保存失败');
        }

        closeModal();
        const fixedCount = saveData.normalization?.total || 0;
        showToast(
          fixedCount > 0 ? `文章源代码已保存，自动修复 ${fixedCount} 处格式` : '文章源代码已保存',
          'success'
        );
        loadCategories();
        loadPosts();
      } catch (e) {
        showToast(e.message || '保存失败', 'error');
        modalConfirm.disabled = false;
        modalConfirm.textContent = '保存修改';
      }
    };

    textarea.focus();
  } catch (e) {
    if (sessionId === modalSessionId) {
      closeModal();
      showToast(e.message || '读取文章失败', 'error');
    }
  }
}

function openRenameArticleModal(post) {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  modalTitle.textContent = '重命名文章';
  modalBody.innerHTML = `
    <div class="form-group">
      <label for="renameArticleTitle">文章标题</label>
      <input type="text" id="renameArticleTitle" placeholder="请输入文章标题">
    </div>
    <div class="form-group">
      <label for="renameArticleFilename">Markdown 文件名</label>
      <input type="text" id="renameArticleFilename" placeholder="article-name.md">
      <div style="font-size: 12px; color: #999; margin-top: 6px;">
        未设置 abbrlink 的文章，修改文件名后文章链接可能发生变化。
      </div>
    </div>
  `;

  const titleInput = document.getElementById('renameArticleTitle');
  const filenameInput = document.getElementById('renameArticleFilename');
  titleInput.value = post.title;
  filenameInput.value = post.filename;

  modalConfirm.onclick = async () => {
    const title = titleInput.value.trim();
    let filename = filenameInput.value.trim();

    if (!title) {
      showToast('文章标题不能为空', 'error');
      return;
    }
    if (!filename) {
      showToast('文件名不能为空', 'error');
      return;
    }
    if (!filename.toLowerCase().endsWith('.md')) {
      filename += '.md';
      filenameInput.value = filename;
    }
    if (/[\\/:*?"<>|]/.test(filename)) {
      showToast('文件名不能包含 \\ / : * ? " < > | 等字符', 'error');
      return;
    }

    try {
      const res = await fetch(`/api/posts/${encodeURIComponent(post.filename)}/rename`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, filename }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '重命名失败');
      }

      showToast('文章已重命名', 'success');
      closeModal();
      selectedPosts.clear();
      selectAllEl.checked = false;
      updateActionButtons();
      loadPosts();
    } catch (e) {
      showToast(e.message || '重命名失败', 'error');
    }
  };

  openModal('确认重命名');
  titleInput.focus();
  titleInput.select();
}

async function openPostsDirModal() {
  if (!currentPostsDir) {
    try {
      await loadAppConfig();
    } catch (e) {
      showToast('读取文章目录设置失败', 'error');
      return;
    }
  }

  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  modalTitle.textContent = '选择文章目录';
  modalBody.innerHTML = `
    <div class="form-group">
      <label for="postsDirInput">Hexo 文章目录（通常是 _posts）</label>
      <div class="directory-picker-row">
        <input type="text" id="postsDirInput" placeholder="例如 D:\\blog\\source\\_posts">
        <button type="button" id="choosePostsDirBtn" class="btn btn-secondary">浏览...</button>
      </div>
    </div>
    <div class="directory-summary">
      当前目录：<span id="currentPostsDir"></span><br>
      当前目录包含 <strong id="currentPostCount"></strong> 篇 Markdown 文章
    </div>
  `;

  const postsDirInput = document.getElementById('postsDirInput');
  const choosePostsDirBtn = document.getElementById('choosePostsDirBtn');
  postsDirInput.value = currentPostsDir;
  document.getElementById('currentPostsDir').textContent = currentPostsDir;
  document.getElementById('currentPostCount').textContent = currentPostCount;

  choosePostsDirBtn.onclick = async () => {
    choosePostsDirBtn.disabled = true;
    const originalText = choosePostsDirBtn.textContent;
    choosePostsDirBtn.textContent = '正在选择...';
    try {
      const res = await fetch('/api/system/select-directory', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '无法选择目录');
      }
      if (!data.canceled && data.postsDir) {
        postsDirInput.value = data.postsDir;
      }
    } catch (e) {
      showToast(e.message || '无法选择目录', 'error');
    } finally {
      choosePostsDirBtn.disabled = false;
      choosePostsDirBtn.textContent = originalText;
    }
  };

  modalConfirm.onclick = async () => {
    const selectedDir = postsDirInput.value.trim();
    if (!selectedDir) {
      showToast('请选择或输入文章目录', 'error');
      return;
    }

    modalConfirm.disabled = true;
    try {
      const res = await fetch('/api/config/posts-dir', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postsDir: selectedDir }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || '切换目录失败');
      }

      currentPostsDir = data.postsDir;
      currentPostCount = data.postCount || 0;
      currentCategoryPath = [];
      currentSearch = '';
      selectedPosts.clear();
      searchInput.value = '';
      selectAllEl.checked = false;
      updateCurrentPathDisplay();
      updateActionButtons();
      closeModal();
      showToast(`已切换文章目录，共 ${currentPostCount} 篇文章`, 'success');
      loadCategories();
      loadPosts();
    } catch (e) {
      showToast(e.message || '切换目录失败', 'error');
    } finally {
      modalConfirm.disabled = false;
    }
  };

  openModal('切换目录');
  postsDirInput.focus();
  postsDirInput.select();
}

function openRenameModal(node) {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  const level = node.path.length - 1;
  const oldName = node.name;

  modalTitle.textContent = `重命名分类`;
  modalBody.innerHTML = `
    <div class="form-group">
      <label>分类路径</label>
      <div style="padding: 8px 12px; background: #f5f5f5; border-radius: 6px; font-size: 13px; color: #666;">
        ${node.path.join(' / ')}
      </div>
    </div>
    <div class="form-group">
      <label>新名称（第 ${level + 1} 级）</label>
      <input type="text" id="newCatName" value="${oldName}">
    </div>
    <div style="font-size: 12px; color: #e74c3c;">
      ⚠️ 此操作将影响所有包含该分类层级的文章，共 ${node.count} 篇
    </div>
  `;

  modalConfirm.onclick = async () => {
    const newName = document.getElementById('newCatName').value.trim();
    if (!newName) {
      showToast('请输入新名称', 'error');
      return;
    }
    if (newName === oldName) {
      closeModal();
      return;
    }
    try {
      const res = await fetch('/api/batch/rename-category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          oldPath: node.path,
          newName,
          level,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`成功重命名，影响 ${data.updated} 篇文章`, 'success');
        closeModal();
        loadCategories();
        loadPosts();
      } else {
        showToast(data.error || '操作失败', 'error');
      }
    } catch (e) {
      showToast('操作失败', 'error');
    }
  };

  openModal();
}

async function deleteCategory(node) {
  if (!confirm(`确定要删除分类层级「${node.name}」吗？\n该层级将从所有 ${node.count} 篇文章的分类中移除，子分类会上移一级。`)) {
    return;
  }
  try {
    const res = await fetch('/api/batch/delete-category', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ categoryPath: node.path }),
    });
    const data = await res.json();
    if (data.success) {
      showToast(`已删除，影响 ${data.updated} 篇文章`, 'success');
      if (currentCategoryPath.length >= node.path.length &&
          node.path.every((c, i) => c === currentCategoryPath[i])) {
        currentCategoryPath = node.path.slice(0, -1);
        updateCurrentPathDisplay();
      }
      loadCategories();
      loadPosts();
    } else {
      showToast(data.error || '操作失败', 'error');
    }
  } catch (e) {
    showToast('操作失败', 'error');
  }
}

addCategoryBtn.onclick = () => {
  openAddCategoryModal();
};

function openAddCategoryModal() {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalConfirm = document.getElementById('modalConfirm');

  modalTitle.textContent = '新增分类到选中文章';

  let categoryInputs = currentCategoryPath.length > 0 ? [...currentCategoryPath, ''] : [''];

  function renderBody() {
    modalBody.innerHTML = `
      <div style="font-size: 13px; color: #666; margin-bottom: 16px;">
        此功能将把下面的分类追加到当前选中的文章中。<br>
        <strong>当前选中：${selectedPosts.size} 篇</strong>
      </div>
      <div class="form-group">
        <label>分类层级</label>
        <div class="category-input-group" id="catInputGroup"></div>
      </div>
    `;
    renderCatInputs();
  }

  function renderCatInputs() {
    const group = modalBody.querySelector('#catInputGroup');
    if (!group) return;
    group.innerHTML = '';

    categoryInputs.forEach((val, idx) => {
      const row = document.createElement('div');
      row.className = 'category-input-row';

      const input = document.createElement('input');
      input.type = 'text';
      input.value = val;
      input.placeholder = `第 ${idx + 1} 级分类`;
      input.oninput = () => { categoryInputs[idx] = input.value; };

      const removeBtn = document.createElement('button');
      removeBtn.className = 'category-remove-btn';
      removeBtn.textContent = '×';
      removeBtn.onclick = () => {
        if (categoryInputs.length > 1) {
          categoryInputs.splice(idx, 1);
          renderCatInputs();
        }
      };

      row.appendChild(input);
      row.appendChild(removeBtn);
      group.appendChild(row);
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'add-category-row-btn';
    addBtn.textContent = '+ 添加一级分类';
    addBtn.onclick = () => {
      categoryInputs.push('');
      renderCatInputs();
    };
    group.appendChild(addBtn);
  }

  renderBody();

  modalConfirm.onclick = async () => {
    if (selectedPosts.size === 0) {
      showToast('请先选择要添加分类的文章', 'error');
      return;
    }
    const cats = categoryInputs.filter(c => c.trim());
    if (cats.length === 0) {
      showToast('请输入分类名称', 'error');
      return;
    }
    try {
      const res = await fetch('/api/batch/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filenames: Array.from(selectedPosts),
          categories: cats,
          mode: 'replace',
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`成功添加到 ${data.updated} 篇文章`, 'success');
        closeModal();
        loadCategories();
        loadPosts();
      } else {
        showToast(data.error || '操作失败', 'error');
      }
    } catch (e) {
      showToast('操作失败', 'error');
    }
  };

  openModal();
}

function openModal(confirmText = '确认') {
  document.getElementById('modal').classList.remove('hidden');
  document.getElementById('modalContent').className = 'modal-content';
  const modalConfirm = document.getElementById('modalConfirm');
  modalConfirm.disabled = false;
  document.getElementById('modalConfirm').textContent = confirmText;
  modalSessionId++;
  return modalSessionId;
}

function closeModal() {
  modalSessionId++;
  document.getElementById('modal').classList.add('hidden');
}

function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type}`;
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2500);
}

loadAppConfig().catch(e => {
  console.error('Load config error:', e);
  showToast('读取文章目录设置失败', 'error');
});
loadCategories();
loadPosts();
