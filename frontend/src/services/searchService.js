import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function searchCurriculum(query) {
  const { data } = await axios.get(`${API}/search`, { params: { q: query } });
  return data.results || [];
}
