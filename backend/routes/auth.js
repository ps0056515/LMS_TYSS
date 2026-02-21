const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db/database');
const { JWT_SECRET, requireAuth } = require('../middleware/auth');

const SALT_ROUNDS = 10;
const TOKEN_EXPIRY = '7d';

router.post('/register', async (req, res) => {
  const { email, password, displayName } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password required' });
  }
  const emailLower = String(email).trim().toLowerCase();
  if (emailLower.length < 3) return res.status(400).json({ success: false, error: 'Invalid email' });
  if (String(password).length < 6) return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });

  try {
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(emailLower);
    if (existing) return res.status(400).json({ success: false, error: 'Email already registered' });

    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const name = (displayName || emailLower.split('@')[0] || 'Student').trim().slice(0, 100);
    db.prepare('INSERT INTO users (email, password_hash, display_name) VALUES (?, ?, ?)').run(emailLower, hash, name);
    const row = db.prepare('SELECT id, email, display_name, is_admin, is_trainer FROM users WHERE email = ?').get(emailLower);
    const token = jwt.sign({ userId: row.id, email: row.email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
    db.prepare('UPDATE users SET last_login_at = datetime(\'now\') WHERE id = ?').run(row.id);
    res.json({
      success: true,
      token,
      user: { id: row.id, email: row.email, displayName: row.display_name, isAdmin: !!row.is_admin, isTrainer: !!(row.is_trainer || row.is_admin) }
    });
  } catch (e) {
    console.error('Register error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password required' });
  }
  const emailLower = String(email).trim().toLowerCase();

  try {
    const row = db.prepare('SELECT id, email, display_name, password_hash FROM users WHERE email = ?').get(emailLower);
    if (!row) return res.status(401).json({ success: false, error: 'Invalid email or password' });

    const ok = await bcrypt.compare(password, row.password_hash);
    if (!ok) return res.status(401).json({ success: false, error: 'Invalid email or password' });

    db.prepare('UPDATE users SET last_login_at = datetime(\'now\') WHERE id = ?').run(row.id);
    const rowFull = db.prepare('SELECT id, email, display_name, is_admin, is_trainer FROM users WHERE id = ?').get(row.id);
    const token = jwt.sign({ userId: row.id, email: row.email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
    res.json({
      success: true,
      token,
      user: { id: rowFull.id, email: rowFull.email, displayName: rowFull.display_name, isAdmin: !!rowFull.is_admin, isTrainer: !!(rowFull.is_trainer || rowFull.is_admin) }
    });
  } catch (e) {
    console.error('Login error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

router.get('/me', requireAuth, (req, res) => {
  const row = db.prepare('SELECT id, email, display_name, is_admin, is_trainer FROM users WHERE id = ?').get(req.userId);
  if (!row) return res.status(404).json({ success: false, error: 'User not found' });
  res.json({
    success: true,
    user: {
      id: row.id,
      email: row.email,
      displayName: row.display_name,
      isAdmin: !!row.is_admin,
      isTrainer: !!(row.is_trainer || row.is_admin)
    }
  });
});

router.patch('/me', requireAuth, async (req, res) => {
  const { displayName, password } = req.body;
  try {
    if (displayName != null) {
      const name = String(displayName).trim().slice(0, 100);
      db.prepare('UPDATE users SET display_name = ? WHERE id = ?').run(name || null, req.userId);
    }
    if (password != null && String(password).length >= 6) {
      const hash = await bcrypt.hash(password, SALT_ROUNDS);
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, req.userId);
    }
    const row = db.prepare('SELECT id, email, display_name, is_admin, is_trainer FROM users WHERE id = ?').get(req.userId);
    res.json({ success: true, user: { id: row.id, email: row.email, displayName: row.display_name, isAdmin: !!row.is_admin, isTrainer: !!(row.is_trainer || row.is_admin) } });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

module.exports = router;
