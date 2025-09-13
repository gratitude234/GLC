// src/lib/api.js
export const API_BASE = import.meta.env.VITE_API_BASE || '/school-portal-api';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

/* ---------------- core helper (uniform fetch + errors) ---------------- */
class HttpError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.data = data;
  }
}

async function request(path, { method = 'GET', headers = {}, body } = {}) {
  const finalHeaders = { ...headers };
  if (body != null) finalHeaders['Content-Type'] = 'application/json';

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: finalHeaders,
    body: body != null ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new HttpError(
      data.error || data.message || 'Request failed',
      res.status,
      data
    );
  }
  return data;
}

/* ---------------- helpers ---------------- */
function authHeaders() {
  const t = localStorage.getItem('sp_token');
  return t ? { Authorization: `Bearer ${t}` } : {};
}

/* ---------------- AUTH ---------------- */
export async function loginApi({ username, password }) {
  if (USE_MOCK) {
    await new Promise(r => setTimeout(r, 400));
    const table = {
      'admin:admin123': { id: 1, role: 'admin', full_name: 'Portal Administrator' },
      'student:student123': { id: 2, role: 'student', full_name: 'John Doe' },
    };
    const key = `${username}:${password}`;
    if (!table[key]) throw new HttpError('Invalid username or password', 401);
    return { token: 'mock.jwt.token', user: table[key] };
  }
  return request('/auth/login.php', {
    method: 'POST',
    body: { username, password },
  });
}

export async function signupApi({ full_name, username, password }) {
  if (USE_MOCK) {
    await new Promise(r => setTimeout(r, 400));
    if (username === 'admin') {
      throw new HttpError('Admin already set up. Please log in.', 409);
    }
    return {
      token: 'mock.jwt.token',
      user: { id: 99, role: 'admin', full_name: full_name || 'Mock Admin' },
    };
  }
  return request('/auth/signup.php', {
    method: 'POST',
    body: { full_name, username, password },
  });
}

/* ---------------- ANNOUNCEMENTS ---------------- */
export async function listAnnouncements({ limit = 20 } = {}) {
  return request(`/announcements/list.php?limit=${limit}`, {
    headers: { ...authHeaders() },
  }); // { items: [...] }
}

export async function createAnnouncement({ title, body }) {
  return request('/announcements/create.php', {
    method: 'POST',
    headers: { ...authHeaders() },
    body: { title, body },
  }); // created row
}

/* ---------------- ADMIN: stats & users ---------------- */
export async function getAdminStats() {
  return request('/admin/stats.php', {
    headers: { ...authHeaders() },
  });
}

export async function listRecentUsers({ limit = 5 } = {}) {
  return request(`/admin/users.recent.php?limit=${limit}`, {
    headers: { ...authHeaders() },
  });
}
// list classes (admin/staff or public—your choice on backend)
export async function listClassesApi() {
  return request('/classes/list.php', { headers: { ...authHeaders() } });
}

// create a student profile (admin-only)
export async function createStudentApi(payload) {
  return request('/admin/students.create.php', {
    method: 'POST',
    headers: { ...authHeaders() },
    body: payload,
  });
}

// (optional) also create a portal login for the student
export async function createUserApi({ username, full_name, role = 'student', password }) {
  return request('/admin/users.create.php', {
    method: 'POST',
    headers: { ...authHeaders() },
    body: { username, full_name, role, password },
  });
}