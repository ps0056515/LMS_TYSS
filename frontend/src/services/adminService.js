const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  const token = localStorage.getItem('skillforge-token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function parseJsonResponse(res, context) {
  const contentType = res.headers.get('Content-Type') || '';
  const text = await res.text();
  if (contentType.includes('text/html') || text.trim().startsWith('<!')) {
    throw new Error(
      `API returned HTML instead of JSON. Is the backend running on port 5000? ` +
      `(Run: cd backend && npm start). Check REACT_APP_API_URL in .env`
    );
  }
  try {
    return text ? JSON.parse(text) : {};
  } catch (e) {
    throw new Error(`Invalid API response (${context}): ${text.slice(0, 100)}`);
  }
}

export async function getEligible() {
  const res = await fetch(`${API}/admin/eligible`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getEligible');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch eligible learners');
  return data;
}

export async function getAnalytics() {
  const res = await fetch(`${API}/admin/analytics`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getAnalytics');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch analytics');
  return data;
}

export async function getLearners() {
  const res = await fetch(`${API}/admin/learners`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getLearners');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch learners');
  return data;
}

export async function getLearner(id) {
  const res = await fetch(`${API}/admin/learners/${id}`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getLearner');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch learner');
  return data;
}

export async function getAudit() {
  const res = await fetch(`${API}/admin/audit`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getAudit');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch audit');
  return data;
}

export async function getContent() {
  const res = await fetch(`${API}/admin/content`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getContent');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch content');
  return data;
}

export async function updateLessonContent(day, lessonIndex, content) {
  const res = await fetch(`${API}/admin/content/${day}/${lessonIndex}`, {
    method: 'PATCH',
    headers: headers(),
    body: JSON.stringify(content)
  });
  const data = await parseJsonResponse(res, 'updateLessonContent');
  if (!res.ok) throw new Error(data.error || 'Failed to update content');
  return data;
}

export async function approveLesson(day, lessonIndex) {
  const res = await fetch(`${API}/admin/content/${day}/${lessonIndex}/approve`, {
    method: 'POST',
    headers: headers()
  });
  const data = await parseJsonResponse(res, 'approveLesson');
  if (!res.ok) throw new Error(data.error || 'Failed to approve');
  return data;
}

export async function getFeedbackSummary() {
  const res = await fetch(`${API}/admin/feedback-summary`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getFeedbackSummary');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch feedback');
  return data;
}

export async function getJobAlignment() {
  const res = await fetch(`${API}/admin/job-alignment`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getJobAlignment');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch job alignment');
  return data;
}

export async function getInterviewStats() {
  const res = await fetch(`${API}/admin/interview-stats`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getInterviewStats');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch AI interview stats');
  return data;
}

export async function getSchedule() {
  const res = await fetch(`${API}/admin/schedule`, { headers: headers() });
  const data = await parseJsonResponse(res, 'getSchedule');
  if (!res.ok) throw new Error(data.error || 'Failed to fetch schedule');
  return data;
}

export async function updateSchedule(date, lessons) {
  const res = await fetch(`${API}/admin/schedule`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify({ date, lessons })
  });
  const data = await parseJsonResponse(res, 'updateSchedule');
  if (!res.ok) throw new Error(data.error || 'Failed to update schedule');
  return data;
}
