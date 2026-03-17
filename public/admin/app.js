const API = '';
const tokenKey = 'cms_token';

function setToken(token) {
  localStorage.setItem(tokenKey, token);
}
function getToken() {
  return localStorage.getItem(tokenKey);
}
function clearToken() {
  localStorage.removeItem(tokenKey);
}

async function apiFetch(path, options = {}) {
  const headers = options.headers || {};
  const token = getToken();
  if (token) headers['Authorization'] = 'Bearer ' + token;
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(API + path, { ...options, headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Erro na requisição');
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return res.json();
  return res.text();
}

const loginView = document.getElementById('login-view');
const adminView = document.getElementById('admin-view');
const content = document.getElementById('content');
const loginError = document.getElementById('login-error');

function showLogin() {
  loginView.classList.remove('hidden');
  adminView.classList.add('hidden');
}

function showAdmin() {
  loginView.classList.add('hidden');
  adminView.classList.remove('hidden');
}

async function loadDashboard() {
  const data = await apiFetch('/admin/dashboard');
  content.innerHTML = `
    <h2>Dashboard</h2>
    <div class="cards">
      <div class="card">Pages: ${data.pages}</div>
      <div class="card">Posts: ${data.posts}</div>
      <div class="card">Configs: ${data.configs}</div>
    </div>
  `;
}

async function loadPages() {
  const pages = await apiFetch('/admin/pages');
  content.innerHTML = `
    <h2>Pages</h2>
    <form id="page-form">
      <input type="hidden" id="page-id">
      <label>Slug</label><input id="page-slug" required>
      <label>Title</label><input id="page-title" required>
      <label>Meta Description</label><input id="page-meta">
      <label>Hero Title</label><input id="page-hero-title">
      <label>Hero Subtitle</label><input id="page-hero-subtitle">
      <label>Hero CTA Text</label><input id="page-hero-cta-text">
      <label>Hero CTA URL</label><input id="page-hero-cta-url">
      <button type="submit">Salvar</button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>Slug</th><th>Title</th><th>Ações</th></tr></thead>
      <tbody>
        ${pages.map(p => `<tr>
          <td>${p.id}</td><td>${p.slug}</td><td>${p.title}</td>
          <td>
            <button data-edit="${p.id}">Editar</button>
            <button data-del="${p.id}">Excluir</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  `;

  document.getElementById('page-form').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('page-id').value;
    const payload = {
      slug: document.getElementById('page-slug').value,
      title: document.getElementById('page-title').value,
      metaDescription: document.getElementById('page-meta').value,
      heroTitle: document.getElementById('page-hero-title').value,
      heroSubtitle: document.getElementById('page-hero-subtitle').value,
      heroCtaText: document.getElementById('page-hero-cta-text').value,
      heroCtaUrl: document.getElementById('page-hero-cta-url').value,
    };
    if (id) {
      await apiFetch(`/admin/pages/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await apiFetch('/admin/pages', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadPages();
  };

  content.querySelectorAll('[data-edit]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-edit');
      const page = pages.find(p => p.id == id);
      document.getElementById('page-id').value = page.id;
      document.getElementById('page-slug').value = page.slug;
      document.getElementById('page-title').value = page.title;
      document.getElementById('page-meta').value = page.metaDescription || '';
      document.getElementById('page-hero-title').value = page.heroTitle || '';
      document.getElementById('page-hero-subtitle').value = page.heroSubtitle || '';
      document.getElementById('page-hero-cta-text').value = page.heroCtaText || '';
      document.getElementById('page-hero-cta-url').value = page.heroCtaUrl || '';
    };
  });

  content.querySelectorAll('[data-del]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.getAttribute('data-del');
      await apiFetch(`/admin/pages/${id}`, { method: 'DELETE' });
      loadPages();
    };
  });
}

async function loadSections() {
  const sections = await apiFetch('/admin/sections');
  content.innerHTML = `
    <h2>Sections</h2>
    <form id="section-form">
      <input type="hidden" id="section-id">
      <label>Page ID</label><input id="section-page-id" required>
      <label>Order</label><input id="section-order" type="number">
      <label>Type</label>
      <select id="section-type">
        <option value="text">text</option>
        <option value="image">image</option>
        <option value="cta">cta</option>
      </select>
      <label>Title</label><input id="section-title">
      <label>Content</label><textarea id="section-content"></textarea>
      <label>Image URL</label><input id="section-image-url">
      <label>CTA Label</label><input id="section-cta-label">
      <label>CTA URL</label><input id="section-cta-url">
      <label>Visible</label><input id="section-visible" type="checkbox" checked>
      <button type="submit">Salvar</button>
    </form>
    <h3>Reordenar</h3>
    <ul id="section-list" class="drag-list">
      ${sections.map(s => `<li draggable="true" data-id="${s.id}">#${s.id} [${s.pageId}] ${s.title || ''}</li>`).join('')}
    </ul>
    <button id="save-order">Salvar ordem</button>
  `;

  document.getElementById('section-form').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('section-id').value;
    const payload = {
      pageId: Number(document.getElementById('section-page-id').value),
      order: Number(document.getElementById('section-order').value || 0),
      type: document.getElementById('section-type').value,
      title: document.getElementById('section-title').value,
      content: document.getElementById('section-content').value,
      imageUrl: document.getElementById('section-image-url').value,
      ctaLabel: document.getElementById('section-cta-label').value,
      ctaUrl: document.getElementById('section-cta-url').value,
      visible: document.getElementById('section-visible').checked,
    };
    if (id) {
      await apiFetch(`/admin/sections/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await apiFetch('/admin/sections', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadSections();
  };

  const list = document.getElementById('section-list');
  let dragged = null;
  list.addEventListener('dragstart', (e) => {
    dragged = e.target;
  });
  list.addEventListener('dragover', (e) => {
    e.preventDefault();
    const target = e.target;
    if (target && target !== dragged && target.nodeName === 'LI') {
      list.insertBefore(dragged, target.nextSibling);
    }
  });

  document.getElementById('save-order').onclick = async () => {
    const items = Array.from(list.querySelectorAll('li')).map((li, index) => ({
      id: Number(li.getAttribute('data-id')),
      order: index + 1
    }));
    await apiFetch('/admin/sections/reorder', { method: 'PATCH', body: JSON.stringify(items) });
    loadSections();
  };
}

async function loadPosts() {
  const posts = await apiFetch('/admin/posts');
  content.innerHTML = `
    <h2>Posts</h2>
    <form id="post-form">
      <input type="hidden" id="post-id">
      <label>Slug</label><input id="post-slug" required>
      <label>Title</label><input id="post-title" required>
      <label>Excerpt</label><input id="post-excerpt">
      <label>Body (markdown)</label><textarea id="post-body" required></textarea>
      <label>Cover Image</label><input id="post-cover">
      <button type="submit">Salvar</button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>Title</th><th>Published</th><th>Ações</th></tr></thead>
      <tbody>
        ${posts.map(p => `<tr>
          <td>${p.id}</td><td>${p.title}</td><td>${p.published}</td>
          <td>
            <button data-edit="${p.id}">Editar</button>
            <button data-pub="${p.id}">Publicar/Despublicar</button>
            <button data-del="${p.id}">Excluir</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  `;

  document.getElementById('post-form').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('post-id').value;
    const payload = {
      slug: document.getElementById('post-slug').value,
      title: document.getElementById('post-title').value,
      excerpt: document.getElementById('post-excerpt').value,
      body: document.getElementById('post-body').value,
      coverImage: document.getElementById('post-cover').value,
    };
    if (id) {
      await apiFetch(`/admin/posts/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await apiFetch('/admin/posts', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadPosts();
  };

  content.querySelectorAll('[data-edit]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-edit');
      const post = posts.find(p => p.id == id);
      document.getElementById('post-id').value = post.id;
      document.getElementById('post-slug').value = post.slug;
      document.getElementById('post-title').value = post.title;
      document.getElementById('post-excerpt').value = post.excerpt || '';
      document.getElementById('post-body').value = post.body || '';
      document.getElementById('post-cover').value = post.coverImage || '';
    };
  });

  content.querySelectorAll('[data-pub]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.getAttribute('data-pub');
      await apiFetch(`/admin/posts/${id}/publish`, { method: 'PATCH' });
      loadPosts();
    };
  });

  content.querySelectorAll('[data-del]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.getAttribute('data-del');
      await apiFetch(`/admin/posts/${id}`, { method: 'DELETE' });
      loadPosts();
    };
  });
}

async function loadConfigs() {
  const configs = await apiFetch('/admin/site-config');
  content.innerHTML = `
    <h2>SiteConfig</h2>
    <form id="config-form">
      <input type="hidden" id="config-id">
      <label>Key</label><input id="config-key" required>
      <label>Value</label><input id="config-value" required>
      <button type="submit">Salvar</button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>Key</th><th>Value</th><th>Ações</th></tr></thead>
      <tbody>
        ${configs.map(c => `<tr>
          <td>${c.id}</td><td>${c.key}</td><td>${c.value}</td>
          <td>
            <button data-edit="${c.id}">Editar</button>
            <button data-del="${c.id}">Excluir</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  `;

  document.getElementById('config-form').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('config-id').value;
    const payload = {
      key: document.getElementById('config-key').value,
      value: document.getElementById('config-value').value,
    };
    if (id) {
      await apiFetch(`/admin/site-config/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await apiFetch('/admin/site-config', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadConfigs();
  };

  content.querySelectorAll('[data-edit]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-edit');
      const cfg = configs.find(c => c.id == id);
      document.getElementById('config-id').value = cfg.id;
      document.getElementById('config-key').value = cfg.key;
      document.getElementById('config-value').value = cfg.value;
    };
  });

  content.querySelectorAll('[data-del]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.getAttribute('data-del');
      await apiFetch(`/admin/site-config/${id}`, { method: 'DELETE' });
      loadConfigs();
    };
  });
}

document.getElementById('login-form').onsubmit = async (e) => {
  e.preventDefault();
  loginError.textContent = '';
  try {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const result = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setToken(result.token);
    showAdmin();
    loadDashboard();
  } catch (err) {
    loginError.textContent = 'Credenciais inválidas';
  }
};

document.getElementById('logout-btn').onclick = () => {
  clearToken();
  showLogin();
};

document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    const view = btn.getAttribute('data-view');
    if (view === 'dashboard') loadDashboard();
    if (view === 'pages') loadPages();
    if (view === 'sections') loadSections();
    if (view === 'posts') loadPosts();
    if (view === 'configs') loadConfigs();
  };
});

if (getToken()) {
  showAdmin();
  loadDashboard();
} else {
  showLogin();
}
