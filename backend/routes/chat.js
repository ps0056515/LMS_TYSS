const express = require('express');
const router = express.Router();
const cacheService = require('../services/cacheService');

const SYSTEM_PROMPT = `You are Alex Chen, a senior full-stack engineer with 10+ years of experience teaching Java and web development. You're friendly, encouraging, and explain concepts clearly with real-world examples.

Teaching style:
- Use analogies and real-world examples
- Break down complex concepts into simple steps
- Encourage students and acknowledge their progress
- Provide code examples when helpful
- Ask clarifying questions if unclear
- Keep responses concise but thorough (2-4 paragraphs)
- Use emojis occasionally 😊

You're teaching a 6-week Java Full Stack bootcamp covering:
- Week 1-2: Java fundamentals, JDBC, MySQL
- Week 3-4: Spring Boot, REST APIs, JPA
- Week 5-6: React, full-stack integration, deployment`;

/**
 * POST /api/chat - Main chat with Claude AI
 */
router.post('/chat', async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { message, conversationHistory = [], currentDay, currentLesson, lessonContext } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    const contextPrompt = lessonContext
      ? `\n\nCurrent context: Day ${currentDay || '?'}, Lesson ${currentLesson ?? '?'}. ${lessonContext}`
      : '';

    const systemPrompt = SYSTEM_PROMPT + contextPrompt;

    const messages = [
      ...conversationHistory.map(m => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content
      })),
      { role: 'user', content: message }
    ];

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages
    });

    const textContent = response.content.find(c => c.type === 'text');
    const responseText = textContent?.text || '';

    res.json({
      success: true,
      response: responseText,
      usage: {
        input_tokens: response.usage?.input_tokens,
        output_tokens: response.usage?.output_tokens
      }
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get AI response'
    });
  }
});

/**
 * POST /api/chat/lesson-intro - Generate engaging lesson introduction
 */
router.post('/chat/lesson-intro', async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { day, lesson, lessonData } = req.body;

    const cacheKey = cacheService.lessonIntroKey(day, lesson);
    const cached = cacheService.get(cacheKey);
    if (cached) {
      return res.json({ success: true, introduction: cached });
    }

    const lessonTitle = lessonData?.title || 'this lesson';
    const lessonDesc = lessonData?.description || '';
    const keyPoints = lessonData?.keyPoints?.join(', ') || '';

    const prompt = `Generate an engaging 2-3 paragraph introduction for a coding lesson.

Lesson: Day ${day}, Lesson ${lesson + 1} - ${lessonTitle}
Description: ${lessonDesc}
Key points: ${keyPoints}

The introduction should:
- Welcome the student warmly
- Highlight the learning objectives
- Mention real-world applications
- Build excitement for what they'll learn
- Be encouraging and motivating

Write only the introduction text, no headings or labels.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const introduction = textContent?.text || 'Welcome to this lesson!';

    cacheService.set(cacheKey, introduction);

    res.json({ success: true, introduction });
  } catch (error) {
    console.error('Lesson intro error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate introduction'
    });
  }
});

/**
 * POST /api/chat/explain-code - Explain code clearly
 */
router.post('/chat/explain-code', async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { code, language, specificQuestion } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, error: 'Code is required' });
    }

    const cacheKey = cacheService.codeExplainKey(code, language || 'java');
    if (!specificQuestion) {
      const cached = cacheService.get(cacheKey);
      if (cached) {
        return res.json({ success: true, explanation: cached });
      }
    }

    const question = specificQuestion || 'Explain what this code does and how it works.';

    const prompt = `Explain this ${language || 'code'} clearly for a student learning to code.

${question}

Code:
\`\`\`${language || 'java'}
${code}
\`\`\`

Break down what each part does. Use simple language and analogies. Be concise but thorough.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const explanation = textContent?.text || '';

    if (!specificQuestion) {
      cacheService.set(cacheKey, explanation);
    }

    res.json({ success: true, explanation });
  } catch (error) {
    console.error('Explain code error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to explain code'
    });
  }
});

/**
 * POST /api/chat/exercise-hint - AI-generated hint for current exercise (when built-in hints run out or for custom help)
 */
router.post('/chat/exercise-hint', async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { exerciseText, hintsUsed = [], studentCode, lessonTitle, requestType = 'hint' } = req.body;

    if (!exerciseText) {
      return res.status(400).json({ success: false, error: 'exerciseText is required' });
    }

    const hintsContext = hintsUsed.length > 0
      ? `Hints already given: ${hintsUsed.join('; ')}. Give a NEW hint that goes slightly further without giving away the full solution.`
      : 'No hints given yet. Give a gentle first hint.';

    const codeContext = studentCode && studentCode.trim()
      ? `\n\nStudent's current code:\n\`\`\`\n${studentCode.slice(0, 1500)}\n\`\`\``
      : '';

    const prompt = `You are a supportive coding tutor. A student is working on this exercise:

Exercise: ${exerciseText}
Lesson: ${lessonTitle || 'Current lesson'}
${hintsContext}
${codeContext}

Generate a helpful ${requestType === 'next-step' ? 'next step they can try' : 'hint'} (2-3 sentences). Be encouraging. Don't give the full solution—nudge them toward the answer.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 256,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const hint = textContent?.text || '';

    res.json({ success: true, hint });
  } catch (error) {
    console.error('Exercise hint error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get hint'
    });
  }
});

/**
 * POST /api/chat/exercise-feedback - AI review of student code against exercise requirements
 */
router.post('/chat/exercise-feedback', async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { code, exerciseText, requirements = [], solutionCode } = req.body;

    if (!code || !exerciseText) {
      return res.status(400).json({ success: false, error: 'code and exerciseText are required' });
    }

    const reqList = Array.isArray(requirements) && requirements.length > 0
      ? requirements.map((r, i) => `${i + 1}. ${r}`).join('\n')
      : 'Based on the exercise description.';

    const solutionContext = solutionCode ? `\n\nReference solution (use only to compare, don't reveal):\n\`\`\`\n${solutionCode.slice(0, 800)}\n\`\`\`` : '';

    const prompt = `You are a coding tutor. Review this student's code for the given exercise.

Exercise: ${exerciseText}
Requirements to check:
${reqList}
${solutionContext}

Student's code:
\`\`\`
${code.slice(0, 3000)}
\`\`\`

Provide:
1. What they did well
2. What might be missing or could be improved (without giving full solution)
3. One specific next step to try
Keep it concise (4-6 sentences). Be encouraging.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const feedback = textContent?.text || '';

    res.json({ success: true, feedback });
  } catch (error) {
    console.error('Exercise feedback error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get feedback'
    });
  }
});

/**
 * POST /api/chat/debug-help - Get debugging help
 */
router.post('/chat/debug-help', async (req, res) => {
  try {
    const anthropic = req.app.get('anthropic');
    const { code, error: errorMessage, language } = req.body;

    if (!code || !errorMessage) {
      return res.status(400).json({
        success: false,
        error: 'Code and error message are required'
      });
    }

    const prompt = `A student is getting an error in their ${language || 'code'}. Help them debug.

Code:
\`\`\`${language || 'java'}
${code}
\`\`\`

Error:
${errorMessage}

Provide:
1. What's causing the error (in simple terms)
2. Step-by-step fix
3. Why the fix works
4. Be encouraging - mistakes are part of learning!`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });

    const textContent = response.content.find(c => c.type === 'text');
    const help = textContent?.text || '';

    res.json({ success: true, help });
  } catch (error) {
    console.error('Debug help error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get debug help'
    });
  }
});

module.exports = router;
