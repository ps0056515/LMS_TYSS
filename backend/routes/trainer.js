/**
 * Trainer content API – CRUD for trainer-submitted lessons.
 * Requires is_trainer or is_admin.
 */
const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireTrainer } = require('../middleware/auth');

// JSON fields: key_points, hints, pitfalls, progressive_levels, resources, quiz
function toDb(row) {
  if (!row) return null;
  const r = { ...row };
  ['key_points', 'hints', 'pitfalls', 'progressive_levels', 'resources', 'quiz'].forEach((f) => {
    if (r[f] != null && typeof r[f] === 'string') {
      try {
        r[f] = JSON.parse(r[f]);
      } catch {
        r[f] = r[f] ? [r[f]] : [];
      }
    }
    if (r[f] == null) r[f] = [];
  });
  return r;
}

function toStorage(val) {
  if (val == null) return null;
  if (Array.isArray(val)) return JSON.stringify(val);
  if (typeof val === 'string') return val;
  return JSON.stringify([]);
}

// GET /api/trainer/content – list trainer's own content
router.get('/content', requireTrainer, (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT * FROM trainer_content WHERE user_id = ? ORDER BY updated_at DESC
    `).all(req.userId);
    res.json({ success: true, content: rows.map(toDb) });
  } catch (e) {
    console.error('Trainer list error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// GET /api/trainer/content/:id – get one
router.get('/content/:id', requireTrainer, (req, res) => {
  const row = db.prepare('SELECT * FROM trainer_content WHERE id = ? AND user_id = ?').get(
    parseInt(req.params.id, 10),
    req.userId
  );
  if (!row) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, content: toDb(row) });
});

// POST /api/trainer/content – create
router.post('/content', requireTrainer, (req, res) => {
  const body = req.body || {};
  try {
    const stmt = db.prepare(`
      INSERT INTO trainer_content (
        user_id, title, technology, skill_path, day_title, duration, difficulty,
        scenario, description, key_points, code_example, summary, exercise,
        starter_code, solution_code, hints, pitfalls, industry_context,
        progressive_levels, resources, quiz, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      req.userId,
      (body.title || '').trim().slice(0, 500) || null,
      (body.technology || '').trim().slice(0, 200) || null,
      (body.skill_path || '').trim().slice(0, 200) || null,
      (body.day_title || '').trim().slice(0, 200) || null,
      (body.duration || '45 min').trim().slice(0, 50) || '45 min',
      (body.difficulty || 'intermediate').trim().slice(0, 20) || 'intermediate',
      (body.scenario || '').trim().slice(0, 2000) || null,
      (body.description || '').trim().slice(0, 10000) || null,
      toStorage(body.key_points),
      (body.code_example || '').trim().slice(0, 10000) || null,
      (body.summary || '').trim().slice(0, 2000) || null,
      (body.exercise || '').trim().slice(0, 2000) || null,
      (body.starter_code || '').trim().slice(0, 10000) || null,
      (body.solution_code || '').trim().slice(0, 10000) || null,
      toStorage(body.hints),
      toStorage(body.pitfalls),
      (body.industry_context || '').trim().slice(0, 1000) || null,
      toStorage(body.progressive_levels),
      toStorage(body.resources),
      toStorage(body.quiz),
      (body.status || 'draft').trim() === 'submitted' ? 'submitted' : 'draft'
    );
    const id = db.prepare('SELECT last_insert_rowid() as id').get().id;
    const row = db.prepare('SELECT * FROM trainer_content WHERE id = ?').get(id);
    res.status(201).json({ success: true, content: toDb(row) });
  } catch (e) {
    console.error('Trainer create error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// PATCH /api/trainer/content/:id – update
router.patch('/content/:id', requireTrainer, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const existing = db.prepare('SELECT id FROM trainer_content WHERE id = ? AND user_id = ?').get(id, req.userId);
  if (!existing) return res.status(404).json({ success: false, error: 'Not found' });

  const body = req.body || {};
  const fields = [];
  const values = [];

  const textFields = ['title', 'technology', 'skill_path', 'day_title', 'duration', 'difficulty',
    'scenario', 'description', 'code_example', 'summary', 'exercise', 'starter_code',
    'solution_code', 'industry_context'];
  textFields.forEach((f) => {
    if (body[f] !== undefined) {
      fields.push(`${f} = ?`);
      const v = String(body[f] ?? '').trim();
      const max = ['title', 'technology', 'skill_path', 'day_title'].includes(f) ? 500 : (f === 'description' || f === 'code_example' || f === 'starter_code' || f === 'solution_code' ? 10000 : 2000);
      values.push(v.slice(0, max) || null);
    }
  });

  const jsonFields = ['key_points', 'hints', 'pitfalls', 'progressive_levels', 'resources', 'quiz'];
  jsonFields.forEach((f) => {
    if (body[f] !== undefined) {
      fields.push(`${f} = ?`);
      values.push(toStorage(body[f]));
    }
  });

  if (body.status !== undefined) {
    fields.push('status = ?');
    values.push((body.status || 'draft').trim() === 'submitted' ? 'submitted' : 'draft');
  }

  if (fields.length === 0) {
    const row = db.prepare('SELECT * FROM trainer_content WHERE id = ?').get(id);
    return res.json({ success: true, content: toDb(row) });
  }

  fields.push("updated_at = datetime('now')");
  values.push(id);

  try {
    db.prepare(`UPDATE trainer_content SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    const row = db.prepare('SELECT * FROM trainer_content WHERE id = ?').get(id);
    res.json({ success: true, content: toDb(row) });
  } catch (e) {
    console.error('Trainer update error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// DELETE /api/trainer/content/:id – soft delete or hard delete draft
router.delete('/content/:id', requireTrainer, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const row = db.prepare('SELECT id, status FROM trainer_content WHERE id = ? AND user_id = ?').get(id, req.userId);
  if (!row) return res.status(404).json({ success: false, error: 'Not found' });

  try {
    db.prepare('DELETE FROM trainer_content WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (e) {
    console.error('Trainer delete error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// GET /api/trainer/overview – stats for dashboard
router.get('/overview', requireTrainer, (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT status, COUNT(*) as count FROM trainer_content WHERE user_id = ? GROUP BY status
    `).all(req.userId);
    const stats = { draft: 0, submitted: 0, published: 0 };
    rows.forEach((r) => { stats[r.status] = r.count; });
    res.json({ success: true, stats });
  } catch (e) {
    console.error('Trainer overview error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router;
