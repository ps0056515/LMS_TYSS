/**
 * RAG (Retrieval-Augmented Generation) for AI tutor.
 * Chunks curriculum content and retrieves relevant lessons for context injection.
 * Uses keyword-based retrieval (no external embeddings) for simplicity.
 */
const { getMergedCurriculum } = require('./curriculumService');

let chunksCache = null;

/**
 * Build searchable chunks from curriculum.
 * Each lesson = one chunk with: day, lessonIndex, title, searchText
 */
function buildChunks() {
  const curriculum = getMergedCurriculum();
  const chunks = [];
  for (const day of curriculum) {
    const lessons = day.lessons || [];
    for (let i = 0; i < lessons.length; i++) {
      const les = lessons[i];
      const parts = [
        day.title || '',
        les.title || '',
        les.description || '',
        (les.descriptionLong || '').slice(0, 500),
        (les.keyPoints || []).join(' '),
        les.summary || ''
      ];
      const searchText = parts.filter(Boolean).join(' ').toLowerCase();
      chunks.push({
        day: day.day,
        lessonIndex: i,
        dayTitle: day.title,
        lessonTitle: les.title,
        skillPath: day.skillPath || day.technology,
        searchText
      });
    }
  }
  return chunks;
}

function getChunks() {
  if (!chunksCache) chunksCache = buildChunks();
  return chunksCache;
}

/**
 * Normalize query: lowercase, split on non-alphanumeric, filter stopwords.
 */
function tokenize(text) {
  const stop = new Set(['the', 'a', 'an', 'is', 'are', 'what', 'how', 'do', 'does', 'can', 'i', 'me', 'my', 'to', 'in', 'on', 'at', 'for', 'of', 'and', 'or', 'it', 'its']);
  return (text || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !stop.has(w));
}

/**
 * Retrieve top-k chunks most relevant to the query.
 * Ranks by keyword overlap; returns formatted context for prompt injection.
 */
function retrieve(query, k = 5) {
  const chunks = getChunks();
  const tokens = tokenize(query);
  if (tokens.length === 0) return null;

  const scored = chunks.map((c) => {
    const text = c.searchText;
    let matches = 0;
    for (const t of tokens) {
      if (text.includes(t)) matches++;
    }
    return { chunk: c, score: matches };
  });

  const top = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.chunk);

  if (top.length === 0) return null;

  const lines = top.map((c) => {
    return `[Day ${c.day}, ${c.lessonTitle}] ${c.dayTitle}: ${c.searchText.slice(0, 200)}...`;
  });
  return `Relevant course content to ground your answer:\n${lines.join('\n\n')}\n\nUse this context when answering. If the question isn't covered here, say so and give a brief general explanation.`;
}

/**
 * Clear cache (call when curriculum changes, e.g. content update).
 */
function clearCache() {
  chunksCache = null;
}

module.exports = {
  retrieve,
  getChunks,
  clearCache
};
