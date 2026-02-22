const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');

const ACHIEVEMENTS = [
  { id: 'first_lesson', name: 'First Steps', desc: 'Complete your first lesson', icon: '🌟' },
  { id: 'streak_3', name: 'On Fire', desc: '3-day streak', icon: '🔥' },
  { id: 'streak_7', name: 'Week Warrior', desc: '7-day streak', icon: '💪' },
  { id: 'halfway', name: 'Halfway There', desc: 'Complete 50% of curriculum', icon: '📈' },
  { id: 'quiz_master', name: 'Quiz Master', desc: 'Score 100% on a lesson quiz', icon: '🧠' },
  { id: 'note_taker', name: 'Note Taker', desc: 'Add 5 lesson notes', icon: '📝' },
  { id: 'explorer', name: 'Explorer', desc: 'Bookmark 3 lessons', icon: '🔖' }
];

router.use(requireAuth);

router.get('/', (req, res) => {
  const userId = req.userId;
  const rows = db.prepare(
    'SELECT day, lesson_index, completed_at, time_spent_seconds, quiz_score FROM progress WHERE user_id = ?'
  ).all(userId);
  const progress = {};
  rows.forEach((r) => {
    progress[`${r.day}-${r.lesson_index}`] = {
      completed: true,
      completedAt: r.completed_at,
      timeSpent: r.time_spent_seconds,
      quizScore: r.quiz_score
    };
  });
  res.json({ success: true, progress });
});

router.post('/', (req, res) => {
  const userId = req.userId;
  const { day, lessonIndex, timeSpentSeconds, quizScore } = req.body;
  if (day == null || lessonIndex == null) {
    return res.status(400).json({ success: false, error: 'day and lessonIndex required' });
  }
  try {
    db.prepare(`
      INSERT OR REPLACE INTO progress (user_id, day, lesson_index, time_spent_seconds, quiz_score, completed_at)
      VALUES (?, ?, ?, ?, ?, datetime('now'))
    `).run(userId, day, lessonIndex, timeSpentSeconds || 0, quizScore ?? null);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.post('/last-visited', (req, res) => {
  const userId = req.userId;
  const { skillPath, day, lessonIndex } = req.body;
  if (!skillPath || day == null || lessonIndex == null) {
    return res.status(400).json({ success: false, error: 'skillPath, day, lessonIndex required' });
  }
  try {
    db.prepare(`
      INSERT INTO user_last_visited (user_id, skill_path, day, lesson_index, updated_at)
      VALUES (?, ?, ?, ?, datetime('now'))
      ON CONFLICT(user_id) DO UPDATE SET
        skill_path = excluded.skill_path,
        day = excluded.day,
        lesson_index = excluded.lesson_index,
        updated_at = datetime('now')
    `).run(userId, skillPath, day, lessonIndex);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.get('/last-visited', (req, res) => {
  const userId = req.userId;
  const row = db.prepare(
    'SELECT skill_path, day, lesson_index FROM user_last_visited WHERE user_id = ?'
  ).get(userId);
  if (!row) return res.json({ success: true, lastVisited: null });
  res.json({
    success: true,
    lastVisited: {
      skillPath: row.skill_path,
      day: row.day,
      lessonIndex: row.lesson_index
    }
  });
});

router.get('/achievements', (req, res) => {
  const userId = req.userId;
  const earned = db.prepare(
    'SELECT achievement_id, earned_at FROM achievements WHERE user_id = ?'
  ).all(userId);
  res.json({
    success: true,
    earned: earned.map((e) => ({
      ...ACHIEVEMENTS.find((a) => a.id === e.achievement_id),
      earnedAt: e.earned_at
    })),
    all: ACHIEVEMENTS
  });
});

router.get('/streak', (req, res) => {
  const userId = req.userId;
  const rows = db.prepare(
    "SELECT DISTINCT date(completed_at) as d FROM progress WHERE user_id = ? ORDER BY d DESC LIMIT 30"
  ).all(userId);
  let streak = 0;
  for (let i = 0; i < rows.length; i++) {
    const d = rows[i].d;
    const expect = new Date();
    expect.setDate(expect.getDate() - i);
    const expectStr = expect.toISOString().slice(0, 10);
    if (d === expectStr) streak++;
    else break;
  }
  res.json({ success: true, streak, totalDays: rows.length });
});

router.post('/notes', (req, res) => {
  const userId = req.userId;
  const { day, lessonIndex, content } = req.body;
  if (day == null || lessonIndex == null) return res.status(400).json({ success: false, error: 'day, lessonIndex required' });
  try {
    db.prepare(`
      INSERT INTO notes (user_id, day, lesson_index, content, updated_at) VALUES (?, ?, ?, ?, datetime('now'))
      ON CONFLICT(user_id, day, lesson_index) DO UPDATE SET content = excluded.content, updated_at = datetime('now')
    `).run(userId, day, lessonIndex, content || '');
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.get('/notes', (req, res) => {
  const userId = req.userId;
  const rows = db.prepare('SELECT day, lesson_index, content FROM notes WHERE user_id = ?').all(userId);
  const notes = {};
  rows.forEach((r) => { notes[`${r.day}-${r.lesson_index}`] = r.content; });
  res.json({ success: true, notes });
});

router.post('/bookmarks', (req, res) => {
  const userId = req.userId;
  const { day, lessonIndex } = req.body;
  if (day == null || lessonIndex == null) return res.status(400).json({ success: false, error: 'day, lessonIndex required' });
  try {
    db.prepare('INSERT OR IGNORE INTO bookmarks (user_id, day, lesson_index) VALUES (?, ?, ?)').run(userId, day, lessonIndex);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

router.delete('/bookmarks/:day/:lessonIndex', (req, res) => {
  const userId = req.userId;
  db.prepare('DELETE FROM bookmarks WHERE user_id = ? AND day = ? AND lesson_index = ?')
    .run(userId, req.params.day, req.params.lessonIndex);
  res.json({ success: true });
});

router.get('/bookmarks', (req, res) => {
  const userId = req.userId;
  const rows = db.prepare('SELECT day, lesson_index FROM bookmarks WHERE user_id = ?').all(userId);
  res.json({ success: true, bookmarks: rows.map((r) => `${r.day}-${r.lesson_index}`) });
});

module.exports = router;
