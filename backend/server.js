require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');

require('./db/database');
require('./db/migrate-auth').run();
require('./db/migrate-admin').run();
require('./db/migrate-centers').run();
require('./db/migrate-feedback').run();
require('./db/migrate-trainer').run();
require('./db/migrate-practice').run();
require('./db/migrate-last-visited').run();
require('./db/migrate-ai-interview').run();
require('./db/migrate-employer').run();

const chatRoutes = require('./routes/chat');
const videoRoutes = require('./routes/video');
const codeExecutionRoutes = require('./routes/codeExecution');
const lessonsRoutes = require('./routes/lessons');
const progressRoutes = require('./routes/progress');
const reviewRoutes = require('./routes/review');
const searchRoutes = require('./routes/search');
const interviewRoutes = require('./routes/interview');
const assessmentRoutes = require('./routes/assessment');
const projectsRoutes = require('./routes/projects');
const recommendationsRoutes = require('./routes/recommendations');
const feedbackRoutes = require('./routes/feedback');
const trainerRoutes = require('./routes/trainer');
const leaderboardRoutes = require('./routes/leaderboard');
const practiceRoutes = require('./routes/practice');
const codingRoutes = require('./routes/coding');
const flashcardsRoutes = require('./routes/flashcards');
const resourcesRoutes = require('./routes/resources');
const externalCoursesRoutes = require('./routes/externalCourses');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Anthropic client with API key from environment
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || ''
});

// Make anthropic client available to routes
app.set('anthropic', anthropic);

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Training platform API is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const { requireAuth } = require('./middleware/auth');
const { authLimiter, chatLimiter, codeExecLimiter } = require('./middleware/rateLimit');

// Mount high-traffic routes first (avoid chat rate limiter - 60/min)
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/employer', require('./routes/employer'));
app.use('/api/learner', require('./routes/learner'));
app.use('/api/progress', progressRoutes);
app.use('/api/recommendations', recommendationsRoutes);
app.use('/api/review', reviewRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/interview', interviewRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/trainer', trainerRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/lessons', lessonsRoutes);
app.use('/api/paths', require('./routes/paths'));
app.use('/api', flashcardsRoutes);
app.use('/api', resourcesRoutes);
app.use('/api', externalCoursesRoutes);
app.use('/api', chatRoutes);
app.use('/api', videoRoutes);
app.use('/api', codeExecutionRoutes);
app.use('/api', feedbackRoutes);
app.use('/api', practiceRoutes);
app.use('/api/coding', codingRoutes);
app.use('/api', require('./routes/systemDesign'));
app.use('/api', require('./routes/behavioral'));

// Serve frontend build for public sharing (single URL)
const frontendBuild = path.join(__dirname, '..', 'frontend', 'build');
if (require('fs').existsSync(frontendBuild)) {
  app.use(express.static(frontendBuild));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/health')) return next();
    res.sendFile(path.join(frontendBuild, 'index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

app.listen(PORT, () => {
  console.log(`🤖 SkillForge Backend running on http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/health`);
});
