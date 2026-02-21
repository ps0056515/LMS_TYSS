import axios from 'axios';

const API = process.env.REACT_APP_API_URL || '/api';

export async function getFlashcardTracks() {
  const { data } = await axios.get(`${API}/flashcards`);
  return data.tracks || [];
}

export async function getFlashcards(track) {
  const { data } = await axios.get(`${API}/flashcards/cards`, {
    params: track ? { track } : {}
  });
  return data.cards || [];
}
