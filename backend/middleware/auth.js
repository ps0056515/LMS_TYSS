const jwt = require('jsonwebtoken');
const db = require('../db/database');
const JWT_SECRET = process.env.JWT_SECRET || 'skillforge-dev-secret-change-in-production';

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Authentication required' });
  }
  const token = authHeader.slice(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    req.userEmail = decoded.email;
    next();
  } catch (e) {
    return res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
}

function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    const row = db.prepare('SELECT is_admin FROM users WHERE id = ?').get(req.userId);
    if (!row || !row.is_admin) {
      return res.status(403).json({ success: false, error: 'Admin access required' });
    }
    next();
  });
}

function requireTrainer(req, res, next) {
  requireAuth(req, res, () => {
    const row = db.prepare('SELECT is_admin, is_trainer FROM users WHERE id = ?').get(req.userId);
    if (!row || (!row.is_trainer && !row.is_admin)) {
      return res.status(403).json({ success: false, error: 'Trainer access required' });
    }
    next();
  });
}

module.exports = { requireAuth, requireAdmin, requireTrainer, JWT_SECRET };
