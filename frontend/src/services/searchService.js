import axios from 'axios';

const API = process.env.REACT_APP_API_URL || '/api';

/**
 * Search lessons globally. Returns results with skillPath for direct linking.
 * @param {string} query
 * @returns {Array<{ day, lessonIndex, title, dayTitle, skillPath }>}
 */
export async function searchCurriculum(query) {
  const { data } = await axios.get(`${API}/search`, { params: { q: query } });
  return data.results || [];
}
