import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  return { ...authHeaders(), 'Content-Type': 'application/json' };
}

export async function getPracticeSets() {
  const { data } = await axios.get(`${API}/practice/sets`);
  return data.sets || [];
}

export async function getPracticeQuestions(track, count = 10, domain, includeCurriculum = false) {
  const { data } = await axios.get(`${API}/practice/questions`, {
    params: { track: track || undefined, domain: domain || undefined, count, includeCurriculum: includeCurriculum ? '1' : undefined }
  });
  return data.questions || [];
}

export async function saveAttempt(payload) {
  const { data } = await axios.post(`${API}/practice/attempt`, payload, { headers: headers() });
  return data;
}

export async function getAttemptHistory() {
  const { data } = await axios.get(`${API}/practice/history`, { headers: headers() });
  return data;
}
