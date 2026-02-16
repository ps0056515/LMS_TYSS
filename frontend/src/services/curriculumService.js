import axios from 'axios';
import { courseCurriculum as fallbackCurriculum } from '../data/curriculum';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Fetch curriculum from API (v1 + parsed inbox, merged).
 * Falls back to static curriculum if API fails.
 * @param {string} [skillPath] - Filter by skill path
 */
export async function fetchCurriculum(skillPath) {
  try {
    const params = skillPath ? { skillPath } : {};
    const { data } = await axios.get(`${API_BASE}/lessons`, { params });
    if (data.success && data.curriculum?.length) {
      return data.curriculum;
    }
  } catch (err) {
    console.warn('Curriculum API unavailable, using static fallback:', err.message);
  }
  return fallbackCurriculum;
}

/**
 * Fetch curriculum grouped by skill path.
 * Returns { skillPaths: [{ name, days }] }
 */
export async function fetchSkillPaths() {
  try {
    const { data } = await axios.get(`${API_BASE}/lessons`, { params: { groupBy: 'skillPath' } });
    if (data.success && data.skillPaths?.length) {
      return data.skillPaths;
    }
  } catch (err) {
    console.warn('Skill paths API unavailable:', err.message);
  }
  return [];
}
