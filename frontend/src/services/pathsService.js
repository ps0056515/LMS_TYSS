const API_BASE = process.env.REACT_APP_API_URL || '/api';

async function parsePathsResponse(res) {
  const contentType = res.headers.get('Content-Type') || '';
  const text = await res.text();
  if (contentType.includes('text/html') || text.trim().startsWith('<!')) {
    throw new Error(
      'API returned HTML instead of JSON. Is the backend running? (cd backend && npm start)'
    );
  }
  try {
    return text ? JSON.parse(text) : {};
  } catch (e) {
    throw new Error(`Invalid API response: ${text.slice(0, 80)}…`);
  }
}

/**
 * Fetch career paths + technology categories for /paths page
 * @returns {{ careerPaths: Array, categories: Array }}
 */
export async function fetchPaths() {
  const res = await fetch(`${API_BASE}/paths`);
  const data = await parsePathsResponse(res);
  if (!res.ok) throw new Error(data.error || 'Failed to load paths');
  if (!data.success) throw new Error(data.error || 'Failed to load paths');
  return {
    careerPaths: data.careerPaths || [],
    categories: data.categories || []
  };
}
