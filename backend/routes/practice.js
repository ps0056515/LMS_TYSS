const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');
const questions = require('../data/practiceQuestions');
const { getMergedCurriculum } = require('../services/curriculumService');

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Curriculum skillPath → practice track (questions use shorter names) */
const SKILLPATH_TO_PRACTICE = {
  'DSA - Data Structures & Algorithms': 'DSA',
  'Frontend Technologies': 'Frontend',
  'Deep Dive into Modern Web Development': 'Frontend',
  'Java Fundamentals - Amigoscode': 'Java Full Stack',
  'Java Full Stack Advanced': 'Java Full Stack',
  'Java Certification': 'Java Certification',
  'AWS Cloud Practitioner': 'AWS Cloud Practitioner',
  'Python Full Stack Advanced': 'Python Full Stack'
};

function resolvePracticeTrack(track) {
  return SKILLPATH_TO_PRACTICE[track] || track;
}

function getQuestionPool(track, domain, difficulty) {
  const resolved = track ? resolvePracticeTrack(track) : '';
  let pool = resolved ? questions.filter((q) => q.track === resolved) : [...questions];
  if (domain) pool = pool.filter((q) => (q.domain || q.track) === domain);
  if (difficulty) pool = pool.filter((q) => (q.difficulty || '').toLowerCase() === difficulty.toLowerCase());
  return pool;
}

/** GET /practice/sets — list practice sets by track + domains */
router.get('/practice/sets', (req, res) => {
  const byTrack = {};
  const domainsByTrack = {};
  questions.forEach((q) => {
    if (!byTrack[q.track]) byTrack[q.track] = 0;
    byTrack[q.track]++;
    const d = q.domain || q.track;
    if (d && q.track) {
      if (!domainsByTrack[q.track]) domainsByTrack[q.track] = new Set();
      domainsByTrack[q.track].add(d);
    }
  });
  const sets = Object.entries(byTrack).map(([track, count]) => ({
    track,
    count,
    domains: domainsByTrack[track] ? [...domainsByTrack[track]] : []
  }));
  res.json({ success: true, sets });
});

/** Track → curriculum skillPath aliases (practice track names may differ from curriculum) */
const TRACK_ALIASES = {
  'DSA': ['DSA', 'DSA - Data Structures & Algorithms'],
  'Frontend': ['Frontend', 'Frontend Technologies'],
  'AWS / Cloud': ['AWS / Cloud', 'Cloud', 'AWS Cloud Practitioner']
};

function curriculumMatchesTrack(day, track) {
  if (!track) return true;
  const sp = day.skillPath || day.technology || day.title || '';
  if (track === sp) return true;
  const aliases = TRACK_ALIASES[track];
  if (aliases && aliases.includes(sp)) return true;
  return false;
}

/** GET /practice/questions — get questions for a track (optional domain, difficulty, curriculum merge) */
router.get('/practice/questions', (req, res) => {
  const track = req.query.track || '';
  const domain = req.query.domain || '';
  const difficulty = req.query.difficulty || '';
  const includeCurriculum = req.query.includeCurriculum === '1';
  const count = Math.min(parseInt(req.query.count, 10) || 10, 80);
  let pool = getQuestionPool(track, domain || undefined, difficulty || undefined);
  if (includeCurriculum) {
    const curriculum = getMergedCurriculum();
    curriculum.forEach((day) => {
      if (!curriculumMatchesTrack(day, track)) return;
      (day.lessons || []).forEach((les, li) => {
        (les.quiz || []).forEach((q, qi) => {
          if (q.q && q.options && q.options.length) {
            pool = pool.concat([{
              id: `cq-${day.day}-${li}-${qi}`,
              track: day.skillPath || day.technology || day.title || '',
              domain: day.title,
              q: q.q,
              options: q.options,
              correct: q.correct ?? 0,
              answer: q.options?.[q.correct],
              explanation: q.explanation || ''
            }]);
          }
        });
      });
    });
  }
  const selected = shuffle(pool).slice(0, count);
  res.json({ success: true, questions: selected });
});

/** POST /practice/attempt — save attempt (requires auth) */
router.post('/practice/attempt', requireAuth, (req, res) => {
  const userId = req.userId;
  const { track, mode, correct, total, score_pct, answers_json, domain_scores } = req.body;
  if (!track || !mode || typeof correct !== 'number' || typeof total !== 'number') {
    return res.status(400).json({ success: false, error: 'track, mode, correct, total required' });
  }
  try {
    db.prepare(
      `INSERT INTO practice_attempts (user_id, track, mode, correct, total, score_pct, answers_json, domain_scores)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(userId, track, mode, correct, total, score_pct || (total ? (correct / total) * 100 : 0), JSON.stringify(answers_json || {}), JSON.stringify(domain_scores || {}));
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/** GET /practice/history — get user's attempt history */
router.get('/practice/history', requireAuth, (req, res) => {
  const userId = req.userId;
  const limit = Math.min(parseInt(req.query.limit, 10) || 20, 50);
  const rows = db.prepare(
    `SELECT id, track, mode, correct, total, score_pct, domain_scores, completed_at
     FROM practice_attempts WHERE user_id = ? ORDER BY completed_at DESC LIMIT ?`
  ).all(userId, limit);
  const weakDomains = {};
  rows.forEach((r) => {
    if (r.domain_scores) {
      try {
        const ds = JSON.parse(r.domain_scores);
        Object.entries(ds).forEach(([d, pct]) => {
          if (pct < 70 && !weakDomains[d]) weakDomains[d] = { count: 0, totalPct: 0 };
          if (pct < 70) {
            weakDomains[d].count++;
            weakDomains[d].totalPct += pct;
          }
        });
      } catch (_) {}
    }
  });
  const weakAreas = Object.entries(weakDomains)
    .map(([d, v]) => ({ domain: d, avgPct: Math.round(v.totalPct / v.count) }))
    .sort((a, b) => a.avgPct - b.avgPct)
    .slice(0, 5);
  res.json({ success: true, attempts: rows, weakAreas });
});

/** GET /practice/curriculum-quiz — merge curriculum quiz into pool */
router.get('/practice/curriculum-quiz', (req, res) => {
  const curriculum = getMergedCurriculum();
  const quizQuestions = [];
  curriculum.forEach((day) => {
    const track = day.skillPath || day.technology || day.title || '';
    (day.lessons || []).forEach((les, li) => {
      (les.quiz || []).forEach((q, qi) => {
        if (q.q && q.options && q.options.length) {
          quizQuestions.push({
            id: `cq-${day.day}-${li}-${qi}`,
            track,
            q: q.q,
            options: q.options,
            correct: q.correct ?? 0,
            answer: q.options?.[q.correct],
            explanation: q.explanation || ''
          });
        }
      });
    });
  });
  res.json({ success: true, questions: quizQuestions, total: quizQuestions.length });
});

module.exports = router;
