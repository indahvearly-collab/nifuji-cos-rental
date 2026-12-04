const API_BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'nifuji_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function apiFetch(path, options = {}) {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: 'Respon server tidak dapat dibaca.'
  }));

  if (!response.ok) {
    const error = new Error(data.message || 'Permintaan gagal diproses.');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
