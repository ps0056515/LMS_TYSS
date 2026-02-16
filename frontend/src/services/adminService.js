const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function headers() {
  const token = localStorage.getItem('skillforge-token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

export async function getEligible() {
  const res = await fetch(`${API}/admin/eligible`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch eligible learners');
  return data;
}

export async function getAnalytics() {
  const res = await fetch(`${API}/admin/analytics`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch analytics');
  return data;
}

export async function getLearners() {
  const res = await fetch(`${API}/admin/learners`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch learners');
  return data;
}

export async function getLearner(id) {
  const res = await fetch(`${API}/admin/learners/${id}`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch learner');
  return data;
}

export async function getAudit() {
  const res = await fetch(`${API}/admin/audit`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch audit');
  return data;
}

export async function getContent() {
  const res = await fetch(`${API}/admin/content`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch content');
  return data;
}

export async function updateLessonContent(day, lessonIndex, content) {
  const res = await fetch(`${API}/admin/content/${day}/${lessonIndex}`, {
    method: 'PATCH',
    headers: headers(),
    body: JSON.stringify(content)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update content');
  return data;
}

export async function approveLesson(day, lessonIndex) {
  const res = await fetch(`${API}/admin/content/${day}/${lessonIndex}/approve`, {
    method: 'POST',
    headers: headers()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to approve');
  return data;
}
