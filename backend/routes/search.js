const express = require('express');
const router = express.Router();
const { getMergedCurriculum } = require('../services/curriculumService');

function buildSearchIndex() {
  const curriculum = getMergedCurriculum();
  const index = [];
  curriculum.forEach((day) => {
    const dayTitle = (day.title || '').toLowerCase();
    const tech = (day.technology || day.title || '').toLowerCase();
    const skillPath = day.skillPath || day.technology || 'Core Curriculum';
    const chapter = day.chapter || day.title;
    (day.lessons || []).forEach((les, idx) => {
      const title = (les.title || '').toLowerCase();
      const desc = (les.description || les.descriptionLong || '').toLowerCase();
      const keyPoints = (les.keyPoints || []).join(' ').toLowerCase();
      const summary = (les.summary || '').toLowerCase();
      const topic = (les.topic || '').toLowerCase();
      const keywords = (les.keywords || []).join(' ').toLowerCase();
      const text = [dayTitle, tech, title, desc, keyPoints, summary, topic, keywords].join(' ');
      index.push({
        day: day.day,
        lessonIndex: idx,
        lessonId: les.id,
        title: les.title,
        dayTitle: day.title,
        skillPath,
        chapter,
        text
      });
    });
  });
  return index;
}

let searchIndex = null;
function getIndex() {
  if (!searchIndex) searchIndex = buildSearchIndex();
  return searchIndex;
}

router.get('/', (req, res) => {
  const q = (req.query.q || '').trim().toLowerCase();
  if (!q || q.length < 2) {
    return res.json({ success: true, results: [] });
  }
  const terms = q.split(/\s+/).filter(Boolean);
  const index = getIndex();
  const scored = index.map((item) => {
    let score = 0;
    terms.forEach((term) => {
      if (item.title.includes(term)) score += 10;
      if (item.dayTitle.includes(term)) score += 5;
      if (item.text.includes(term)) score += 1;
    });
    return { ...item, score };
  }).filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
  res.json({ success: true, results: scored });
});

router.get('/related/:day/:lessonIndex', (req, res) => {
  const day = parseInt(req.params.day, 10);
  const lessonIndex = parseInt(req.params.lessonIndex, 10);
  const curriculum = getMergedCurriculum();
  const dayData = curriculum.find((d) => d.day === day);
  if (!dayData || !dayData.lessons[lessonIndex]) {
    return res.json({ success: true, related: [] });
  }
  const les = dayData.lessons[lessonIndex];
  const keywords = [
    ...(les.keyPoints || []),
    les.title,
    les.description
  ].join(' ').toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const unique = [...new Set(keywords)].slice(0, 5);
  const index = getIndex();
  const related = index
    .filter((item) => item.day !== day || item.lessonIndex !== lessonIndex)
    .map((item) => {
      let score = 0;
      unique.forEach((kw) => {
        if (item.text.includes(kw)) score++;
      });
      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  res.json({ success: true, related });
});

module.exports = router;
