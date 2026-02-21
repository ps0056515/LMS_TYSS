const express = require('express');
const router = express.Router();
const { getMergedCurriculum } = require('../services/curriculumService');

/**
 * Extract flashcards from curriculum keyPoints.
 * Each keyPoint becomes a card: term = lesson title, definition = keyPoint text.
 */
function extractFlashcards(curriculum) {
  const cards = [];
  for (const day of curriculum) {
    const track = day.skillPath || day.technology || day.title || 'General';
    const lessons = day.lessons || [];
    for (const lesson of lessons) {
      const kp = lesson.keyPoints || [];
      const title = lesson.title || day.title || 'Untitled';
      for (const pt of kp) {
        const def = typeof pt === 'string' ? pt : String(pt);
        if (def.trim()) {
          cards.push({
            term: title,
            definition: def,
            track
          });
        }
      }
    }
  }
  return cards;
}

/** GET /flashcards — list available tracks */
router.get('/flashcards', (req, res) => {
  const curriculum = getMergedCurriculum();
  const cards = extractFlashcards(curriculum);
  const byTrack = {};
  cards.forEach((c) => {
    if (!byTrack[c.track]) byTrack[c.track] = 0;
    byTrack[c.track]++;
  });
  const tracks = Object.entries(byTrack)
    .filter(([_, count]) => count > 0)
    .map(([track, count]) => ({ track, count }))
    .sort((a, b) => b.count - a.count);
  res.json({ success: true, tracks });
});

/** GET /flashcards/cards — get cards, optionally filtered by track */
router.get('/flashcards/cards', (req, res) => {
  const track = req.query.track || '';
  const curriculum = getMergedCurriculum();
  let cards = extractFlashcards(curriculum);
  if (track) cards = cards.filter((c) => c.track === track);
  res.json({ success: true, cards });
});

module.exports = router;
