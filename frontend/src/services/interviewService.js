import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  return { ...authHeaders() };
}

export async function startInterview(count = 5) {
  const { data } = await axios.get(`${API}/interview/start`, { params: { count }, headers: headers() });
  return data;
}

export async function getCurrentQuestion() {
  const { data } = await axios.get(`${API}/interview/current`, { headers: headers() });
  return data;
}

export async function nextQuestion() {
  await axios.post(`${API}/interview/next`, {}, { headers: headers() });
}

export async function resetInterview() {
  await axios.post(`${API}/interview/reset`, {}, { headers: headers() });
}

/**
 * AI mock interview - send message and get AI interviewer response.
 * mode: technical | behavioral | coding | systemdesign
 */
export async function sendInterviewMessage(roleId, message, conversationHistory = [], experienceLevel = 'mid', mode = 'technical') {
  const { data } = await axios.post(`${API}/chat/interview`, {
    roleId,
    message: message || 'start',
    conversationHistory,
    experienceLevel,
    mode,
  }, { headers: headers() });
  return data;
}

export async function getInterviewRating(roleId, transcript, experienceLevel = 'mid', mode = 'technical') {
  const { data } = await axios.post(
    `${API}/chat/interview/rate`,
    { roleId, transcript, experienceLevel, mode },
    { headers: headers() }
  );
  return data;
}
