const API = (path, options = {}) => {
  const token = localStorage.getItem('token');
  return fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
};

const path = window.location.pathname;

if (path.endsWith('/admin') || path.endsWith('/admin/')) {
  window.location.href = '/admin/index.html';
}

if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await API('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
      }),
    });
    const data = await res.json();
    localStorage.setItem('token', data.token);
    window.location.href = '/admin/dashboard.html';
  });
}

if (document.getElementById('stats')) {
  API('/admin/dashboard')
    .then((r) => r.json())
    .then((d) => {
      document.getElementById('stats').innerHTML = `
        <p>Páginas: ${d.pages}</p>
        <p>Posts: ${d.posts}</p>
        <p>Configs: ${d.configs}</p>
      `;
    });
}

if (document.getElementById('pagesList')) {
  const loadPages = () =>
    API('/admin/pages')
      .then((r) => r.json())
      .then((pages) => {
        const list = document.getElementById('pagesList');
        list.innerHTML = '';
        pages.forEach((p) => {
          const li = document.createElement('li');
          li.innerHTML = `${p.title} (${p.slug}) <button data-id="${p.id}">Editar</button>`;
          li.querySelector('button').onclick = () => {
            document.getElementById('pageId').value = p.id;
            document.getElementById('slug').value = p.slug;
            document.getElementById('title').value = p.title;
            document.getElementById('metaDescription').value = p.metaDescription || '';
            document.getElementById('heroTitle').value = p.heroTitle || '';
            document.getElementById('heroSubtitle').value = p.heroSubtitle || '';
            document.getElementById('heroCtaText').value = p.heroCtaText || '';
            document.getElementById('heroCtaUrl').value = p.heroCtaUrl || '';
          };
          list.appendChild(li);
        });
      });
  loadPages();

  document.getElementById('pageForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('pageId').value;
    const payload = {
      slug: document.getElementById('slug').value,
      title: document.getElementById('title').value,
      metaDescription: document.getElementById('metaDescription').value,
      heroTitle: document.getElementById('heroTitle').value,
      heroSubtitle: document.getElementById('heroSubtitle').value,
      heroCtaText: document.getElementById('heroCtaText').value,
      heroCtaUrl: document.getElementById('heroCtaUrl').value,
    };
    if (id) {
      await API(`/admin/pages/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await API('/admin/pages', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadPages();
  });
}

if (document.getElementById('sectionsList')) {
  let currentSections = [];
  const loadSections = () =>
    API('/admin/sections')
      .then((r) => r.json())
      .then((sections) => {
        currentSections = sections;
        const list = document.getElementById('sectionsList');
        list.innerHTML = '';
        sections.forEach((s) => {
          const li = document.createElement('li');
          li.draggable = true;
          li.dataset.id = s.id;
          li.innerHTML = `${s.order} - ${s.title || s.type}`;
          li.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', s.id);
          });
          li.addEventListener('dragover', (e) => e.preventDefault());
          li.addEventListener('drop', (e) => {
            e.preventDefault();
            const draggedId = e.dataTransfer.getData('text/plain');
            const targetId = s.id;
            const draggedIndex = currentSections.findIndex((x) => x.id == draggedId);
            const targetIndex = currentSections.findIndex((x) => x.id == targetId);
            const [dragged] = currentSections.splice(draggedIndex, 1);
            currentSections.splice(targetIndex, 0, dragged);
            currentSections.forEach((sec, idx) => (sec.order = idx + 1));
            renderList();
          });
          list.appendChild(li);
        });
      });

  const renderList = () => {
    const list = document.getElementById('sectionsList');
    list.innerHTML = '';
    currentSections.forEach((s) => {
      const li = document.createElement('li');
      li.draggable = true;
      li.dataset.id = s.id;
      li.innerHTML = `${s.order} - ${s.title || s.type}`;
      list.appendChild(li);
    });
  };

  loadSections();

  document.getElementById('sectionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('sectionId').value;
    const payload = {
      pageId: Number(document.getElementById('pageId').value),
      order: Number(document.getElementById('order').value),
      type: document.getElementById('type').value,
      title: document.getElementById('sectionTitle').value,
      content: document.getElementById('content').value,
      imageUrl: document.getElementById('imageUrl').value,
      ctaLabel: document.getElementById('ctaLabel').value,
      ctaUrl: document.getElementById('ctaUrl').value,
      visible: document.getElementById('visible').checked,
    };
    if (id) {
      await API(`/admin/sections/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await API('/admin/sections', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadSections();
  });

  document.getElementById('saveOrder').addEventListener('click', async () => {
    const payload = currentSections.map((s) => ({ id: s.id, order: s.order }));
    await API('/admin/sections/reorder', { method: 'PATCH', body: JSON.stringify(payload) });
    loadSections();
  });
}

if (document.getElementById('postsList')) {
  const loadPosts = () =>
    API('/admin/posts')
      .then((r) => r.json())
      .then((posts) => {
        const list = document.getElementById('postsList');
        list.innerHTML = '';
        posts.forEach((p) => {
          const li = document.createElement('li');
          li.innerHTML = `${p.title} (${p.slug}) <button data-id="${p.id}">Editar</button> <button data-publish="${p.id}">${p.published ? 'Despublicar' : 'Publicar'}</button>`;
          li.querySelector('[data-id]').onclick = () => {
            document.getElementById('postId').value = p.id;
            document.getElementById('postSlug').value = p.slug;
            document.getElementById('postTitle').value = p.title;
            document.getElementById('excerpt').value = p.excerpt || '';
            document.getElementById('coverImage').value = p.coverImage || '';
            document.getElementById('body').value = p.body || '';
            document.getElementById('published').checked = p.published;
          };
          li.querySelector('[data-publish]').onclick = async () => {
            await API(`/admin/posts/${p.id}/publish`, { method: 'PATCH' });
            loadPosts();
          };
          list.appendChild(li);
        });
      });
  loadPosts();

  document.getElementById('postForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('postId').value;
    const payload = {
      slug: document.getElementById('postSlug').value,
      title: document.getElementById('postTitle').value,
      excerpt: document.getElementById('excerpt').value,
      coverImage: document.getElementById('coverImage').value,
      body: document.getElementById('body').value,
      published: document.getElementById('published').checked,
    };
    if (id) {
      await API(`/admin/posts/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await API('/admin/posts', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadPosts();
  });
}

if (document.getElementById('configsList')) {
  const loadConfigs = () =>
    API('/admin/site-configs')
      .then((r) => r.json())
      .then((configs) => {
        const list = document.getElementById('configsList');
        list.innerHTML = '';
        configs.forEach((c) => {
          const li = document.createElement('li');
          li.innerHTML = `${c.key}: ${c.value} <button data-id="${c.id}">Editar</button>`;
          li.querySelector('button').onclick = () => {
            document.getElementById('configId').value = c.id;
            document.getElementById('configKey').value = c.key;
            document.getElementById('configValue').value = c.value;
          };
          list.appendChild(li);
        });
      });
  loadConfigs();

  document.getElementById('configForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('configId').value;
    const payload = {
      key: document.getElementById('configKey').value,
      value: document.getElementById('configValue').value,
    };
    if (id) {
      await API(`/admin/site-configs/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await API('/admin/site-configs', { method: 'POST', body: JSON.stringify(payload) });
    }
    loadConfigs();
  });
}
