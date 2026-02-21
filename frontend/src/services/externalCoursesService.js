import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

export async function fetchExternalCourses() {
  try {
    const { data } = await axios.get(`${API_BASE}/external-courses`);
    return data.success ? data : { topics: [], courses: [], paths: [] };
  } catch (e) {
    console.warn('External courses API unavailable:', e.message);
    return { topics: [], courses: [], paths: [] };
  }
}

export async function fetchCourseById(courseId) {
  try {
    const { data } = await axios.get(`${API_BASE}/external-courses/${courseId}`);
    return data.success ? data.course : null;
  } catch (e) {
    console.warn('Course API unavailable:', e.message);
    return null;
  }
}
