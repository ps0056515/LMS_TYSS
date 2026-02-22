import axios from 'axios';

const API = process.env.REACT_APP_API_URL || '/api';

/**
 * Send message to platform help bot (RAG from internal data only).
 * @param {string} message
 * @param {Array<{role: 'user'|'assistant', content: string}>} conversationHistory
 * @returns {Promise<{ response: string }>}
 */
export async function sendAssistMessage(message, conversationHistory = []) {
  const { data } = await axios.post(`${API}/assist`, {
    message,
    conversationHistory
  });
  if (!data.success) throw new Error(data.error || 'Failed to get help');
  return data;
}
