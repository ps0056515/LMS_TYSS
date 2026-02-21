const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  const token = localStorage.getItem('skillforge-token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function parseJsonResponse(res, context) {
  const text = await res.text();
  const contentType = res.headers.get('Content-Type') || '';
  if (contentType.includes('text/html') || text.trim().startsWith('<!')) {
    throw new Error('API returned HTML. Is the backend running?');
  }
  try {
    return text ? JSON.parse(text) : {};
  } catch (e) {
    throw new Error(`Invalid API response (${context}): ${text.slice(0, 100)}`);
  }
}

export async function getTrainerOverview() {
  const res = await fetch(`${API}/trainer/overview`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getTrainerOverview');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch overview');
  return data;
}

export async function getTrainerContent() {
  const res = await fetch(`${API}/trainer/content`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getTrainerContent');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch content');
  return data;
}

export async function getTrainerContentById(id) {
  const res = await fetch(`${API}/trainer/content/${id}`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getTrainerContentById');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch content');
  return data;
}

export async function createTrainerContent(payload) {
  const res = await fetch(`${API}/trainer/content`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(payload)
  });
  const data = await parseJsonResponse(res, 'createTrainerContent');
  if (!res.ok) throw new Error(data.error || 'Failed to create content');
  return data;
}

export async function updateTrainerContent(id, payload) {
  const res = await fetch(`${API}/trainer/content/${id}`, {
    method: 'PATCH',
    headers: headers(),
    body: JSON.stringify(payload)
  });
  const data = await parseJsonResponse(res, 'updateTrainerContent');
  if (!res.ok) throw new Error(data.error || 'Failed to update content');
  return data;
}

export async function deleteTrainerContent(id) {
  const res = await fetch(`${API}/trainer/content/${id}`, {
    method: 'DELETE',
    headers: headers()
  });
  const data = await parseJsonResponse(res, 'deleteTrainerContent');
  if (!res.ok) throw new Error(data.error || 'Failed to delete content');
  return data;
}
