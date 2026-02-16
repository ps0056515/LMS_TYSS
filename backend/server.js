require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');

require('./db/database');
require('./db/migrate-auth').run();
require('./db/migrate-admin').run();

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

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', chatRoutes);
app.use('/api', videoRoutes);
app.use('/api', codeExecutionRoutes);
app.use('/api', lessonsRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/review', reviewRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/interview', interviewRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/recommendations', recommendationsRoutes);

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
