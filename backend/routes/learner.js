/**
 * Learner-facing APIs: browse opportunities, respond to employer contact requests.
 */
const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { requireAuth } = require('../middleware/auth');

/** GET /api/learner/opportunities - List all open opportunities (for learners to browse) */
router.get('/opportunities', requireAuth, (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT o.id, o.title, o.description, o.skills, o.centers, o.created_at, org.name as org_name
      FROM opportunities o
      LEFT JOIN organizations org ON org.id = o.org_id
      WHERE o.status = 'open'
      ORDER BY o.created_at DESC
    `).all();
    res.json({ success: true, opportunities: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /api/learner/contact-requests - Pending contact requests for logged-in learner */
router.get('/contact-requests', requireAuth, (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT cr.id, cr.org_id, cr.status, cr.requested_at,
             o.name as org_name
      FROM contact_requests cr
      LEFT JOIN organizations o ON o.id = cr.org_id
      WHERE cr.user_id = ? AND cr.status = 'pending'
      ORDER BY cr.requested_at DESC
    `).all(req.userId);
    res.json({ success: true, requests: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** PATCH /api/learner/contact-requests/:id - Accept or decline */
router.patch('/contact-requests/:id', requireAuth, (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { action } = req.body; // 'accept' | 'decline'
    if (!id || !['accept', 'decline'].includes(action)) {
      return res.status(400).json({ success: false, error: 'Invalid request' });
    }
    const row = db.prepare('SELECT * FROM contact_requests WHERE id = ? AND user_id = ?').get(id, req.userId);
    if (!row) return res.status(404).json({ success: false, error: 'Request not found' });
    if (row.status !== 'pending') {
      return res.status(400).json({ success: false, error: 'Request already responded' });
    }
    const newStatus = action === 'accept' ? 'approved' : 'declined';
    db.prepare('UPDATE contact_requests SET status = ?, responded_at = datetime(\'now\') WHERE id = ?').run(newStatus, id);
    res.json({ success: true, status: newStatus });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
