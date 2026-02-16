import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function getRecommendations() {
  try {
    const { data } = await axios.get(`${API}/recommendations`, {
      headers: authHeaders()
    });
    return data;
  } catch (err) {
    if (err?.response?.status === 401) return null;
    console.warn('Recommendations fetch failed:', err);
    return null;
  }
}
