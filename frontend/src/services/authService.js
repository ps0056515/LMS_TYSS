const API = process.env.REACT_APP_API_URL || '/api';
const TOKEN_KEY = 'skillforge-token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function login(email, password) {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Login failed');
  return data;
}

export async function getCenters() {
  const res = await fetch(`${API}/auth/centers`);
  const data = await res.json();
  if (!data.success) return [];
  return data.centers || [];
}

export async function register(email, password, displayName, center) {
  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, displayName, center })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Registration failed');
  return data;
}

export async function getMe() {
  const token = getToken();
  if (!token) return null;
  const res = await fetch(`${API}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    if (res.status === 401) setToken(null);
    return null;
  }
  const data = await res.json();
  return data.user || null;
}

export async function updateProfile({ displayName, password, center, openToOpportunities }) {
  const token = getToken();
  if (!token) throw new Error('Not authenticated');
  const body = {};
  if (displayName != null) body.displayName = displayName;
  if (password != null) body.password = password;
  if (center != null) body.center = center;
  if (openToOpportunities != null) body.openToOpportunities = openToOpportunities;
  const res = await fetch(`${API}/auth/me`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Update failed');
  return data.user;
}
