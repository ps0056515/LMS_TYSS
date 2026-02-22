const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  const token = localStorage.getItem('skillforge-token');
  return { ...(token ? { Authorization: `Bearer ${token}` } : {}) };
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

export async function getContactRequests() {
  const res = await fetch(`${API}/learner/contact-requests`, { headers: headers() });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to fetch');
  return data.requests || [];
}

export async function respondToContactRequest(id, action) {
  const res = await fetch(`${API}/learner/contact-requests/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...headers() },
    body: JSON.stringify({ action })
  });
  const data = await parseJson(res);
  if (!res.ok) throw new Error(data.error || 'Failed to respond');
  return data;
}
