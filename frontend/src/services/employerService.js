const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  const token = localStorage.getItem('skillforge-token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function parseJson(res) {
  const text = await res.text();
  if (text.trim().startsWith('<!')) {
    throw new Error('API returned HTML. Is the backend running? (cd backend && npm start)');
  }
  try {
    return text ? JSON.parse(text) : {};
  } catch (e) {
    throw new Error(`Invalid response: ${text.slice(0, 80)}…`);
  }
}

export async function getTalent(params = {}) {
  const q = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/employer/talent${q ? `?${q}` : ''}`, { headers: headers() });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to fetch talent');
  return data;
}

export async function getCenters() {
  const res = await fetch(`${API}/employer/centers`, { headers: headers() });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to fetch centers');
  return data.centers || [];
}

export async function requestContact(userId) {
  const res = await fetch(`${API}/employer/contact-request`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ userId })
  });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to request contact');
  return data;
}

export async function getContactRequests() {
  const res = await fetch(`${API}/employer/contact-requests`, { headers: headers() });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to fetch contact requests');
  return data.requests || [];
}

export async function getOpportunities() {
  const res = await fetch(`${API}/employer/opportunities`, { headers: headers() });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to fetch opportunities');
  return data.opportunities || [];
}

export async function createOpportunity(body) {
  const res = await fetch(`${API}/employer/opportunities`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(body)
  });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to create opportunity');
  return data;
}
