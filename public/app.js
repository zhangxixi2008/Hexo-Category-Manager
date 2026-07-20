let categoryTree = null;
let posts = [];
let selectedPosts = new Set();
let currentCategoryPath = [];
let currentSearch = '';
let expandedNodes = new Set();

const categoryTreeEl = document.getElementById('categoryTree');
const postListEl = document.getElementById('postList');
const postCountEl = document.getElementById('postCount');
const currentPathEl = document.getElementById('currentPath');
const searchInput = document.getElementById('searchInput');
const selectAllEl = document.getElementById('selectAll');
const batchBtn = document.getElementById('batchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const addCategoryBtn = document.getElementById('addCategoryBtn');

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
    updateBatchButton();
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

  posts.forEach(post => {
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
      updateBatchButton();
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

    const editBtn = document.createElement('button');
    editBtn.className = 'post-edit-btn';
    editBtn.textContent = '编辑分类';
    editBtn.onclick = () => openEditSingleModal(post);

    item.appendChild(checkbox);
    item.appendChild(info);
    item.appendChild(editBtn);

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

function updateBatchButton() {
  batchBtn.disabled = selectedPosts.size === 0;
  batchBtn.textContent = `✏️ 批量修改分类 (${selectedPosts.size})`;
}

selectAllEl.onchange = () => {
  if (selectAllEl.checked) {
    posts.forEach(p => selectedPosts.add(p.filename));
  } else {
    selectedPosts.clear();
  }
  renderPostList();
  updateBatchButton();
};

searchInput.addEventListener('input', debounce(() => {
  currentSearch = searchInput.value.trim();
  selectedPosts.clear();
  selectAllEl.checked = false;
  loadPosts();
}, 300));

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

function openModal() {
  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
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

loadCategories();
loadPosts();
