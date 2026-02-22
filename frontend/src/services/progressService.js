import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  return { ...authHeaders(), 'Content-Type': 'application/json' };
}

export async function getProgress() {
  const { data } = await axios.get(`${API}/progress`, { headers: headers() });
  return data.progress || {};
}

export async function saveProgress(day, lessonIndex, options = {}) {
  await axios.post(`${API}/progress`, {
    day,
    lessonIndex,
    timeSpentSeconds: options.timeSpentSeconds,
    quizScore: options.quizScore
  }, { headers: headers() });
}

export async function getAchievements() {
  const { data } = await axios.get(`${API}/progress/achievements`, { headers: headers() });
  return data;
}

export async function getStreak() {
  const { data } = await axios.get(`${API}/progress/streak`, { headers: headers() });
  return data;
}

export async function getNotes() {
  const { data } = await axios.get(`${API}/progress/notes`, { headers: headers() });
  return data.notes || {};
}

export async function saveNote(day, lessonIndex, content) {
  await axios.post(`${API}/progress/notes`, { day, lessonIndex, content }, { headers: headers() });
}

export async function addBookmark(day, lessonIndex) {
  await axios.post(`${API}/progress/bookmarks`, { day, lessonIndex }, { headers: headers() });
}

export async function removeBookmark(day, lessonIndex) {
  await axios.delete(`${API}/progress/bookmarks/${day}/${lessonIndex}`, { headers: headers() });
}

export async function getBookmarks() {
  const { data } = await axios.get(`${API}/progress/bookmarks`, { headers: headers() });
  return data.bookmarks || [];
}

export async function saveLastVisited(skillPath, day, lessonIndex) {
  await axios.post(
    `${API}/progress/last-visited`,
    { skillPath, day, lessonIndex },
    { headers: headers() }
  );
}

export async function getLastVisited() {
  const { data } = await axios.get(`${API}/progress/last-visited`, { headers: headers() });
  return data.lastVisited || null;
}
