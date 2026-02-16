const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');
const {
  PROJECTS,
  CODE_MAX_LENGTH,
  isValidProjectId,
  isValidStatus
} = require('../data/projects');

router.get('/list', (req, res) => {
  const { skillPath } = req.query;
  let projects = PROJECTS;
  if (skillPath && typeof skillPath === 'string') {
    projects = projects.filter((p) => p.skillPath === skillPath);
  }
  res.json({ success: true, projects });
});

router.get('/submission/:projectId', requireAuth, (req, res) => {
  const userId = req.userId;
  const projectId = String(req.params.projectId || '').trim();
  if (!projectId) {
    return res.status(400).json({ success: false, error: 'projectId required' });
  }
  if (!isValidProjectId(projectId)) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  const row = db.prepare('SELECT code, status FROM project_submissions WHERE user_id = ? AND project_id = ?').get(userId, projectId);
  res.json({ success: true, submission: row ? { code: row.code, status: row.status } : null });
});

router.post('/submit', requireAuth, (req, res) => {
  const userId = req.userId;
  const projectId = String(req.body.projectId || '').trim();
  const code = typeof req.body.code === 'string' ? req.body.code : '';
  const status = isValidStatus(req.body.status) ? req.body.status : 'submitted';

  if (!projectId) {
    return res.status(400).json({ success: false, error: 'projectId is required' });
  }
  if (!isValidProjectId(projectId)) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  if (code.length > CODE_MAX_LENGTH) {
    return res.status(400).json({
      success: false,
      error: `Code exceeds maximum length of ${CODE_MAX_LENGTH} characters`
    });
  }
  if (status === 'submitted' && code.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Code cannot be empty when submitting. Add your solution or save as draft.'
    });
  }

  try {
    const existing = db.prepare('SELECT id FROM project_submissions WHERE user_id = ? AND project_id = ?').get(userId, projectId);
    if (existing) {
      db.prepare('UPDATE project_submissions SET code = ?, status = ?, submitted_at = datetime("now") WHERE id = ?').run(code, status, existing.id);
    } else {
      db.prepare('INSERT INTO project_submissions (user_id, project_id, code, status, submitted_at) VALUES (?, ?, ?, ?, datetime("now"))').run(userId, projectId, code, status);
    }
    res.json({ success: true });
  } catch (e) {
    console.error('Project submit error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router;
