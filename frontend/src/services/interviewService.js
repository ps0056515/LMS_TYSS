import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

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
