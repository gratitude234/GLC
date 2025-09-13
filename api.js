// File: src/lib/api.js

const API_BASE = import.meta.env.VITE_API_BASE;
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// Generic helper
async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'API error');
  }
  return data;
}

// Auth
export async function login(username, password) {
  if (USE_MOCK) {
    // mock mode
    if (username === 'admin' && password === 'admin123') {
      return {
        token: 'mock-token-admin',
        user: { id: 1, username: 'admin', role: 'admin', full_name: 'Admin User' },
      };
    }
    if (username === 'student' && password === 'student123') {
      return {
        token: 'mock-token-student',
        user: { id: 2, username: 'student', role: 'student', full_name: 'Student User' },
      };
    }
    throw new Error('Invalid mock credentials');
  }

  // real API call
  return request('/auth/login.php', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

