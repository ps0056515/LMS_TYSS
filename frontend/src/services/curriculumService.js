import axios from 'axios';
import { courseCurriculum as fallbackCurriculum } from '../data/curriculum';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

/** Build categories from curriculum when API fails. Uses skillPath/technology from days. */
function buildFallbackCategories(curriculum) {
  const byPath = {};
  for (const day of curriculum || []) {
    const name = day.skillPath || day.technology || 'Core Curriculum';
    if (!byPath[name]) byPath[name] = { name, days: [day] };
    else byPath[name].days.push(day);
  }
  const skillPaths = Object.values(byPath);
  if (skillPaths.length === 0) return [];

  const catOrder = [
    { id: 'java', label: 'Java', icon: '☕', paths: ['Java Full Stack', 'Java Fundamentals - Amigoscode'] },
    { id: 'python', label: 'Python', icon: '🐍', paths: ['Python Full Stack'] },
    { id: 'frontend', label: 'Frontend & Web', icon: '🌐', paths: ['Frontend Technologies', 'Deep Dive into Modern Web Development'] },
    { id: 'devops', label: 'DevOps & Cloud', icon: '☁️', paths: ['DevOps', 'Cloud', 'AWS Cloud Practitioner'] },
    { id: 'ai', label: 'AI & Data', icon: '🤖', paths: ['AI - Data'] },
    { id: 'design', label: 'Design', icon: '🎨', paths: ['UX Design'] },
    { id: 'foundations', label: 'Foundations', icon: '📚', paths: ['DSA - Data Structures & Algorithms', 'Core Curriculum'] },
    { id: 'security', label: 'Security', icon: '🔐', paths: ['Cybersecurity Fundamentals'] },
  ];
  const pathByName = {};
  skillPaths.forEach((sp) => { pathByName[sp.name] = sp; });

  const categories = catOrder
    .map((cat) => ({
      id: cat.id,
      label: cat.label,
      icon: cat.icon,
      tracks: (cat.paths || []).map((n) => pathByName[n]).filter(Boolean)
    }))
    .filter((c) => c.tracks.length > 0);

  const used = new Set();
  categories.forEach((c) => c.tracks.forEach((t) => used.add(t.name)));
  const other = skillPaths.filter((sp) => !used.has(sp.name));
  if (other.length) categories.push({ id: 'other', label: 'Other', icon: '📂', tracks: other });
  return categories;
}

/**
 * Fetch curriculum from API (v1 + parsed inbox, merged).
 * Falls back to static curriculum if API fails.
 * @param {string} [skillPath] - Filter by skill path
 */
export async function fetchCurriculum(skillPath) {
  try {
    const params = skillPath ? { skillPath } : {};
    const { data } = await axios.get(`${API_BASE}/lessons`, { params });
    if (data.success) {
      if (data.curriculum?.length) return data.curriculum;
      if (skillPath) return []; // explicit track filter returned empty — don't fall back to other curriculum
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
  const curriculum = fallbackCurriculum;
  const byPath = {};
  for (const day of curriculum || []) {
    const name = day.skillPath || day.technology || 'Core Curriculum';
    if (!byPath[name]) byPath[name] = { name, days: [day] };
    else byPath[name].days.push(day);
  }
  return Object.values(byPath);
}

/**
 * Fetch curriculum grouped by technology category.
 * Returns { categories: [{ id, label, icon, tracks: [{ name, days, ... }] }] }
 */
export async function fetchCategories() {
  try {
    const { data } = await axios.get(`${API_BASE}/lessons`, { params: { groupBy: 'technology' } });
    if (data.success && data.categories?.length) {
      return data.categories;
    }
  } catch (err) {
    console.warn('Categories API unavailable:', err.message);
  }
  return buildFallbackCategories(fallbackCurriculum);
}

/**
 * Fetch syllabus (chapters + lessons) for a track.
 * @param {string} [skillPath]
 */
export async function fetchSyllabus(skillPath) {
  try {
    const params = skillPath ? { skillPath } : {};
    const { data } = await axios.get(`${API_BASE}/lessons/syllabus`, { params });
    if (data.success && data.chapters) return data.chapters;
  } catch (err) {
    console.warn('Syllabus API unavailable:', err.message);
  }
  return [];
}

/**
 * Fetch today's scheduled lessons.
 * @param {string} [date] - YYYY-MM-DD, defaults to today
 */
export async function fetchTodaysLessons(date) {
  try {
    const params = date ? { date } : {};
    const { data } = await axios.get(`${API_BASE}/lessons/today`, { params });
    if (data.success) return data.lessons || [];
  } catch (err) {
    console.warn('Today lessons API unavailable:', err.message);
  }
  return [];
}
