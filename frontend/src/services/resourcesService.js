import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

export async function fetchExternalResources() {
  try {
    const { data } = await axios.get(`${API_BASE}/resources`);
    return data.success ? data : { topics: {}, skillPathToTopics: {}, resourceIndex: {} };
  } catch (e) {
    console.warn('Resources API unavailable:', e.message);
    return { topics: {}, skillPathToTopics: {}, resourceIndex: {} };
  }
}

export async function fetchResourcesForTrack(skillPath) {
  try {
    const { data } = await axios.get(`${API_BASE}/resources/by-track`, {
      params: { skillPath }
    });
    return data.success ? data.resources : [];
  } catch (e) {
    console.warn('Resources by track API unavailable:', e.message);
    return [];
  }
}

export async function fetchResourceBySlug(slug) {
  try {
    const { data } = await axios.get(`${API_BASE}/resources/slug/${encodeURIComponent(slug)}`);
    return data.success ? data.resource : null;
  } catch (e) {
    if (e.response?.status === 404) return null;
    console.warn('Resource by slug API unavailable:', e.message);
    return null;
  }
}
