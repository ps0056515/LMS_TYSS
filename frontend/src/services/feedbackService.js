import axios from 'axios';
import { authHeaders } from './authService';

const API = process.env.REACT_APP_API_URL || '/api';

function headers() {
  return { ...authHeaders(), 'Content-Type': 'application/json' };
}

export async function submitRating(day, lessonIndex, rating, feedbackText) {
  try {
    await axios.post(
      `${API}/feedback/rating`,
      { day, lessonIndex, rating, feedbackText },
      { headers: headers() }
    );
  } catch (e) {
    console.warn('Could not submit rating:', e);
  }
}

export async function logEvent(day, lessonIndex, eventType, payload) {
  try {
    await axios.post(
      `${API}/feedback/event`,
      { day, lessonIndex, eventType, payload },
      { headers: headers() }
    );
  } catch (e) {
    console.warn('Could not log event:', e);
  }
}
