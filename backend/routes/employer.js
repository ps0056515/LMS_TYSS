/**
 * Employer Dashboard APIs.
 * Talent pool = learners meeting ALL: curriculum ≥80%, assessment, ≥1 practice, ≥1 AI interview.
 */
const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');
const { getEmployerTalentList, isEmployerSelectable } = require('../services/employerEligibilityService');

/** Populate req.employerContext (orgId, isAdmin). Admin gets org 1. */
function loadEmployerContext(req, res, next) {
  const row = db.prepare('SELECT is_admin FROM users WHERE id = ?').get(req.userId);
  if (!row) return res.status(403).json({ success: false, error: 'User not found' });
  const orgRow = db.prepare('SELECT org_id FROM org_users WHERE user_id = ?').get(req.userId);
  req.employerContext = {
    isAdmin: !!row.is_admin,
    orgId: orgRow?.org_id ?? 1
  };
  next();
}

/** Helper: user can access employer dashboard (admin or in org_users). For MVP, allow all authenticated. */
function canAccessEmployer(req) {
  return true;
}

router.use(requireAuth, loadEmployerContext);

/** GET /api/employer/talent - Browse eligible talent (employer-selectable only) */
router.get('/talent', (req, res) => {
  if (!canAccessEmployer(req)) {
    return res.status(403).json({ success: false, error: 'Employer access required' });
  }
  try {
    const openToOutreachOnly = req.query.openToOutreach === 'true';
    const center = req.query.center || null;
    const minReadiness = req.query.minReadiness ? parseInt(req.query.minReadiness, 10) : null;

    const talent = getEmployerTalentList({ openToOutreachOnly, center, minReadiness });
    res.json({
      success: true,
      talent,
      message: 'All learners have completed curriculum ≥80%, placement assessment, ≥1 practice exam, and ≥1 AI interview.'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** POST /api/employer/contact-request - Request contact with learner */
router.post('/contact-request', (req, res) => {
  if (!canAccessEmployer(req)) {
    return res.status(403).json({ success: false, error: 'Employer access required' });
  }
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, error: 'userId required' });

    if (!isEmployerSelectable(userId)) {
      return res.status(400).json({ success: false, error: 'Learner does not meet employer-selectable criteria' });
    }

    const orgId = req.employerContext?.orgId ?? 1;
    try {
      db.prepare(
        'INSERT INTO contact_requests (org_id, user_id, status) VALUES (?, ?, ?)'
      ).run(orgId, userId, 'pending');
    } catch (e) {
      if (e.message?.includes('UNIQUE')) {
        return res.status(400).json({ success: false, error: 'Contact already requested' });
      }
      throw e;
    }
    res.json({ success: true, message: 'Contact request sent. Learner will be notified.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/employer/contact-requests - List contact requests by org */
router.get('/contact-requests', (req, res) => {
  if (!canAccessEmployer(req)) {
    return res.status(403).json({ success: false, error: 'Employer access required' });
  }
  try {
    const orgId = req.employerContext?.orgId ?? 1;
    const rows = db.prepare(`
      SELECT cr.id, cr.user_id, cr.status, cr.requested_at, cr.responded_at,
             u.display_name, u.email, u.center
      FROM contact_requests cr
      JOIN users u ON u.id = cr.user_id
      WHERE cr.org_id = ?
      ORDER BY cr.requested_at DESC
    `).all(orgId);
    res.json({ success: true, requests: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/employer/opportunities - List opportunities (for current org) */
router.get('/opportunities', (req, res) => {
  if (!canAccessEmployer(req)) {
    return res.status(403).json({ success: false, error: 'Employer access required' });
  }
  try {
    const orgId = req.employerContext?.orgId ?? 1;
    const rows = db.prepare(
      'SELECT * FROM opportunities WHERE org_id = ? ORDER BY created_at DESC'
    ).all(orgId);
    res.json({ success: true, opportunities: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** POST /api/employer/opportunities - Create opportunity */
router.post('/opportunities', (req, res) => {
  if (!canAccessEmployer(req)) {
    return res.status(403).json({ success: false, error: 'Employer access required' });
  }
  try {
    const { title, description, skills, centers, status } = req.body;
    if (!title) return res.status(400).json({ success: false, error: 'title required' });
    const orgId = req.employerContext?.orgId ?? 1;
    const skillsJson = skills ? JSON.stringify(Array.isArray(skills) ? skills : [skills]) : null;
    const centersJson = centers ? JSON.stringify(Array.isArray(centers) ? centers : [centers]) : null;
    const result = db.prepare(
      'INSERT INTO opportunities (org_id, title, description, skills, centers, status) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(orgId, title, description || null, skillsJson, centersJson, status || 'open');
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/employer/centers - List distinct centers for filter */
router.get('/centers', (req, res) => {
  if (!canAccessEmployer(req)) {
    return res.status(403).json({ success: false, error: 'Employer access required' });
  }
  try {
    const path = require('path');
    const fs = require('fs');
    const p = path.join(__dirname, '..', 'data', 'centers.json');
    let centers = [];
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      centers = data.centers || [];
    }
    const dbCenters = db.prepare('SELECT DISTINCT center FROM users WHERE center IS NOT NULL AND center != ?').all('');
    const fromDb = dbCenters.map((r) => r.center).filter(Boolean);
    const combined = [...new Set([...centers, ...fromDb])].sort();
    res.json({ success: true, centers: combined });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
