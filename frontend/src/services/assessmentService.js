import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function headers() {
  return { ...authHeaders(), 'Content-Type': 'application/json' };
}

export async function getAssessmentQuestions() {
  const { data } = await axios.get(`${API}/assessment/questions`);
  return data.questions || [];
}

export async function submitAssessment(answers) {
  const { data } = await axios.post(`${API}/assessment/submit`, { answers }, { headers: headers() });
  return data;
}

export async function getAssessmentResult() {
  const { data } = await axios.get(`${API}/assessment/result`, { headers: headers() });
  return data;
}
