const api = (() => {
  async function request(path, { method = 'GET', body } = {}) {
    const headers = {};
    const token = JSON.parse(sessionStorage.getItem('session') || 'null')?.token;
    if (body) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${window.APP_CONFIG.apiUrl}${path}`, {
      method,
      headers,
      body: body && JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = new Error(data.message || `Request failed (${res.status})`);
      error.status = res.status;
      throw error;
    }
    return data;
  }

  const item = (id) => `/api/data/${encodeURIComponent(id)}`;

  return {
    health: () => request('/api/health'),
    login: (username, password) => request('/api/auth/login', { method: 'POST', body: { username, password } }),
    me: () => request('/api/auth/me'),
    stats: () => request('/api/stats'),
    getItems: (search = '') => request(`/api/data?search=${encodeURIComponent(search)}`),
    getItem: (id) => request(item(id)),
    addItem: (body) => request('/api/data', { method: 'POST', body }),
    updateItem: (id, body) => request(item(id), { method: 'PUT', body }),
    deleteItem: (id) => request(item(id), { method: 'DELETE' }),
  };
})();
