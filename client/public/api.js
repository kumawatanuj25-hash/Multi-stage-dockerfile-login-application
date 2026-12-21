const api = (() => {
  async function request(path, { method = 'GET', body, token } = {}) {
    const headers = {};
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

  return {
    health: () => request('/api/health'),
    login: (username, password) => request('/api/auth/login', { method: 'POST', body: { username, password } }),
    getData: (token) => request('/api/data', { token }),
  };
})();
