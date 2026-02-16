/**
 * In-memory cache service with TTL support.
 * Used for lesson introductions, FAQs, and code explanations.
 */
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

const cache = new Map();

const cacheService = {
  /**
   * Get cached value. Returns null if expired or not found.
   * @param {string} key - Cache key
   * @returns {*} Cached value or null
   */
  get(key) {
    const entry = cache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
      cache.delete(key);
      return null;
    }
    return entry.value;
  },

  /**
   * Store value in cache with timestamp.
   * @param {string} key - Cache key
   * @param {*} value - Value to cache
   */
  set(key, value) {
    cache.set(key, {
      value,
      timestamp: Date.now()
    });
  },

  /**
   * Clear all cached entries.
   */
  clear() {
    cache.clear();
  },

  /**
   * Generate cache key for lesson intro.
   * @param {number} day - Day number
   * @param {number} lesson - Lesson index
   */
  lessonIntroKey(day, lesson) {
    return `lesson-intro-${day}-${lesson}`;
  },

  /**
   * Generate cache key for code explanation.
   * @param {string} code - Code content
   * @param {string} language - Programming language
   */
  codeExplainKey(code, language) {
    const hash = Buffer.from(code).toString('base64').slice(0, 32);
    return `code-explain-${language}-${hash}`;
  }
};

module.exports = cacheService;
