/**
 * Rate limiting middleware for scalability and abuse prevention.
 * Tuned for ~500 concurrent users across centers (shared IPs possible).
 * Set SKIP_RATE_LIMIT=1 to bypass (for local load testing only).
 */
const rateLimit = require('express-rate-limit');

const skipLimit = process.env.SKIP_RATE_LIMIT === '1';
const noop = (req, res, next) => next();

// Auth: 50 login/register per 15 min per IP (centers may share IP)
const authLimiter = skipLimit ? noop : rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: { success: false, error: 'Too many attempts. Please try again later.' },
  standardHeaders: true
});

// AI/Chat: 60 requests per minute per IP
const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { success: false, error: 'Rate limit exceeded. Please wait a moment.' },
  standardHeaders: true
});

// Code execution: 30 runs per minute per IP (CPU-heavy)
const codeExecLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { success: false, error: 'Code execution limit reached. Please wait.' },
  standardHeaders: true
});

module.exports = {
  authLimiter,
  chatLimiter,
  codeExecLimiter
};
