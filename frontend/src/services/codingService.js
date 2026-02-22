import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

export async function getCodingProblems(track, topic, difficulty) {
  const params = new URLSearchParams();
  if (track) params.append('track', track);
  if (topic) params.append('topic', topic);
  if (difficulty) params.append('difficulty', difficulty);
  const { data } = await axios.get(`${API_BASE}/coding/problems?${params}`);
  return data;
}

export async function getCodingProblem(id) {
  const { data } = await axios.get(`${API_BASE}/coding/problems/${id}`);
  return data.problem;
}

export async function getCodingTracks() {
  const { data } = await axios.get(`${API_BASE}/coding/tracks`);
  return data.tracks;
}
