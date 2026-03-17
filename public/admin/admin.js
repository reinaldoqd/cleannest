const API = '/admin';
const tokenKey = 'cms_token';

const loginView = document.getElementById('login-view');
const adminView = document.getElementById('admin-view');

const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');

const dashboardCounts = document.getElementById('dashboard-counts');

const pageForm = document.getElementById('page-form');
const pagesList = document.getElementById('pages-list');

const sectionForm = document.getElementById('section-form');
const sectionsList = document.getElementById('sections-list');

const postForm = document.getElementById('post-form');
const postsList = document.getElementById('posts-list');

const configForm = document.getElementById('config-form');
const configsList = document.getElementById('configs-list');

const logoutBtn = document.getElementById('logout-btn');

const headers = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem(tokenKey)}`
});

function showLogin() {
  loginView.classList.remove('hidden');
  adminView.classList.add('hidden');
}

function showAdmin() {
  loginView.classList.add('hidden');
  adminView.classList.remove('hidden');
  loadDashboard();
  loadPages();
  loadSections();
  loadPosts();
  loadConfigs();
}

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.textContent = '';
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const res = await fetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) {
    loginError.textContent = 'Falha no login';
    return;
  }
  const data = await res.json();
  localStorage.setItem(tokenKey, data.token);
  showAdmin();
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem(tokenKey);
  showLogin();
});

async function loadDashboard() {
  const res = await fetch(`${API}/dashboard`, { headers: headers() });
  const data = await res.json();
  dashboardCounts.innerHTML = `
    <p>Páginas: ${data.pages}</p>
    <p>Posts: ${data.posts}</p>
    <p>Configs: ${data.configs}</p>
  `;
}

pageForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('page-id').value;
  const payload = {
    slug: document.getElementById('page-slug').value,
    title: document.getElementById('page-title').value,
    metaDescription: document.getElementById('page-meta').value,
    heroTitle: document.getElementById('page-hero-title').value,
    heroSubtitle: document.getElementById('page-hero-subtitle').value,
    heroCtaText: document.getElementById('page-hero-cta-text').value,
    heroCtaUrl: document.getElementById('page-hero-cta-url').value
  };
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API}/pages/${id}` : `${API}/pages`;
  await fetch(url, { method, headers: headers(), body: JSON.stringify(payload) });
  pageForm.reset();
  document.getElementById('page-id').value = '';
  loadPages();
});

document.getElementById('page-reset').addEventListener('click', () => {
  pageForm.reset();
  document.getElementById('page-id').value = '';
});

async function loadPages() {
  const res = await fetch(`${API}/pages`, { headers: headers() });
  const data = await res.json();
  pagesList.innerHTML = data
    .map(
      (p) => `
      <div class="row">
        <strong>${p.slug}</strong> - ${p.title}
        <div>
          <button onclick="editPage(${p.id})">Editar</button>
          <button onclick="deletePage(${p.id})">Excluir</button>
        </div>
      </div>
    `
    )
    .join('');
}

window.editPage = async (id) => {
  const res = await fetch(`${API}/pages/${id}`, { headers: headers() });
  const p = await res.json();
  document.getElementById('page-id').value = p.id;
  document.getElementById('page-slug').value = p.slug;
  document.getElementById('page-title').value = p.title;
  document.getElementById('page-meta').value = p.metaDescription || '';
  document.getElementById('page-hero-title').value = p.heroTitle || '';
  document.getElementById('page-hero-subtitle').value = p.heroSubtitle || '';
  document.getElementById('page-hero-cta-text').value = p.heroCtaText || '';
  document.getElementById('page-hero-cta-url').value = p.heroCtaUrl || '';
};

window.deletePage = async (id) => {
  await fetch(`${API}/pages/${id}`, { method: 'DELETE', headers: headers() });
  loadPages();
};

sectionForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('section-id').value;
  const payload = {
    pageId: Number(document.getElementById('section-page-id').value),
    order: Number(document.getElementById('section-order').value),
    type: document.getElementById('section-type').value,
    title: document.getElementById('section-title').value,
    content: document.getElementById('section-content').value,
    imageUrl: document.getElementById('section-image-url').value,
    ctaLabel: document.getElementById('section-cta-label').value,
    ctaUrl: document.getElementById('section-cta-url').value,
    visible: document.getElementById('section-visible').checked
  };
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API}/sections/${id}` : `${API}/sections`;
  await fetch(url, { method, headers: headers(), body: JSON.stringify(payload) });
  sectionForm.reset();
  document.getElementById('section-id').value = '';
  loadSections();
});

document.getElementById('section-reset').addEventListener('click', () => {
  sectionForm.reset();
  document.getElementById('section-id').value = '';
});

async function loadSections() {
  const res = await fetch(`${API}/sections`, { headers: headers() });
  const data = await res.json();
  sectionsList.innerHTML = data
    .map(
      (s) => `
      <li draggable="true" data-id="${s.id}">
        <span>#${s.order} - ${s.title || ''} (${s.type})</span>
        <div>
          <button onclick="editSection(${s.id})">Editar</button>
          <button onclick="deleteSection(${s.id})">Excluir</button>
        </div>
      </li>
    `
    )
    .join('');
  initDragAndDrop();
}

window.editSection = async (id) => {
  const res = await fetch(`${API}/sections`, { headers: headers() });
  const data = await res.json();
  const s = data.find((x) => x.id === id);
  if (!s) return;
  document.getElementById('section-id').value = s.id;
  document.getElementById('section-page-id').value = s.pageId;
  document.getElementById('section-order').value = s.order;
  document.getElementById('section-type').value = s.type;
  document.getElementById('section-title').value = s.title || '';
  document.getElementById('section-content').value = s.content || '';
  document.getElementById('section-image-url').value = s.imageUrl || '';
  document.getElementById('section-cta-label').value = s.ctaLabel || '';
  document.getElementById('section-cta-url').value = s.ctaUrl || '';
  document.getElementById('section-visible').checked = s.visible;
};

window.deleteSection = async (id) => {
  await fetch(`${API}/sections/${id}`, { method: 'DELETE', headers: headers() });
  loadSections();
};

function initDragAndDrop() {
  const items = sectionsList.querySelectorAll('li');
  let dragItem = null;

  items.forEach((item) => {
    item.addEventListener('dragstart', () => {
      dragItem = item;
    });
    item.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    item.addEventListener('drop', async (e) => {
      e.preventDefault();
      if (dragItem && dragItem !== item) {
        sectionsList.insertBefore(dragItem, item);
        await updateOrder();
      }
    });
  });
}

async function updateOrder() {
  const items = Array.from(sectionsList.querySelectorAll('li'));
  const payload = items.map((item, index) => ({
    id: Number(item.getAttribute('data-id')),
    order: index + 1
  }));
  await fetch(`${API}/sections/reorder`, {
    method: 'PATCH',
    headers: headers(),
    body: JSON.stringify(payload)
  });
  loadSections();
}

postForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('post-id').value;
  const payload = {
    slug: document.getElementById('post-slug').value,
    title: document.getElementById('post-title').value,
    excerpt: document.getElementById('post-excerpt').value,
    coverImage: document.getElementById('post-cover').value,
    body: document.getElementById('post-body').value
  };
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API}/posts/${id}` : `${API}/posts`;
  await fetch(url, { method, headers: headers(), body: JSON.stringify(payload) });
  postForm.reset();
  document.getElementById('post-id').value = '';
  loadPosts();
});

document.getElementById('post-reset').addEventListener('click', () => {
  postForm.reset();
  document.getElementById('post-id').value = '';
});

async function loadPosts() {
  const res = await fetch(`${API}/posts`, { headers: headers() });
  const data = await res.json();
  postsList.innerHTML = data
    .map(
      (p) => `
      <div class="row">
        <strong>${p.slug}</strong> - ${p.title} [${p.published ? 'publicado' : 'rascunho'}]
        <div>
          <button onclick="editPost(${p.id})">Editar</button>
          <button onclick="togglePost(${p.id})">Publicar</button>
          <button onclick="deletePost(${p.id})">Excluir</button>
        </div>
      </div>
    `
    )
    .join('');
}

window.editPost = async (id) => {
  const res = await fetch(`${API}/posts`, { headers: headers() });
  const data = await res.json();
  const p = data.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('post-id').value = p.id;
  document.getElementById('post-slug').value = p.slug;
  document.getElementById('post-title').value = p.title;
  document.getElementById('post-excerpt').value = p.excerpt || '';
  document.getElementById('post-cover').value = p.coverImage || '';
  document.getElementById('post-body').value = p.body || '';
};

window.togglePost = async (id) => {
  await fetch(`${API}/posts/${id}/publish`, { method: 'PATCH', headers: headers() });
  loadPosts();
};

window.deletePost = async (id) => {
  await fetch(`${API}/posts/${id}`, { method: 'DELETE', headers: headers() });
  loadPosts();
};

configForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('config-id').value;
  const payload = {
    key: document.getElementById('config-key').value,
    value: document.getElementById('config-value').value
  };
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API}/site-configs/${id}` : `${API}/site-configs`;
  await fetch(url, { method, headers: headers(), body: JSON.stringify(payload) });
  configForm.reset();
  document.getElementById('config-id').value = '';
  loadConfigs();
});

document.getElementById('config-reset').addEventListener('click', () => {
  configForm.reset();
  document.getElementById('config-id').value = '';
});

async function loadConfigs() {
  const res = await fetch(`${API}/site-configs`, { headers: headers() });
  const data = await res.json();
  configsList.innerHTML = data
    .map(
      (c) => `
      <div class="row">
        <strong>${c.key}</strong> - ${c.value}
        <div>
          <button onclick="editConfig(${c.id})">Editar</button>
          <button onclick="deleteConfig(${c.id})">Excluir</button>
        </div>
      </div>
    `
    )
    .join('');
}

window.editConfig = async (id) => {
  const res = await fetch(`${API}/site-configs`, { headers: headers() });
  const data = await res.json();
  const c = data.find((x) => x.id === id);
  if (!c) return;
  document.getElementById('config-id').value = c.id;
  document.getElementById('config-key').value = c.key;
  document.getElementById('config-value').value = c.value;
};

window.deleteConfig = async (id) => {
  await fetch(`${API}/site-configs/${id}`, { method: 'DELETE', headers: headers() });
  loadConfigs();
};

if (localStorage.getItem(tokenKey)) {
  showAdmin();
} else {
  showLogin();
}
